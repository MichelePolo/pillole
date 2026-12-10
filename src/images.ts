import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { analyzeImage } from './images-focus.js';

// Le immagini delle idee (dicembre 2026): una per idea, dalla voce di Wikipedia del suo soggetto.
// Il distillatore indica la voce esatta (image_subject, "it:Titolo" o "en:Title"); qui si legge la
// sua immagine principale e la si tiene solo se la licenza permette di ripubblicarla in Italia,
// con i crediti. Niente ricerche a testo libero: stessa voce, stessa immagine.

export const UA = 'NousImages/0.1 (https://nous.worksonmy.com/)'; // le API Wikimedia chiedono un agente riconoscibile
const WIDTH = 800; // larghezza massima pubblicata
const THUMB_WIDTH = 960; // Wikimedia arrotonda le miniature a misure standard: si chiede la prima sopra WIDTH
const MIN_WIDTH = 320; // sotto, di solito sono loghi e icone
const MAX_SOURCE_BYTES = 8_000_000; // le miniature PNG di dipinti e foto arrivano a qualche MB
const MAX_BYTES = 400_000; // dopo la conversione in WebP: oltre, l'immagine non si usa
// Il peso a cui si punta (8 dicembre 2026, per il traffico dell'app): un'immagine che alla prima
// codifica lo supera si ricodifica con qualità più bassa e poi più stretta, finché ci sta. Vale solo
// per le immagini nuove: quelle già pubblicate restano come sono (scelta di Michele).
export const TARGET_BYTES = 150_000;
// I tentativi, dal migliore: prima si cala la qualità a piena larghezza, poi si stringe.
export const ENCODE_STEPS: readonly { width: number; quality: number }[] = [
  { width: WIDTH, quality: 78 },
  { width: WIDTH, quality: 70 },
  { width: WIDTH, quality: 62 },
  { width: 720, quality: 62 },
  { width: 640, quality: 62 },
];

// Un solo formato in uscita: WebP, al massimo WIDTH px, senza metadati (EXIF, GPS…). Il primo
// tentativo di ENCODE_STEPS che sta sotto TARGET_BYTES; se nessuno ci sta, il più leggero (il
// controllo di MAX_BYTES lo fa chi chiama).
export async function encodeWebp(source: Uint8Array): Promise<{ bytes: Uint8Array; width: number; height: number; step: number }> {
  let best: { bytes: Uint8Array; width: number; height: number; step: number } | null = null;
  for (const [step, { width, quality }] of ENCODE_STEPS.entries()) {
    const { data, info } = await sharp(source, { animated: false })
      .rotate() // applica l'orientamento EXIF prima di toglierlo
      .resize({ width, withoutEnlargement: true })
      .flatten({ background: '#ffffff' }) // le trasparenze dei PNG su sfondo bianco, come le mostra Wikipedia
      .webp({ quality, effort: 5 })
      .toBuffer({ resolveWithObject: true });
    const got = { bytes: new Uint8Array(data), width: info.width, height: info.height, step };
    if (!best || got.bytes.length < best.bytes.length) best = got;
    if (got.bytes.length <= TARGET_BYTES) return got;
  }
  return best!;
}

export interface ImageMeta {
  key: string; // nome del file nell'archivio: hash del contenuto + estensione
  w: number;
  h: number;
  credit: string; // autore, come lo chiede la licenza
  license: string; // "CC BY-SA 4.0", "Pubblico dominio"…
  page: string; // la pagina del file su Commons (o su Wikipedia)
  article: string; // la voce da cui viene, "en:Metropolis (Dix)"
  // Il soggetto, da mostrare sopra l'immagine intera: prima il titolo della voce in italiano, se c'è
  // (subjectOf); poi la didascalia scelta dal modello (images-captions.ts, subject_by: model).
  subject?: string;
  subject_by?: 'model';
  focus?: { x: number; y: number }; // il centro dei volti, da tenere nel ritaglio (images-focus.ts)
  bg?: string; // il colore del bordo uniforme (schemi, formule): l'app la mostra intera su di esso
}

export interface Resolved {
  meta: ImageMeta;
  bytes: Uint8Array;
  warnings: string[]; // da controllare in revisione (per esempio un redirect verso un'altra voce)
}

