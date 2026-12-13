// npm run polish -- --ids a,b: la rifinitura di polish.ts su idee già scritte (la notte la fa
// distill da sé, subito dopo il controllo dei duplicati). Il testo della fonte viene dalla cache in
// library/sources o, se manca, si riscarica.
import { parseArgs } from 'node:util';
import Anthropic from '@anthropic-ai/sdk';
import { MODEL } from './config.js';
import { loadSource, type Source } from './extract.js';
import { loadIdeas, type IdeaFile } from './markdown.js';
import { polishIdeas } from './polish.js';
import { oneLine } from './sanitize.js';

const { values } = parseArgs({
  options: {
    ids: { type: 'string' }, // id separati da virgole
    'dry-run': { type: 'boolean', default: false }, // stampa le modifiche senza toccare le idee
    model: { type: 'string', default: MODEL },
  },
});
if (!values.ids) {
  console.error('Uso: npm run polish -- --ids id1,id2 [--dry-run] [--model X]');
  process.exit(1);
}
const want = new Set(values.ids.split(',').map((s) => s.trim()).filter(Boolean));
const ideas = (await loadIdeas()).filter((i) => want.has(i.meta.id));
const missing = [...want].filter((id) => !ideas.some((i) => i.meta.id === id));
if (missing.length) console.error(`Idee non trovate: ${missing.join(', ')}`);

const bySource = new Map<string, IdeaFile[]>();
for (const i of ideas) bySource.set(i.meta.source.id, [...(bySource.get(i.meta.source.id) ?? []), i]);
const groups: { source: Source; ideas: IdeaFile[] }[] = [];
for (const batch of bySource.values()) {
  const url = batch[0].meta.source.url;
  if (!url) {
    console.error(`  ✗ ${oneLine(batch[0].meta.source.title)}: la fonte non ha un URL`);
    continue;
  }
  try {
    groups.push({ source: await loadSource(url), ideas: batch });
  } catch (err) {
    console.error(`  ✗ ${url}: ${err instanceof Error ? err.message : String(err)}`);
  }
}
const totals = await polishIdeas(new Anthropic(), values.model!, groups, { dryRun: values['dry-run'] });
if (totals.failed) process.exitCode = 1;
