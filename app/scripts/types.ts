// Il formato di public/ideas.json, prodotto da build-index.ts. Lo leggono l'app Nòus (fino alla
// 0.1.x) e lo script di sincronizzazione di nous-mobile, che lo copia in D1 (passo 5).
export interface StoredIdea {
  id: string;
  context?: string; // occhiello, solo per le idee dal prompt v5
  deep?: string; // «In profondità»: dalla fonte (prompt v6) o dalla sola idea (npm run deep)
  title: string;
  body: string;
  kind: string;
  topics: string[];
  subtopics: string[];
  sourceLang: string;
  source: { id: string; title: string; author?: string; site?: string; url?: string };
  quiz: { q: string; a: string };
  // L'immagine (dicembre 2026), da Wikimedia Commons: il file è https://nous.worksonmy.com/img/<key>.
  // credit e license vanno mostrati (le licenze CC BY e CC BY-SA chiedono l'attribuzione).
  image?: { key: string; w: number; h: number; credit: string; license: string; page: string; subject?: string; focus?: { x: number; y: number }; bg?: string };
  created?: string; // ISO, dalla libreria: l'API numera le idee in ordine di pubblicazione
  vec?: string; // embedding centrato e normalizzato, 384 interi a 8 bit in base64
}

export interface IdeasFile {
  version: string;
  generated: string;
  ideas: StoredIdea[];
}
