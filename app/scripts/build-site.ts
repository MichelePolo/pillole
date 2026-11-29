// Costruisce dist/ per il Worker «pillole»: la pagina che rimanda all'app Nòus (site/), il service
// worker che disinstalla la vecchia PWA (site/sw.js), le icone e ideas.json (public/, che
// build-index ha appena rigenerato). Niente bundler: sono file statici.
import { cp, mkdir, readdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const app = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(app, 'dist');
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
for (const dir of ['public', 'site']) {
  for (const name of await readdir(path.join(app, dir))) await cp(path.join(app, dir, name), path.join(dist, name), { recursive: true });
}
console.log(`dist/: ${(await readdir(dist)).sort().join(', ')}`);
