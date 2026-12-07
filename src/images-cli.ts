// npm run images: dà un'immagine alle idee pubblicate che non l'hanno ancora.
//  1. soggetti: per le idee senza image_subjects un modello sceglie le voci di Wikipedia (in batch);
//  2. immagini: per le idee con soggetti e senza image/image_miss si prova una voce dopo l'altra.
// I file (WebP) vanno in .cache/images/, da dove li carica l'archivio delle immagini.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import Anthropic from '@anthropic-ai/sdk';
import { costUsd, IDEAS_DIR, MODEL } from './config.js';
import { analyzeImage, type ImageHints } from './images-focus.js';
import { cleanCredit, italianTitles, parseSubject, resolveImage, subjectOf, UA, type ImageMeta } from './images.js';
import { buildRequest, IDEAS_PER_REQUEST, parseResponse } from './images-subjects.js';
import * as captions from './images-captions.js';
import { IMAGES_CACHE, imageUrl, uploadImages } from './images-upload.js';
import { loadIdeas, setFrontKeys, type IdeaFile } from './markdown.js';
import { loadReviews, publishedIdeas } from './reviews.js';


const { values } = parseArgs({
  options: {
    ids: { type: 'string' }, // solo queste idee, separate da virgole
    limit: { type: 'string' },
    sync: { type: 'boolean', default: false }, // API sincrona invece del batch: per poche idee
    retry: { type: 'boolean', default: false }, // riprova le idee con image_miss
    force: { type: 'boolean', default: false }, // con --ids: rifà l'immagine anche se c'è già (stessi soggetti)
    dedupe: { type: 'boolean', default: false }, // rifà le idee la cui immagine è un doppione (vedi taken)
    'dry-run': { type: 'boolean', default: false }, // non tocca le idee e non carica niente
    'no-upload': { type: 'boolean', default: false }, // tiene le immagini in .cache/images
    report: { type: 'string' }, // file JSON con l'esito di ogni idea
    model: { type: 'string', default: MODEL },
    reject: { type: 'string' }, // id separati da virgole: immagini tolte in revisione
    hints: { type: 'boolean', default: false }, // calcola focus e bg per le immagini che non li hanno
    credits: { type: 'boolean', default: false }, // ripulisce i crediti già salvati con le regole attuali di cleanCredit
    titles: { type: 'boolean', default: false }, // aggiunge il soggetto (subjectOf) alle immagini che non l'hanno
    captions: { type: 'boolean', default: false }, // solo le didascalie (images-captions.ts) delle immagini che non l'hanno
    reason: { type: 'string', default: 'tolta in revisione' },
  },
});

