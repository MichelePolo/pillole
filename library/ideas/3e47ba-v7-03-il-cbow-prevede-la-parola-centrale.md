---
id: 3e47ba-v7-03-il-cbow-prevede-la-parola-centrale
lang: it
kind: concetto
context: Il modello CBOW per imparare vettori di parole
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 3e47ba682561
  lang: en
  title: Learning Word Embedding
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-10-15-word-embedding/
anchor: Because the averaging stage smoothes over a lot of the distributional information, some people believe the CBOW model is better for small dataset.
anchor_check: exact
quiz:
  q: Nel modello CBOW per gli embedding, che cosa si fa con i vettori delle parole di contesto e con quale effetto?
  a: Si mediano in un vettore di lunghezza fissa, il che attenua molta informazione distribuzionale.
deep: Nell'esempio della fonte, il bersaglio è «swing» e il contesto è «sentence should the sword». La media dei vettori è lo strato nascosto del modello. Che il CBOW funzioni meglio con pochi dati è presentato come un'opinione diffusa («some people believe»), non come un risultato dimostrato.
image_subjects:
  - en:Word2vec
  - en:Tomáš Mikolov
image_miss: "voce senza immagine libera: en:Word2Vec, e voce senza immagine libera: it:Word2vec · en:Tomáš Mikolov: immagine già usata da un'idea della stessa fonte"
prompt_version: v7
model: claude-sonnet-5-5
created: 2026-12-12T02:20:11.498Z
---

# Il CBOW prevede la parola centrale dal contesto

Il Continuous Bag-of-Words (CBOW) rovescia la direzione dello skip-gram: invece di prevedere il contesto dal bersaglio, prevede la parola bersaglio a partire dalle parole che la circondano. Poiché le parole di contesto sono più d'una, i loro vettori, ottenuti moltiplicando il vettore di input per la matrice degli embedding W, vengono mediati in un unico vettore di lunghezza fissa. ==La media attenua molta dell'informazione distribuzionale==, e per questo alcuni ritengono il CBOW più adatto ai dataset piccoli.
