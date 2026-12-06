// npm run images: dà un'immagine alle idee pubblicate che non l'hanno ancora.
//  1. soggetti: per le idee senza image_subjects un modello sceglie le voci di Wikipedia (in batch);
//  2. immagini: per le idee con soggetti e senza image/image_miss si prova una voce dopo l'altra.
// I file (WebP) vanno in .cache/images/, da dove li carica l'archivio delle immagini.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import Anthropic from '@anthropic-ai/sdk';
import { costUsd, IDEAS_DIR, MODEL } from './config.js';
import { resolveImage, type ImageMeta } from './images.js';
import { buildRequest, IDEAS_PER_REQUEST, parseResponse } from './images-subjects.js';
import { uploadImages } from './images-upload.js';
import { loadIdeas, setFrontKeys, type IdeaFile } from './markdown.js';
import { loadReviews, publishedIdeas } from './reviews.js';

export const IMAGES_CACHE = path.resolve('.cache/images');

const { values } = parseArgs({
  options: {
    ids: { type: 'string' }, // solo queste idee, separate da virgole
    limit: { type: 'string' },
    sync: { type: 'boolean', default: false }, // API sincrona invece del batch: per poche idee
    retry: { type: 'boolean', default: false }, // riprova le idee con image_miss
    'dry-run': { type: 'boolean', default: false }, // non tocca le idee e non carica niente
    'no-upload': { type: 'boolean', default: false }, // tiene le immagini in .cache/images
    report: { type: 'string' }, // file JSON con l'esito di ogni idea
    model: { type: 'string', default: MODEL },
  },
});
const model = values.model!;
const dry = values['dry-run'];
if (!dry && !values['no-upload'] && !process.env.IMAGES_UPLOAD_TOKEN) {
  console.error('Manca IMAGES_UPLOAD_TOKEN (nel .env in locale, nei secret su GitHub): usa --no-upload per lasciare le immagini in .cache/images.');
  process.exit(1);
}

let ideas = publishedIdeas(await loadIdeas(), await loadReviews());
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
interface Outcome { id: string; title: string; context?: string; subjects: string[]; image?: ImageMeta; miss?: string; tried: string[]; warnings: string[] }
const report: Outcome[] = [];
await mkdir(IMAGES_CACHE, { recursive: true });
const upload = !dry && !values['no-upload'];
let uploadFailed = 0;

for (const idea of ideas) {
  const subs = subjects.get(idea.meta.id);
  if (!subs) continue; // la scelta dei soggetti è fallita: si riprova la prossima volta
  const fresh = !idea.meta.image_subjects;
  const pending = fresh || (!idea.meta.image && (!idea.meta.image_miss || values.retry));
  const out: Outcome = { id: idea.meta.id, title: idea.title, context: idea.meta.context, subjects: subs, image: idea.meta.image, miss: idea.meta.image_miss, tried: [], warnings: [] };
  if (pending) {
    out.image = undefined;
    out.miss = subs.length ? undefined : 'nessun soggetto adatto';
    for (const s of subs) {
      const r = await resolveImage(s);
      if ('miss' in r) {
        out.tried.push(r.miss);
        continue;
      }
      out.image = r.meta;
      out.warnings = r.warnings;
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
