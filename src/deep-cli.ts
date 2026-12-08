// npm run deep: «In profondità» per le idee pubblicate che non l'hanno (distillate prima del
// prompt v6), scritto dalla sola idea (deep.ts). Di default in batch, a metà prezzo.
import { createHash } from 'node:crypto';
import { appendFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import Anthropic from '@anthropic-ai/sdk';
import { BATCH_DEADLINE_MS, waitForBatch } from './batch.js';
import { costUsd, IDEAS_DIR, MODEL, RUNS_FILE } from './config.js';
import { buildRequest, IDEAS_PER_REQUEST, parseResponse } from './deep.js';
import { loadIdeas, setFrontKeys, type IdeaFile } from './markdown.js';
import { loadReviews, publishedIdeas } from './reviews.js';

const { values } = parseArgs({
  options: {
    ids: { type: 'string' }, // solo queste idee, separate da virgole
    limit: { type: 'string' },
    sync: { type: 'boolean', default: false }, // API sincrona invece del batch: per poche idee
    'dry-run': { type: 'boolean', default: false }, // stampa i testi senza toccare le idee
    model: { type: 'string', default: MODEL },
    // Riprende i risultati di un batch già lanciato: le idee di ogni richiesta si ritrovano dal
    // custom_id (vedi BATCHES_DIR), anche se nel frattempo la biblioteca è cambiata.
    batch: { type: 'string' },
  },
});
const model = values.model!;

const published = publishedIdeas(await loadIdeas(), await loadReviews());
let todo = published.filter((i) => !i.meta.deep);
if (values.ids) {
  const want = new Set(values.ids.split(',').map((s) => s.trim()));
  todo = todo.filter((i) => want.has(i.meta.id));
}
todo.sort((a, b) => a.meta.id.localeCompare(b.meta.id));
if (values.limit) todo = todo.slice(0, Number(values.limit));

const chunks: IdeaFile[][] = [];
for (let k = 0; k < todo.length; k += IDEAS_PER_REQUEST) chunks.push(todo.slice(k, k + IDEAS_PER_REQUEST));
console.log(`${todo.length} idee senza «In profondità» (${chunks.length} richieste${values.sync ? '' : ' in batch'})`);
if (!chunks.length && !values.batch) process.exit(0);

// Le richieste di un batch, per riprenderlo: il custom_id è «c<n>-<impronta degli id>» e il file
// .cache/deep-batches/<batch>.json tiene gli id delle idee di ogni richiesta. Le risposte numerano
// le idee della richiesta (n = 1, 2…), quindi per ritrovarle serve la stessa lista, nello stesso ordine.
const BATCHES_DIR = '.cache/deep-batches';
const fingerprint = (chunk: IdeaFile[]) => createHash('sha256').update(chunk.map((i) => i.meta.id).join(',')).digest('hex').slice(0, 12);
const customId = (chunk: IdeaFile[], k: number) => `c${k}-${fingerprint(chunk)}`;
async function chunksOfBatch(id: string): Promise<Map<string, IdeaFile[]>> {
  const out = new Map<string, IdeaFile[]>();
  const saved = await readFile(path.join(BATCHES_DIR, `${id}.json`), 'utf8').then((t) => JSON.parse(t) as Record<string, string[]>, () => null);
  if (saved) {
    // Un'idea tolta nel frattempo resta al suo posto come segnaposto: le altre non si spostano, e
    // il suo testo non si scrive (sotto si scrivono solo le idee di todo).
    const byId = new Map(published.map((i) => [i.meta.id, i]));
    for (const [cid, ids] of Object.entries(saved)) out.set(cid, ids.map((x) => byId.get(x) ?? ({ meta: { id: x } } as IdeaFile)));
    return out;
  }
  // Senza il file (batch lanciato altrove): le richieste di adesso, ma solo quelle con la stessa
  // impronta, cioè le stesse idee nello stesso ordine. I vecchi custom_id senza impronta («c3») si
  // saltano: per posizione un testo potrebbe finire sotto l'idea sbagliata.
  console.error(`  ${BATCHES_DIR}/${id}.json non c'è: si accettano solo le richieste con le stesse idee di adesso`);
  for (const [k, chunk] of chunks.entries()) out.set(customId(chunk, k), chunk);
  return out;
}

const texts = new Map<string, string>();
let inTok = 0;
let outTok = 0;
const take = (chunk: IdeaFile[], message: Anthropic.Message) => {
  inTok += message.usage.input_tokens;
  outTok += message.usage.output_tokens;
  for (const [id, t] of parseResponse(message, chunk)) texts.set(id, t);
};
const fail = (what: string, err: unknown) => console.error(`  ✗ ${what}: ${err instanceof Error ? err.message : String(err)}`);

const client = new Anthropic();
if (values.sync) {
  for (const [k, chunk] of chunks.entries()) {
    try {
      take(chunk, await client.messages.create(buildRequest(model, chunk)));
    } catch (err) {
      fail(`richiesta c${k}`, err);
    }
  }
} else {
  let byCustomId: Map<string, IdeaFile[]>;
  let batch: Anthropic.Messages.MessageBatch;
  if (values.batch) {
    batch = await client.messages.batches.retrieve(values.batch);
    byCustomId = await chunksOfBatch(batch.id);
  } else {
    byCustomId = new Map(chunks.map((c, k) => [customId(c, k), c]));
    batch = await client.messages.batches.create({ requests: [...byCustomId].map(([custom_id, c]) => ({ custom_id, params: buildRequest(model, c) })) });
    await mkdir(BATCHES_DIR, { recursive: true });
    await writeFile(path.join(BATCHES_DIR, `${batch.id}.json`), JSON.stringify(Object.fromEntries([...byCustomId].map(([cid, c]) => [cid, c.map((i) => i.meta.id)]))));
  }
  console.log(`Batch ${batch.id}, in attesa…`);
  if (!(await waitForBatch(client, batch))) {
    // Il batch non si annulla: i risultati restano da riprendere, quando ci sono.
    console.error(`Batch ${batch.id} non finito in ${BATCH_DEADLINE_MS / 60_000} minuti: riprendilo con npm run deep -- --batch ${batch.id}`);
    process.exit(0);
  }
  for await (const r of await client.messages.batches.results(batch.id)) {
    if (r.result.type !== 'succeeded') {
      console.error(`  ✗ richiesta ${r.custom_id}: ${r.result.type}`);
      continue;
    }
    const chunk = byCustomId.get(r.custom_id);
    if (!chunk) {
      console.error(`  ✗ richiesta ${r.custom_id}: idee non ritrovate, saltata`);
      continue;
    }
    try {
      take(chunk, r.result.message);
    } catch (err) {
      fail(`richiesta ${r.custom_id}`, err);
    }
  }
}

const usd = costUsd(model, inTok, outTok) * (values.sync ? 1 : 0.5);
// Le idee ancora senza «In profondità»: con --batch possono essere anche fuori da todo (--ids, --limit).
for (const idea of published.filter((i) => !i.meta.deep)) {
  const deep = texts.get(idea.meta.id);
  if (!deep) continue;
  if (values['dry-run']) {
    console.log(`\n${idea.title}\n  ${deep}`);
    continue;
  }
  const file = path.join(IDEAS_DIR, idea.path); // idea.path è solo il nome del file
  await writeFile(file, setFrontKeys(await readFile(file, 'utf8'), { deep, deep_from: 'idea' }));
}
console.log(`«In profondità» per ${texts.size} idee su ${todo.length} · ${inTok} + ${outTok} token · $${usd.toFixed(3)}`);
if (!values['dry-run']) await appendFile(RUNS_FILE, JSON.stringify({ at: new Date().toISOString(), kind: 'deep', model, ideas: texts.size, input_tokens: inTok, output_tokens: outTok, usd }) + '\n');