export type Miss = { miss: string }; // perché non c'è immagine, per il registro

export function parseSubject(s: string | undefined): { lang: 'it' | 'en'; title: string } | null {
  const m = /^(it|en):(.+)$/.exec((s ?? '').trim());
  return m ? { lang: m[1] as 'it' | 'en', title: m[2].trim() } : null;
}

// Il soggetto di un'immagine (dicembre 2026, richiesta di Michele): nell'app, aprendo l'immagine
// intera, sta sopra i crediti come un titolo («Terry Riley»), così non si legge solo l'autore della
// foto. È il titolo della voce da cui viene l'immagine, in italiano quando la voce inglese ha la
// sua versione italiana. Non la descrizione del file su Commons: spesso è in un'altra lingua, lunga
// o con le istruzioni di chi l'ha caricato («Please credit…»).
export function subjectOf(article: string, itTitle?: string): string {
  const a = parseSubject(article);
  if (!a) return '';
  return (a.lang === 'it' ? a.title : itTitle?.trim() || a.title).replace(/_/g, ' ');
}

// I titoli italiani di voci inglesi, dai collegamenti interlinguistici (50 voci per richiesta).
// Le chiavi sono i titoli come sono stati chiesti, anche se Wikipedia li normalizza o li reindirizza.
export async function italianTitles(enTitles: readonly string[]): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  for (let k = 0; k < enTitles.length; k += 50) {
    const batch = enTitles.slice(k, k + 50);
    const q = await api('en.wikipedia.org', { titles: batch.join('|'), redirects: '1', prop: 'langlinks', lllang: 'it', lllimit: 'max' });
    const to = new Map<string, string>(batch.map((t) => [t, t]));
    for (const step of [...(q.query?.normalized ?? []), ...(q.query?.redirects ?? [])] as { from: string; to: string }[])
      for (const [asked, now] of to) if (now === step.from) to.set(asked, step.to);
    const it = new Map<string, string>();
    for (const page of q.query?.pages ?? []) if (page.langlinks?.[0]?.title) it.set(page.title, page.langlinks[0].title);
    for (const [asked, now] of to) if (it.has(now)) out.set(asked, it.get(now)!);
  }
  return out;
}

// Le licenze ammesse: dominio pubblico in Italia (non solo statunitense), CC0, CC BY e CC BY-SA.
// Niente NC/ND, GFDL da sola, fair use. Il dominio pubblico "solo USA" (per esempio un quadro del
// 1928 di un pittore morto nel 1969, protetto in Italia fino al 2039) si riconosce dalle categorie:
// un file in dominio pubblico si tiene solo se ha almeno una categoria che vale anche in Italia
// (PD_ITALY); quelle statunitensi (PD-US-expired, PD US no notice, PD-1996…) da sole non bastano.
// PD-Art e PD-scan dicono solo che la foto di un'opera piana non aggiunge diritti: conta la licenza
// dell'opera, cioè il loro parametro («PD-Art (PD-old-100)» sì, «PD-Art (PD-US-expired)» no).
// Le opere del governo federale statunitense (NASA, USGov…) restano ammesse, come prima.
const PD_ITALY = new RegExp(
  [
    '^PD[- ](?:self|user|author|heirs|ineligible|textlogo|text|shape|chem|chart|algorithm|simple|anon-70-EU|anon-expired|EU\\b|Ital(?:y|ia)\\b)',
    '^PDMark-owner$',
    '^User-created public domain files$',
    '^Screenshot film PD-Italia$',
    '^PD-(?:ScottForesman|Highsmith|Gottlieb|Gotfryd)$', // archivi rilasciati dagli autori
    '^PD[- ]?USGov', // il governo federale statunitense
    '^PD[- ](?:NASA|USGS|USDA|USAID|NOAA)\\b',
    '^PD[- ]US[- ](?:Government|Army|Navy|Air Force|Marines?|Coast Guard|Military|DoD|NIH|EPA|DOE|HHS|NIST|FEMA|NSA|FWS|FDA|Census|USIA|NOAA|HUD|NPS|FSA|money)\\b',
  ].join('|'),
  'i',
);
// Le categorie di servizio («… missing SDC copyright status») non dicono la licenza.
const MAINTENANCE = /missing SDC|to be checked|Deprecated template/i;
export function pdTag(category: string): string {
  const k = category.replace(/^[^:]+:/, '').trim(); // «Category:», «Categoria:»
  const wrapped = /^PD-(?:Art|scan)\s*(?:\((.+)\)|\|(.+))$/i.exec(k);
  return wrapped ? (wrapped[1] ?? wrapped[2]).trim() : k;
}
function validInItaly(tag: string): boolean {
  // PD-old: l'autore è morto da almeno 70 anni (senza numero vale 70). PD-old-auto si decide dalla
  // categoria PD-old-N che mette accanto, perché da sola può voler dire anche 50 anni.
  const old = /^PD[- ]old\b(.*)$/i.exec(tag);
  if (old) {
    if (/^[- ]auto/i.test(old[1])) return false;
    const n = /^[- ](\d+)/.exec(old[1]);
    return !n || Number(n[1]) >= 70;
  }
  const died = /^Author died more than (\d+) years ago/i.exec(tag);
  if (died) return Number(died[1]) >= 70;
  return PD_ITALY.test(tag);
}
export function licenseOk(code: string, categories: readonly string[]): boolean {
  const c = code.toLowerCase();
  if (/^cc-by(-sa)?-\d(\.\d)?(-[a-z]+)?$/.test(c) || c === 'cc0') return true;
  if (c !== 'pd') return false;
  return categories.filter((k) => !MAINTENANCE.test(k)).some((k) => validInItaly(pdTag(k)));
}

