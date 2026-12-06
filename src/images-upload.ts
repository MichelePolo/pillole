// Carica le immagini preparate in .cache/images/ nell'archivio di Nòus (bucket R2 dietro nous-api).
// Il nome è l'hash del contenuto: se il file c'è già (HEAD 200) non si ricarica.
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export const IMAGES_BASE = process.env.NOUS_IMAGES_URL ?? 'https://nous.worksonmy.com/img';
export const IMAGES_CACHE = path.resolve('.cache/images'); // le immagini preparate, prima e dopo il caricamento
export const imageUrl = (key: string) => `${IMAGES_BASE}/${key}`;

export interface UploadTotals { uploaded: number; present: number; failed: string[] }

export async function uploadImages(keys: Iterable<string>, cacheDir: string, log: (s: string) => void = console.log): Promise<UploadTotals> {
  const token = process.env.IMAGES_UPLOAD_TOKEN;
  if (!token) throw new Error('manca IMAGES_UPLOAD_TOKEN (nel .env in locale, nei secret su GitHub)');
  const totals: UploadTotals = { uploaded: 0, present: 0, failed: [] };
  for (const key of new Set(keys)) {
    const url = imageUrl(key);
    for (let attempt = 1; ; attempt++) {
      try {
        const head = await fetch(url, { method: 'HEAD' });
        await head.body?.cancel(); // una risposta non letta tiene aperta la connessione (e il processo)
        if (head.ok) {
          totals.present++;
          break;
        }
        const body = await readFile(path.join(cacheDir, key));
        const res = await fetch(url, { method: 'PUT', body, headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'image/webp' } });
        const text = await res.text();
        if (!res.ok) throw new Error(`HTTP ${res.status} ${text.slice(0, 200)}`);
        totals.uploaded++;
        break;
      } catch (err) {
        // Un errore di rete passeggero («fetch failed»): si riprova due volte prima di arrendersi.
        if (attempt < 3) {
          await new Promise((r) => setTimeout(r, 3000 * attempt));
          continue;
        }
        totals.failed.push(key);
        log(`  ✗ ${key}: ${err instanceof Error ? err.message : String(err)}`);
        break;
      }
    }
  }
  return totals;
}
