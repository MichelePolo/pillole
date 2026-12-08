---
id: 873010-v3-02-confrontare-ogni-token-con-il-migliore
lang: it
kind: metodo
topics:
  - ai
  - tecnologia
subtopics:
  - modelli-linguistici
source:
  id: 873010a9ddd2
  lang: en
  title: First Token Cutoff LLM sampling
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/142
anchor: the algorithm refuses every token that is worse than a given percentage if compared to T0
anchor_check: exact
quiz:
  q: Come viene misurato, nel First Token Cutoff, quanto un token è peggiore del migliore?
  a: Con la formula 1 meno la probabilità del token diviso per la probabilità del token migliore T0, e lo si accetta solo se non supera la soglia co.
image_subjects:
  - en:Large language model
  - en:Softmax function
image_miss: "en:Large language model: immagine già usata da un'idea della stessa fonte · voce senza immagine libera: en:Softmax function, e voce senza immagine libera: it:Funzione softmax"
deep: "Il criterio confronta ogni candidato con il token più probabile e misura quanto il suo valore scende rispetto a quello di partenza. Il risultato è una soglia che non dipende dalla forma della distribuzione: il peggior token ammesso ha un confine preciso, fissato dal parametro co. Per questo il parametro risulta comprensibile, perché basta decidere quanto distacco dalla scelta migliore si accetta."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-22T09:53:05.496Z
---

# Confrontare ogni token con il migliore

Il First Token Cutoff propone di fissare una soglia relativa al token più probabile T0. Per ogni altro token si calcola quanto è peggiore di T0 come rapporto, cioè 1 meno la probabilità del token diviso per quella di T0. Solo i token con questo scarto entro un valore fissato, chiamato co, entrano nell'insieme da cui si estrae a caso. In questo modo esiste un limite rigido e comprensibile al peggior token ammesso, indipendentemente dalla forma della distribuzione. Secondo l'autore, questa semplicità rende il parametro intuitivo da usare.