// PEGI 3: Commons cataloga con precisione nudi, cadaveri e violenza; queste categorie bastano a
// scartare una foto prima di scaricarla. Il resto lo guarda la revisione delle immagini.
// Le opere d'arte no: dipinti, sculture e affreschi noti non si censurano per nudo o violenza
// (decisione di Michele del 6 dicembre 2026, a proposito della Venere di Botticelli).
// L'esenzione vale solo per nudo e violenza: i contenuti sessuali restano esclusi anche nelle
// opere, e il body painting (foto di persone dipinte) non è un'opera d'arte in questo senso.
const ARTWORK = /PD-Art|\bpaintings?\b|sculptures?\b|statues?\b|fresco(e?s)?\b|artworks?\b|drawings by|engravings|mosaics?\b|altarpieces?|Google Art Project/i;
const NOT_ARTWORK = /body ?paint|bodypaint|photograph(s|y)? of (nude|naked)|nude (models?|photography)/i;
export const isArtwork = (categories: readonly string[]) => categories.some((c) => ARTWORK.test(c)) && !categories.some((c) => NOT_ARTWORK.test(c));
const SEXUAL = /erotic|\bsexual\b|pornograph|sex acts?|\bfetish/i; // sempre esclusi
const UNSAFE = /\bnud(e|es|ity|ism|ist)\b|\bnaked\b|naturis[mt]|topless|genital|\bcorpses?\b|dead bodies|cadaver|\bgore\b|wounds?\b|injur(ed|ies|y)\b|execution|massacre|atrocit|lynching|autops/i;
export const unsafeCategory = (categories: readonly string[]) =>
  categories.find((c) => SEXUAL.test(c)) ?? (isArtwork(categories) ? undefined : categories.find((c) => UNSAFE.test(c)));

// Le entità HTML che Commons lascia nei metadati: numeriche (&#160; &#xA0;) e le più comuni per nome.
// Una sola passata, così «&amp;lt;» resta «&lt;» e non diventa «<».
const ENTITIES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', shy: '', ndash: '–', mdash: '—', hellip: '…',
  laquo: '«', raquo: '»', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', copy: '©', middot: '·', times: '×',
};
const decodeEntities = (s: string) =>
  s.replace(/&(?:#(\d+)|#x([0-9a-f]+)|([a-z]+));/gi, (all, dec: string | undefined, hex: string | undefined, name: string | undefined) => {
    if (name) return ENTITIES[name.toLowerCase()] ?? all;
    const cp = dec ? Number(dec) : parseInt(hex!, 16);
    return cp > 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : all;
  });
