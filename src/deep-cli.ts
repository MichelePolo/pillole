// npm run deep: «In profondità» per le idee pubblicate che non l'hanno (distillate prima del
// prompt v6), scritto dalla sola idea (deep.ts). Di default in batch, a metà prezzo.
import { appendFile, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { parseArgs } from 'node:util';
import Anthropic from '@anthropic-ai/sdk';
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
    // Riprende i risultati di un batch già lanciato (stesse idee, stesso ordine: niente scritto nel frattempo).
    batch: { type: 'string' },
  },
});
const model = values.model!;

let todo = publishedIdeas(await loadIdeas(), await loadReviews()).filter((i) => !i.meta.deep);
if (values.ids) {
  const want = new Set(values.ids.split(',').map((s) => s.trim()));
  todo = todo.filter((i) => want.has(i.meta.id));
}
todo.sort((a, b) => a.meta.id.localeCompare(b.meta.id));
if (values.limit) todo = todo.slice(0, Number(values.limit));

const chunks: IdeaFile[][] = [];
for (let k = 0; k < todo.length; k += IDEAS_PER_REQUEST) chunks.push(todo.slice(k, k + IDEAS_PER_REQUEST));
console.log(`${todo.length} idee senza «In profondità» (${chunks.length} richieste${values.sync ? '' : ' in batch'})`);
if (!chunks.length) process.exit(0);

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
  const batch = values.batch
    ? await client.messages.batches.retrieve(values.batch)
    : await client.messages.batches.create({ requests: chunks.map((c, k) => ({ custom_id: `c${k}`, params: buildRequest(model, c) })) });
  console.log(`Batch ${batch.id}, in attesa…`);
  let status = batch;
  while (status.processing_status !== 'ended') {
    await new Promise((r) => setTimeout(r, 30_000));
    status = await client.messages.batches.retrieve(batch.id);
  }
  for await (const r of await client.messages.batches.results(batch.id)) {
    if (r.result.type !== 'succeeded') {
      console.error(`  ✗ richiesta ${r.custom_id}: ${r.result.type}`);
      continue;
    }
    try {
      take(chunks[Number(r.custom_id.slice(1))], r.result.message);
    } catch (err) {
      fail(`richiesta ${r.custom_id}`, err);
    }
  }
}

const usd = costUsd(model, inTok, outTok) * (values.sync ? 1 : 0.5);
for (const idea of todo) {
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
