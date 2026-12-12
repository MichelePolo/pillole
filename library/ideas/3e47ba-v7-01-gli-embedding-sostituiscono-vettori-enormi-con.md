---
id: 3e47ba-v7-01-gli-embedding-sostituiscono-vettori-enormi-con
lang: it
kind: concetto
context: Lilian Weng, dal one-hot ai word embedding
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
anchor: Word embedding represents words and phrases in vectors of (non-binary) numeric values with much lower and thus denser dimensions.
anchor_check: exact
quiz:
  q: Perché nel trattamento del linguaggio si preferisce l'embedding al one-hot encoding applicato all'intero vocabolario?
  a: Il one-hot richiede centinaia di migliaia di dimensioni, mentre l'embedding usa vettori numerici densi con molte meno dimensioni.
deep: "Un buon embedding dovrebbe soddisfare due aspettative intuitive, secondo Lilian Weng. La prima è approssimare la somiglianza: «cat» e «kitten» devono stare vicini nello spazio ridotto. La seconda è rivelare relazioni semantiche nascoste: il rapporto tra «cat» e «kitten» è analogo a quello tra «dog» e «puppy»."
image_subjects:
  - en:Word embedding
  - en:One-hot
image_miss: "en:Word embedding: immagine già usata da 3 idee · voce senza immagine libera: en:One-hot, e voce senza immagine libera: it:One-hot"
prompt_version: v7
model: claude-sonnet-5-5
created: 2026-12-12T02:20:11.497Z
---

# Gli embedding sostituiscono vettori enormi con vettori densi

Per far elaborare un testo a un modello di apprendimento automatico, le parole vanno trasformate in numeri. L'approccio più semplice è il one-hot encoding (codifica a un solo bit attivo): ogni parola distinta è una dimensione del vettore, con valore 1 se la parola è presente e 0 se manca. Con un vocabolario intero servono però centinaia di migliaia di dimensioni, il che è poco pratico. Un word embedding rappresenta parole ed espressioni con vettori di valori numerici non binari, con molte meno dimensioni e quindi più densi. ==Si passa da una dimensione per parola a poche dimensioni dense per rappresentarla.==
