import { existsSync } from 'node:fs';
import path from 'node:path';

// Carica ANTHROPIC_API_KEY e le altre variabili da .env (Node >= 20.12).
if (existsSync('.env')) process.loadEnvFile('.env');

// Modello dei compiti brevi: controllo dei duplicati, immagini, box di approfondimento.
export const MODEL = process.env.PILLOLE_MODEL ?? 'claude-haiku-5-5';
// Modello che distilla le idee. Sonnet segue il registro per tema e inventa molto meno di Haiku
// (confronto alla cieca del 12 dicembre 2026), a circa 0,03 $ per fonte con il batch.
export const DISTILL_MODEL = process.env.PILLOLE_DISTILL_MODEL ?? 'claude-sonnet-5-5';

// Cambia questa stringa ogni volta che modifichi il prompt in prompt.ts:
// la revisione calcola il tasso di scarto separatamente per ogni versione.
export const PROMPT_VERSION = 'v8';

// Versioni le cui idee restano valide con il prompt corrente, dalla più vecchia.
// v3 ha solo allargato il vocabolario degli argomenti: le idee v2 non vanno rifatte.
// v4 corregge come le idee attribuiscono le tesi, i commenti sull'idea, titoli e quiz: le
// idee v2 e v3 restano valide (la revisione le ha già corrette a mano).
// v5 aggiunge l'occhiello (context) e chiede domande del quiz che si leggono da sole: le idee
// precedenti restano valide così come sono, senza occhiello (decisione del 6 dicembre 2026).
// v6 aggiunge «In profondità» (deep), scritto dalla fonte: le idee precedenti restano valide e
// ricevono un «In profondità» scritto dalla sola idea con npm run deep (decisione del 7 dicembre 2026).
// v7 scrive corpo e deep in un registro che dipende dal primo tema (scientifico, saggistico,
// accessibile), con esempi di stile: le idee precedenti restano valide (decisione del 12 dicembre 2026).
// v8 rinforza la regola 4c: ogni scheda spiega da sé i termini tecnici (anche nel deep) e non chiude
// con una frase a effetto; nella prima notte v7 un'idea su tre ci cadeva (12 dicembre 2026).
// build-index le pubblica (per ogni fonte, solo la versione più recente) e distill
// non ridistilla le fonti già fatte con una di queste, se non con --force.
export const COMPATIBLE_PROMPT_VERSIONS: readonly string[] = ['v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8'];

export const LIBRARY_DIR = path.resolve(process.env.PILLOLE_LIBRARY ?? 'library');
export const IDEAS_DIR = path.join(LIBRARY_DIR, 'ideas');
export const SOURCES_DIR = path.join(LIBRARY_DIR, 'sources');
export const REVIEWS_FILE = path.join(LIBRARY_DIR, 'reviews.jsonl');
export const RUNS_FILE = path.join(LIBRARY_DIR, 'runs.jsonl');

// Embedding delle idee (npm run embed): un file per modello, una riga JSON per idea
// ({"id", "vec"}, vettore normalizzato), in ordine di id. Una riga per idea fa sì che due
// PR che aggiungono idee tocchino righe diverse e git le unisca da solo.
export const EMBED_MODEL = 'Xenova/multilingual-e5-small';
export const EMBEDDINGS_FILE = path.join(LIBRARY_DIR, 'embeddings', 'multilingual-e5-small.jsonl');

// Oltre questa lunghezza il testo viene troncato. Con Haiku 5.5 un prompt sopra i
// 100.000 token paga tariffe cinque volte più alte: 200.000 caratteri restano sotto.
export const MAX_SOURCE_CHARS = 200_000;
// Sotto questa lunghezza la fonte si rifiuta: è una pagina anti-bot, un paywall o un
// estratto vuoto (la pagina di Springer "Client Challenge" ne ha 209).
export const MIN_SOURCE_CHARS = 1_500;
// Un articolo lungo e denso supera i 12.000 token di risposta: il 14 dicembre 2026
// «From GAN to WGAN» di Lil'Log è stato troncato e perso. L'SDK rifiuta le richieste
// sincrone senza streaming oltre circa 21.000 token: 16.000 ci stanno con margine.
export const MAX_OUTPUT_TOKENS = 16_000;

// Obiettivo del passo 1: scartare meno di un'idea su cinque.
export const TARGET_DISCARD_RATE = 0.2;

interface Rate { in: number; out: number }
interface Pricing { short: Rate; long?: Rate; threshold?: number }

// Dollari per milione di token, API sincrona (il batch costa la metà).
// Fonte: https://platform.claude.com/docs/en/about-claude/pricing, novembre 2026.
export const PRICES: Record<string, Pricing> = {
  'claude-haiku-5-5': { short: { in: 0.1, out: 0.5 }, long: { in: 0.5, out: 2.5 }, threshold: 100_000 },
  'claude-sonnet-5-5': { short: { in: 2, out: 10 } },
};

// I token del prompt in cache (cache_control: il prompt di sistema di distill) non sono in
// input_tokens: scriverli in cache costa 1,25 volte l'ingresso, rileggerli un decimo.
export interface CacheTokens { write: number; read: number }
export const CACHE_WRITE_FACTOR = 1.25;
export const CACHE_READ_FACTOR = 0.1;

export function costUsd(model: string, inputTokens: number, outputTokens: number, cache: CacheTokens = { write: 0, read: 0 }): number {
  const p = PRICES[model];
  if (!p) return Number.NaN;
  // La soglia delle tariffe lunghe vale per tutto il prompt, cache compresa.
  const prompt = inputTokens + cache.write + cache.read;
  const rate = p.long && p.threshold && prompt > p.threshold ? p.long : p.short;
  const input = inputTokens + cache.write * CACHE_WRITE_FACTOR + cache.read * CACHE_READ_FACTOR;
  return (input * rate.in + outputTokens * rate.out) / 1_000_000;
}