// La revisione toglie un'immagine (non pertinente, brutta, non adatta a tutti): l'idea resta senza,
// con il motivo in image_miss, e i giri successivi non la ritentano (se non con --retry).
if (values.reject) {
  const ids = new Set(values.reject.split(',').map((s) => s.trim()).filter(Boolean));
  const found = (await loadIdeas()).filter((i) => ids.has(i.meta.id));
  for (const i of found) {
    const file = path.join(IDEAS_DIR, i.path);
    await writeFile(file, setFrontKeys(await readFile(file, 'utf8'), { image: undefined, image_miss: values.reason }));
  }
  const missing = [...ids].filter((id) => !found.some((i) => i.meta.id === id));
  console.log(`${found.length} immagini tolte${missing.length ? ` · id non trovati: ${missing.join(', ')}` : ''}`);
  process.exit(missing.length ? 1 : 0);
}
// Con --credits: le regole di cleanCredit cambiano (dicembre 2026: «This image was created by me,
// X», «User:X», email): si riapplicano ai crediti già salvati, senza riscaricare nulla da Commons.
// Un credito già pulito resta uguale, quindi si può ripetere.
if (values.credits) {
  let changed = 0;
  for (const idea of await loadIdeas()) {
    const img = idea.meta.image;
    if (!img) continue;
    const credit = cleanCredit(img.credit);
    if (credit === img.credit || !credit) continue;
    changed++;
    if (values['dry-run']) console.log(`${img.credit}\n  → ${credit}`);
    else {
      const file = path.join(IDEAS_DIR, idea.path);
      await writeFile(file, setFrontKeys(await readFile(file, 'utf8'), { image: { ...img, credit } }));
    }
  }
  console.log(`${changed} crediti ripuliti${values['dry-run'] ? ' (prova a secco)' : ''}`);
  process.exit(0);
}
// Con --titles: il soggetto (subjectOf) per le immagini scelte prima che esistesse. Per le voci
// italiane basta il titolo già salvato; per quelle inglesi si chiede a Wikipedia la voce italiana
// (50 alla volta). Si può ripetere: le immagini che hanno già il soggetto si saltano.
if (values.titles) {
  const list = (await loadIdeas()).filter((i) => i.meta.image && !i.meta.image.subject && parseSubject(i.meta.image.article));
  const en = [...new Set(list.map((i) => parseSubject(i.meta.image!.article)!).filter((a) => a.lang === 'en').map((a) => a.title))];
  const it = await italianTitles(en);
  let italian = 0;
  for (const idea of list) {
    const img = idea.meta.image!;
    const a = parseSubject(img.article)!;
    const subject = subjectOf(img.article, a.lang === 'en' ? it.get(a.title) : undefined);
    if (a.lang === 'it' || it.has(a.title)) italian++;
    if (values['dry-run']) console.log(`${img.article} → ${subject}`);
    else {
      const file = path.join(IDEAS_DIR, idea.path);
      await writeFile(file, setFrontKeys(await readFile(file, 'utf8'), { image: { ...img, subject } }));
    }
  }
  console.log(`${list.length} soggetti · ${italian} in italiano · ${list.length - italian} solo in inglese${values['dry-run'] ? ' (prova a secco)' : ''}`);
  process.exit(0);
}
// Le didascalie (images-captions.ts): il soggetto scelto dal modello per le immagini che non l'hanno
// (subject_by assente). Con --captions solo questo, su tutta la biblioteca; senza, alla fine di ogni
// giro, per le immagini appena trovate. Un errore qui non tocca le immagini: resta il soggetto di prima.
async function captionIdeas(list: IdeaFile[]): Promise<void> {
  const todo = list.filter((i) => i.meta.image && i.meta.image.subject_by !== 'model');
  if (!todo.length) return;
  const inputs = await captions.captionInputs(todo.map((i) => i.meta.image!));
  const chunks: captions.CaptionInput[][] = [];
  for (let k = 0; k < inputs.length; k += captions.IMAGES_PER_REQUEST) chunks.push(inputs.slice(k, k + captions.IMAGES_PER_REQUEST));
  const sync = values.sync || chunks.length <= 2;
  console.log(`Didascalie: ${todo.length} immagini (${chunks.length} richieste${sync ? '' : ' in batch'})`);
  const got = new Map<string, string>();
  let inTok = 0;
  let outTok = 0;
  const take = (chunk: captions.CaptionInput[], m: Anthropic.Message) => {
    inTok += m.usage.input_tokens;
    outTok += m.usage.output_tokens;
    for (const [page, c] of captions.parseResponse(m, chunk)) got.set(page, c);
  };
  const client = new Anthropic();
  if (sync) {
    for (const [k, chunk] of chunks.entries()) {
      try {
        take(chunk, await client.messages.create(captions.buildRequest(values.model!, chunk)));
      } catch (err) {
        console.error(`  ✗ didascalie d${k}: ${err instanceof Error ? err.message : String(err)}`);
      }
    }
  } else {
    const batch = await client.messages.batches.create({ requests: chunks.map((c, k) => ({ custom_id: `d${k}`, params: captions.buildRequest(values.model!, c) })) });
    console.log(`Batch ${batch.id}, in attesa…`);
    let status = batch;
    while (status.processing_status !== 'ended') {
      await new Promise((r) => setTimeout(r, 30_000));
      status = await client.messages.batches.retrieve(batch.id);
    }
    for await (const r of await client.messages.batches.results(batch.id)) {
      if (r.result.type !== 'succeeded') {
        console.error(`  ✗ didascalie ${r.custom_id}: ${r.result.type}`);
        continue;
      }
      try {
        take(chunks[Number(r.custom_id.slice(1))], r.result.message);
      } catch (err) {
        console.error(`  ✗ didascalie ${r.custom_id}: ${err instanceof Error ? err.message : String(err)}`);
      }
    }
  }
  let changed = 0;
  for (const idea of todo) {
    const img = idea.meta.image!;
    const subject = got.get(img.page);
    if (!subject) continue;
    if (subject !== img.subject) changed++;
    if (values['dry-run']) {
      if (subject !== img.subject) console.log(`  ${img.subject ?? '—'} → ${subject}`);
      continue;
    }
    const file = path.join(IDEAS_DIR, idea.path);
    await writeFile(file, setFrontKeys(await readFile(file, 'utf8'), { image: { ...img, subject, subject_by: 'model' } }));
  }
  const usd = costUsd(values.model!, inTok, outTok) * (sync ? 1 : 0.5);
  console.log(`Didascalie: ${got.size} su ${todo.length} · ${changed} diverse dal titolo della voce · $${usd.toFixed(3)}${values['dry-run'] ? ' (prova a secco)' : ''}`);
}
if (values.captions) {
  let list = (await loadIdeas()).filter((i) => i.meta.image);
  if (values.ids) {
    const want = new Set(values.ids.split(',').map((s) => s.trim()));
    list = list.filter((i) => want.has(i.meta.id));
  }
  if (values.limit) list = list.slice(0, Number(values.limit));
  await captionIdeas(list);
  process.exit(0);
}
const dryHints = values['dry-run'];
// Con --hints: il punto di fuoco e il colore di fondo (images-focus.ts) per le immagini scelte
// prima che esistessero. Le immagini nuove li hanno già. Il file si prende da .cache/images o,
// se non c'è (su GitHub), dall'archivio pubblico. Si può ripetere: le idee già fatte si saltano,
// e un'immagine senza volti né fondo uniforme si riguarda (costa poco: circa 25 ms).
if (values.hints) {
  const list = (await loadIdeas()).filter((i) => i.meta.image && !i.meta.image.focus && !i.meta.image.bg && (!values.ids || values.ids.split(',').includes(i.meta.id)));
  const cache = new Map<string, ImageHints>();
  let focus = 0, bg = 0, failed = 0;
  for (const idea of list) {
    const key = idea.meta.image!.key;
    let hints = cache.get(key);
    if (!hints) {
      try {
        const bytes = await readFile(path.join(IMAGES_CACHE, key)).catch(async () => {
          const res = await fetch(imageUrl(key), { headers: { 'User-Agent': UA } });
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return Buffer.from(await res.arrayBuffer());
        });
        hints = await analyzeImage(bytes);
      } catch (err) {
        failed++;
        console.error(`✗ ${idea.meta.id}: ${err instanceof Error ? err.message : String(err)}`);
        continue;
      }
      cache.set(key, hints);
    }
    if (hints.focus) focus++;
    else if (hints.bg) bg++;
    else continue;
    if (!dryHints) {
      const file = path.join(IDEAS_DIR, idea.path);
      await writeFile(file, setFrontKeys(await readFile(file, 'utf8'), { image: { ...idea.meta.image!, ...hints } }));
    }
  }
  console.log(`${list.length} immagini senza indicazioni · volti ${focus} · fondo uniforme ${bg} · nessuna ${list.length - focus - bg - failed}${failed ? ` · ${failed} non lette` : ''}${dryHints ? ' (prova a secco)' : ''}`);
  process.exit(failed ? 1 : 0);
}
const model = values.model!;
const dry = values['dry-run'];
if (!dry && !values['no-upload'] && !process.env.IMAGES_UPLOAD_TOKEN) {
  console.error('Manca IMAGES_UPLOAD_TOKEN (nel .env in locale, nei secret su GitHub): usa --no-upload per lasciare le immagini in .cache/images.');
  process.exit(1);
}