// Dopo la decodifica niente < e >: un «&lt;script&gt;» nel testo di Commons non diventa markup
// (chi mostra i crediti li escapa comunque: pagina /i/ del Worker, Text nell'app).
const plain = (html: string) =>
  decodeEntities(html.replace(/<[^>]+>/g, ' '))
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

// I crediti come li scrivono su Commons, ripuliti dal rumore delle firme wiki e delle formule fisse
// («This image was created by me, X», «Photo taken by User:X», «No machine-readable author
// provided. X assumed…»): resta il nome dell'autore, che le licenze CC BY e CC BY-SA chiedono di
// citare. Dal dicembre 2026 i crediti stanno anche nell'immagine che si condivide dall'app.
// Si può riapplicare a un credito già pulito senza cambiarlo (npm run images -- --credits).
const ROLE = '(?:talk|discussione|contribs|uploads|contributi|contributions)';
export function cleanCredit(raw: string): string {
  let t = plain(raw)
    .replace(new RegExp(`\\(\\s*${ROLE}(?:\\s*[·|]\\s*${ROLE})*\\s*\\)`, 'gi'), '')
    .replace(/\s*\[[^\]]*\bmail\s*:[^\]]*\]/gi, '') // «[user: x, mail: nome at dominio]»: niente indirizzi
    .replace(/(?:mailto:)?[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, '') // né quelli scritti per intero
    .replace(/(?:\bUnknown\s*(?:author|artist|photographer|illustrator|engraver)s?(?=[^A-Za-z]|$|Unknown)\s*)+/gi, 'Unknown ') // il modello {{Unknown|author}} di Commons, anche ripetuto
    .replace(/(?<!Autore\s)\b(Sconosciuto|Unknown)\b\s*(Unknown author|autore sconosciuto)?/gi, 'Autore sconosciuto')
    // Le parole del modello restate incollate («Autore sconosciutoauthor»), ripetute o con aggiunte.
    .replace(/Autore sconosciuto(?:author|artist|photographer|illustrator|engraver)s?/gi, 'Autore sconosciuto')
    .replace(/(Autore sconosciuto)(?:[\s.]*Autore sconosciuto)+/gi, '$1')
    .replace(/^(?:Anonymous|Anonimo)\s+(?=Autore sconosciuto)/i, '')
    .replace(/(Autore sconosciuto) or not provided/gi, '$1')
    .replace(/^(Autore sconosciuto)\.$/i, '$1')
    .replace(/^No machine-readable author provided\.\s*(.+?)\s+assumed \(based on copyright claims\)\.?$/i, '$1')
    .replace(/^Nessun autore leggibile automaticamente\.\s*(.+?)\s+presunto \(secondo quanto affermano i diritti d'autore\)\.?$/i, '$1')
    .replace(/^The original uploader was (.+?) at (\S+ Wikipedia)\s*\.?$/i, '$1 ($2)')
    .replace(/^L'utente che ha caricato in origine il file è stato /i, '')
    .replace(/^this (?:image|file|photo|picture|work|drawing|graphic) (?:was|has been) (?:created|made|taken|drawn|photographed) by (?:me,?\s*)?/i, '')
    .replace(/^(?:original |own )?(?:photo(?:graph)?|photography|picture|image|foto) (?:was )?(?:taken|made|created|shot) by /i, '')
    .replace(/\.\s+(?:Feel free|Please|If you|You (?:may|can)|Permission)\b.*$/i, '.') // le istruzioni di chi ha caricato
    .replace(/(^|[\s(,;])(?:[a-z]{2,3}:)?(?:User|Utente|Benutzer|Utilisateur|Usuario|Gebruiker)\s*:\s*(?=\S)/gi, '$1') // «User:Mario», «de:Benutzer:Mario» → «Mario»
    .replace(/(^|[\s(,;])[a-z]{2,3}:(?=[^\s/:])/g, '$1') // il collegamento alla Wikipedia: «it:Carlo Alberto di Savoia» → «Carlo Alberto di Savoia»
    .replace(/\(([^()\s]+) - \1\)/g, '($1)') // «Eric Gaba (Sting - fr:Sting)», senza il prefisso, ripeteva il nome
    .replace(/\(\s+/g, '(')
    .replace(/\(\s*[,;:]\s*/g, '(') // i separatori rimasti accanto a un indirizzo tolto: «(… commons, )»
    .replace(/\s*[,;:]\s*\)/g, ')')
    .replace(/\s*(?:\(\s*\)|\[\s*\]|<\s*>)/g, '') // parentesi rimaste vuote
    .replace(/\s+([,;:.)])/g, '$1') // gli spazi lasciati dai link prima della punteggiatura
    .replace(/\s+/g, ' ')
    .trim();
  t = t.replace(/^[,;:.\s]+/, '').replace(/[\s,;:]+$/, '');
  if (/^this (work|file|image) is (licensed|in the public domain)/i.test(t)) return ''; // è il testo della licenza, non l'autore
  const url = /^https?:\/\/[^\s/]+/.exec(t); // solo la fonte (con eventuali altri link): basta il sito
  if (url && (/^https?:\/\/\S+$/.test(t) || /^https?:\/\/\S+\s+(Gallery|Source|Fonte)\s*:/i.test(t))) return new URL(url[0]).hostname.replace(/^www\./, '');
  return t.length > 120 ? `${t.slice(0, 117).trimEnd()}…` : t;
}

const norm = (t: string) => t.replace(/_/g, ' ').trim().toLowerCase();

// Wikimedia risponde 429 a chi va troppo veloce: si aspetta quanto chiede e si riprova.
async function get(url: string | URL): Promise<Response> {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if ((res.status === 429 || res.status >= 500) && attempt < 4) {
      const wait = Number(res.headers.get('retry-after')) || 5 * (attempt + 1);
      await new Promise((r) => setTimeout(r, 1000 * Math.min(wait, 60)));
      continue;
    }
    return res;
  }
}

// host: "it.wikipedia.org", "en.wikipedia.org" o "commons.wikimedia.org"
export async function api(host: string, params: Record<string, string>): Promise<any> {
  const res = await get(`https://${host}/w/api.php?${new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', ...params })}`);
  if (!res.ok) throw new Error(`${host}: HTTP ${res.status}`);
  return res.json();
}

// Le entità di Wikidata o di Commons (dati strutturati dei file): action=wbgetentities.
export async function wb(host: string, params: Record<string, string>): Promise<any> {
  const res = await get(`https://${host}/w/api.php?${new URLSearchParams({ action: 'wbgetentities', format: 'json', ...params })}`);
  if (!res.ok) throw new Error(`${host}: HTTP ${res.status}`);
  return res.json();
}

export async function resolveImage(subject: string, otherLanguage = true): Promise<Resolved | Miss> {
  const s = parseSubject(subject);
  if (!s) return { miss: 'nessun soggetto' };
  const warnings: string[] = [];
  const other = s.lang === 'it' ? 'en' : 'it';

  const wiki = `${s.lang}.wikipedia.org`;
  const q = await api(wiki, { titles: s.title, redirects: '1', prop: 'pageimages|pageprops|langlinks', piprop: 'name', pilicense: 'free', ppprop: 'disambiguation', lllang: other });
  const page = q.query?.pages?.[0];
  if (!page || page.missing) return { miss: `voce inesistente: ${subject}` };
  if (page.pageprops && 'disambiguation' in page.pageprops) return { miss: `pagina di disambiguazione: ${subject}` };
  const redirect = q.query?.redirects?.[0];
  if (redirect && norm(redirect.to) !== norm(s.title)) warnings.push(`immagine dalla voce «${redirect.to}», redirect da «${s.title}»: controllare che sia lo stesso soggetto`);
  if (!page.pageimage) {
    // La stessa voce nell'altra lingua (il collegamento interlinguistico è lo stesso soggetto):
    // spesso la voce inglese ha l'immagine che manca a quella italiana, o viceversa.
    const link = page.langlinks?.[0]?.title;
    if (otherLanguage && link) {
      const r = await resolveImage(`${other}:${link}`, false);
      if (!('miss' in r)) return r;
      return { miss: `voce senza immagine libera: ${s.lang}:${page.title}, e ${r.miss}` };
    }
    return { miss: `voce senza immagine libera: ${s.lang}:${page.title}` };
  }

  const f = await api(wiki, {
    titles: `File:${page.pageimage}`,
    prop: 'imageinfo|categories',
    iiprop: 'url|size|mime|extmetadata',
    iiurlwidth: String(THUMB_WIDTH),
    cllimit: 'max',
  });
  const file = f.query?.pages?.[0];
  const info = file?.imageinfo?.[0];
  if (!info) return { miss: `file senza informazioni: ${page.pageimage}` };
  const md = info.extmetadata ?? {};
  const code: string = md.License?.value ?? '';
  // Le categorie di un file di Commons si leggono solo su Commons, non dalla Wikipedia che lo usa.
  const catPage = file.imagerepository === 'shared' ? (await api('commons.wikimedia.org', { titles: `File:${page.pageimage}`, prop: 'categories', cllimit: 'max' })).query?.pages?.[0] : file;
  const cats: string[] = (catPage?.categories ?? []).map((k: { title: string }) => k.title);
  const unsafe = unsafeCategory(cats);
  if (unsafe) return { miss: `immagine non adatta a tutti (${unsafe}): ${page.pageimage}` };
  if (md.NonFree?.value === 'true' || !licenseOk(code, cats)) return { miss: `licenza non ammessa (${md.LicenseShortName?.value ?? code ?? '?'}): ${page.pageimage}` };

  const credit = [md.Attribution, md.Artist, md.Credit].map((f) => cleanCredit(f?.value ?? '')).find(Boolean) ?? '';
  if (!credit && code !== 'pd' && code !== 'cc0') return { miss: `licenza con attribuzione ma senza autore: ${page.pageimage}` };
  // Gli SVG (schemi, formule di struttura) vanno bene: Wikimedia ne dà la miniatura già in PNG.
  const raster = /^image\/(jpeg|png|webp|gif|tiff)$/.test(info.mime ?? '');
  if (!raster && !(info.mime === 'image/svg+xml' && info.thumburl)) return { miss: `formato non gestito (${info.mime}): ${page.pageimage}` };
  const width = raster ? info.width : info.thumbwidth; // un SVG si ingrandisce senza perdere nulla
  if (!width || width < MIN_WIDTH) return { miss: `immagine troppo piccola (${width} px): ${page.pageimage}` };
  const src = new URL(info.thumburl ?? info.url);
  src.search = ''; // Wikimedia aggiunge parametri di tracciamento (utm_…) che non servono

  const res = await get(src);
  if (!res.ok) return { miss: `scaricamento fallito (HTTP ${res.status}): ${src}` };
  const source = new Uint8Array(await res.arrayBuffer());
  if (source.length > MAX_SOURCE_BYTES) return { miss: `immagine troppo pesante (${source.length} byte): ${src}` };

  const { bytes, width: outWidth, height: outHeight } = await encodeWebp(source);
  if (bytes.length > MAX_BYTES) return { miss: `immagine troppo pesante anche in WebP (${bytes.length} byte): ${src}` };

  // Dove tagliarla nelle card: senza indicazioni l'app usa la sua regola, quindi un errore qui
  // (il modello dei volti non si scarica) non toglie l'immagine all'idea.
  const hints = await analyzeImage(Buffer.from(bytes)).catch((err: unknown) => {
    warnings.push(`punto di fuoco non calcolato: ${err instanceof Error ? err.message : String(err)}`);
    return {};
  });

  return {
    meta: {
      key: `${createHash('sha256').update(bytes).digest('hex').slice(0, 24)}.webp`,
      w: outWidth,
      h: outHeight,
      credit: (credit || 'Autore sconosciuto').slice(0, 160),
      license: code === 'pd' ? 'Pubblico dominio' : (md.LicenseShortName?.value ?? code),
      page: info.descriptionurl,
      article: `${s.lang}:${page.title}`,
      subject: subjectOf(`${s.lang}:${page.title}`, s.lang === 'en' ? page.langlinks?.[0]?.title : undefined),
      ...hints,
    },
    bytes,
    warnings,
  };
}
