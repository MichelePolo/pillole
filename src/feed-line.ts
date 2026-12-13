// Una riga di feeds.txt: «URL [max=N] [skip=PEZZO …] # nome».
// - max=N abbassa per quel feed il numero di articoli a notte (mai sopra --max): serve a bilanciare
//   i temi senza togliere le fonti;
// - skip=PEZZO scarta gli articoli il cui percorso contiene PEZZO (senza distinguere maiuscole):
//   serve a lasciare fuori una rubrica di un feed che per il resto va bene. Si può ripetere.
export interface FeedLine { url: string; name: string; max?: number; skip?: string[] }

export function parseFeedLine(line: string): FeedLine | null {
  const l = line.trim();
  if (!/^https?:\/\//.test(l)) return null;
  const [head, ...comment] = l.split('#');
  const [url, ...opts] = head.trim().split(/\s+/);
  const m = opts.map((o) => /^max=(\d+)$/.exec(o)).find(Boolean);
  const skip = opts.flatMap((o) => /^skip=(\S+)$/.exec(o)?.[1] ?? []).map((s) => s.toLowerCase());
  return { url, name: comment.join('#').trim() || new URL(url).hostname, ...(m && { max: Number(m[1]) }), ...(skip.length > 0 && { skip }) };
}

// Vero se l'articolo appartiene a una rubrica esclusa con skip=.
export function isSkipped(link: string, feed: FeedLine): boolean {
  if (!feed.skip) return false;
  const p = new URL(link).pathname.toLowerCase();
  return feed.skip.some((s) => p.includes(s));
}