const all = publishedIdeas(await loadIdeas(), await loadReviews()).sort((a, b) => a.meta.created.localeCompare(b.meta.created) || a.meta.id.localeCompare(b.meta.id));
let ideas = all;
if (values.ids) {
  const want = new Set(values.ids.split(',').map((s) => s.trim()));
  ideas = ideas.filter((i) => want.has(i.meta.id));
}
if (values.limit) ideas = ideas.slice(0, Number(values.limit));

// --- 1. soggetti -------------------------------------------------------------------------
const subjects = new Map<string, string[]>(ideas.filter((i) => i.meta.image_subjects).map((i) => [i.meta.id, i.meta.image_subjects!]));
const todo = ideas.filter((i) => !i.meta.image_subjects);
const chunks: IdeaFile[][] = [];
for (let k = 0; k < todo.length; k += IDEAS_PER_REQUEST) chunks.push(todo.slice(k, k + IDEAS_PER_REQUEST));
console.log(`${ideas.length} idee · ${todo.length} senza soggetto (${chunks.length} richieste${values.sync ? '' : ' in batch'})`);

let inTok = 0;
let outTok = 0;
const take = (chunk: IdeaFile[], message: Anthropic.Message) => {
  inTok += message.usage.input_tokens;
  outTok += message.usage.output_tokens;
  for (const [id, s] of parseResponse(message, chunk)) subjects.set(id, s);
};

