// npm run images:sheets -- --out <cartella> [--ids a,b] [--since 2026-12-06]
// Fogli di provini per la revisione delle immagini: 20 per foglio, numerate, e una legenda TSV
// (numero, id, occhiello, titolo, voce, licenza, avvisi). Si guardano i fogli, si leggono i
// numeri nella legenda e le immagini da togliere si passano a «npm run images -- --reject …».
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import sharp, { type OverlayOptions } from 'sharp';
import { IMAGES_CACHE, imageUrl } from './images-upload.js';
import { loadIdeas, type IdeaFile } from './markdown.js';
import { loadReviews, publishedIdeas } from './reviews.js';

const { values } = parseArgs({
  options: {
    out: { type: 'string', default: 'images-review' },
    ids: { type: 'string' },
    since: { type: 'string' }, // solo le idee create da questa data (ISO)
    per: { type: 'string', default: '20' },
  },
});

const TILE = 300;
const COLS = 5;
const LABEL = 54;

let ideas = publishedIdeas(await loadIdeas(), await loadReviews()).filter((i) => i.meta.image);
if (values.ids) {
  const want = new Set(values.ids.split(',').map((s) => s.trim()));
  ideas = ideas.filter((i) => want.has(i.meta.id));
}
if (values.since) ideas = ideas.filter((i) => i.meta.created >= values.since!);

const per = Number(values.per);
await mkdir(values.out!, { recursive: true });
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const cut = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

// L'immagine dalla cache locale o, se manca (preparata su un'altra macchina), dall'archivio.
async function bytesOf(i: IdeaFile): Promise<Buffer> {
  const key = i.meta.image!.key;
  try {
    return await sharp(path.join(IMAGES_CACHE, key)).toBuffer();
  } catch {
    const res = await fetch(imageUrl(key));
    if (!res.ok) throw new Error(`immagine ${key}: HTTP ${res.status}`);
    return Buffer.from(await res.arrayBuffer());
  }
}

const legend = ['n\tid\tocchiello\ttitolo\tvoce\tlicenza\tcrediti'];
let n = 0;
for (let s = 0; s * per < ideas.length; s++) {
  const page = ideas.slice(s * per, (s + 1) * per);
  const rows = Math.ceil(page.length / COLS);
  const tiles: OverlayOptions[] = [];
  for (const [k, i] of page.entries()) {
    n++;
    const img = i.meta.image!;
    const left = (k % COLS) * TILE;
    const top = Math.floor(k / COLS) * (TILE + LABEL);
    const pic = await sharp(await bytesOf(i)).resize(TILE - 8, TILE - 8, { fit: 'contain', background: '#ffffff' }).toBuffer();
    tiles.push({ input: pic, left: left + 4, top: top + 4 });
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${TILE}" height="${LABEL}">
      <rect x="4" y="2" width="44" height="24" rx="6" fill="#1d1b18"/>
      <text x="26" y="20" font-family="sans-serif" font-size="16" font-weight="700" fill="#fff" text-anchor="middle">${n}</text>
      <text x="54" y="19" font-family="sans-serif" font-size="13" fill="#1d1b18">${esc(cut(i.meta.context ?? i.title, 30))}</text>
      <text x="6" y="44" font-family="sans-serif" font-size="12" fill="#6b655c">${esc(cut(img.article, 40))}</text>
    </svg>`;
    tiles.push({ input: Buffer.from(svg), left, top: top + TILE });
    legend.push([n, i.meta.id, i.meta.context ?? '', i.title, img.article, img.license, img.credit].join('\t'));
  }
  const file = path.join(values.out!, `foglio-${String(s + 1).padStart(3, '0')}.jpg`);
  await sharp({ create: { width: COLS * TILE, height: rows * (TILE + LABEL), channels: 3, background: '#ffffff' } })
    .composite(tiles)
    .jpeg({ quality: 82 })
    .toFile(file);
}
await writeFile(path.join(values.out!, 'legenda.tsv'), legend.join('\n') + '\n');
console.log(`${n} immagini in ${Math.ceil(n / per)} fogli · ${values.out}/`);