if (chunks.length) {
  const client = new Anthropic();
  if (values.sync) {
    for (const [k, chunk] of chunks.entries()) {
      try {
        take(chunk, await client.messages.create(buildRequest(model, chunk)));
      } catch (err) {
        console.error(`  ✗ richiesta c${k}: ${err instanceof Error ? err.message : String(err)}`);
      }
    }
  } else {
    const batch = await client.messages.batches.create({ requests: chunks.map((c, k) => ({ custom_id: `c${k}`, params: buildRequest(model, c) })) });
    console.log(`Batch ${batch.id}, in attesa…`);
    let status = batch;
    while (status.processing_status !== 'ended') {
      await new Promise((r) => setTimeout(r, 30_000));
      status = await client.messages.batches.retrieve(batch.id);
    }
    for await (const r of await client.messages.batches.results(batch.id)) {
      const chunk = chunks[Number(r.custom_id.slice(1))];
      if (r.result.type !== 'succeeded') {
        console.error(`  ✗ richiesta ${r.custom_id}: ${r.result.type}`);
        continue;
      }
      try {
        take(chunk, r.result.message);
      } catch (err) {
        console.error(`  ✗ richiesta ${r.custom_id}: ${err instanceof Error ? err.message : String(err)}`);
      }
    }
  }
  const usd = costUsd(model, inTok, outTok) * (values.sync ? 1 : 0.5);
  console.log(`Soggetti scelti per ${todo.filter((i) => subjects.has(i.meta.id)).length} idee · ${inTok} + ${outTok} token · $${usd.toFixed(3)}`);
}

// --- 2. immagini -------------------------------------------------------------------------
// Un'immagine che si ripete non aiuta a ricordare: idee sorelle (stessa fonte) con la stessa
// immagine sarebbero card consecutive uguali. Quindi un file al massimo una volta per fonte e
// MAX_REUSE volte in tutta la biblioteca; se la prima voce dà un doppione si prova la seguente.
const MAX_REUSE = 3;
const usage = new Map<string, string[]>(); // file → idee che lo usano, in ordine di creazione
for (const i of all) if (i.meta.image) usage.set(i.meta.image.key, [...(usage.get(i.meta.image.key) ?? []), i.meta.id]);
const sourceOf = new Map(all.map((i) => [i.meta.id, i.meta.source.id]));
const release = (key: string | undefined, id: string) => key && usage.set(key, (usage.get(key) ?? []).filter((x) => x !== id));
function taken(key: string, idea: IdeaFile): string | null {
  const users = (usage.get(key) ?? []).filter((id) => id !== idea.meta.id);
  if (users.some((id) => sourceOf.get(id) === idea.meta.source.id)) return "già usata da un'idea della stessa fonte";
  if (users.length >= MAX_REUSE) return `già usata da ${users.length} idee`;
  return null;
}
// Con --dedupe: le idee che, in ordine di creazione, arrivano dopo un'altra con lo stesso file.
const redo = new Set<string>();
if (values.dedupe) {
  const seen = new Map<string, string[]>();
  for (const i of all) {
    const key = i.meta.image?.key;
    if (!key) continue;
    const before = seen.get(key) ?? [];
    if (before.some((id) => sourceOf.get(id) === i.meta.source.id) || before.length >= MAX_REUSE) redo.add(i.meta.id);
    else seen.set(key, [...before, i.meta.id]);
  }
  console.log(`Doppioni da rifare: ${redo.size}`);
}

interface Outcome { id: string; title: string; context?: string; subjects: string[]; image?: ImageMeta; miss?: string; tried: string[]; warnings: string[] }
const report: Outcome[] = [];
await mkdir(IMAGES_CACHE, { recursive: true });
const upload = !dry && !values['no-upload'];
let uploadFailed = 0;

for (const idea of ideas) {
  const subs = subjects.get(idea.meta.id);
  if (!subs) continue; // la scelta dei soggetti è fallita: si riprova la prossima volta
  const fresh = !idea.meta.image_subjects;
  const pending = fresh || redo.has(idea.meta.id) || (values.force && !!values.ids) || (!idea.meta.image && (!idea.meta.image_miss || values.retry));
  const out: Outcome = { id: idea.meta.id, title: idea.title, context: idea.meta.context, subjects: subs, image: idea.meta.image, miss: idea.meta.image_miss, tried: [], warnings: [] };
  if (pending) {
    release(idea.meta.image?.key, idea.meta.id);
    out.image = undefined;
    out.miss = subs.length ? undefined : 'nessun soggetto adatto';
    for (const s of subs) {
      const r = await resolveImage(s);
      if ('miss' in r) {
        out.tried.push(r.miss);
        continue;
      }
      const why = taken(r.meta.key, idea);
      if (why) {
        out.tried.push(`${s}: immagine ${why}`);
        continue;
      }
      out.image = r.meta;
      out.warnings = r.warnings;
      usage.set(r.meta.key, [...(usage.get(r.meta.key) ?? []), idea.meta.id]);
      await writeFile(path.join(IMAGES_CACHE, r.meta.key), r.bytes);
      break;
    }
    // Prima nell'archivio, poi nell'idea: un'idea non deve mai puntare a un file che non c'è.
    // Se il caricamento fallisce l'idea resta com'era e il giro dopo la riprova da capo.
    if (upload && out.image && (await uploadImages([out.image.key], IMAGES_CACHE)).failed.length) {
      uploadFailed++;
      console.log(`✗ ${idea.title}\n    caricamento non riuscito: idea lasciata com'era`);
      continue;
    }
    if (!out.image && subs.length) out.miss = out.tried.join(' · ');
    if (!dry) {
      const file = path.join(IDEAS_DIR, idea.path);
      const content = await readFile(file, 'utf8');
      await writeFile(file, setFrontKeys(content, { image_subjects: subs, image: out.image, image_miss: out.miss }));
    }
    console.log(out.image ? `✓ ${idea.title}\n    ${out.image.article} · ${out.image.license}${out.warnings.length ? `\n    ⚠ ${out.warnings.join(' · ')}` : ''}` : `· ${idea.title}\n    ${out.miss}`);
  }
  report.push(out);
}

const withImage = report.filter((o) => o.image).length;
console.log(`\n${withImage}/${report.length} idee con immagine${dry ? ' (prova a secco: idee non modificate)' : ''}`);
if (uploadFailed) {
  console.error(`${uploadFailed} immagini non caricate nell'archivio`);
  process.exitCode = 1;
}
if (values.report) await writeFile(values.report, JSON.stringify(report, null, 2));
// Le didascalie delle immagini appena trovate (rilette dal disco: il frontmatter è cambiato).
if (!dry) {
  const found = new Set(report.filter((o) => o.image).map((o) => o.id));
  await captionIdeas((await loadIdeas()).filter((i) => found.has(i.meta.id))).catch((err) => console.error(`Didascalie: ${err instanceof Error ? err.message : String(err)}`));
}
