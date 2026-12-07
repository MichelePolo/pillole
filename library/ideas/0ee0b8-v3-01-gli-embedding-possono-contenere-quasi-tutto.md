---
id: 0ee0b8-v3-01-gli-embedding-possono-contenere-quasi-tutto
lang: it
kind: dato
topics:
  - ai
  - tecnologia
subtopics:
  - modelli-linguistici
  - privacy-sicurezza
source:
  id: 0ee0b8f51ebf
  lang: en
  title: Do text embeddings perfectly encode text?
  author: Jack Morris
  site: The Gradient
  url: https://thegradient.pub/text-embedding-inversion/
anchor: the text embedding vector contains a fixed number of bits
anchor_check: exact
quiz:
  q: Perché un database di embedding non è al sicuro solo perché contiene numeri invece di testo?
  a: Perché dai vettori si può risalire, con metodi come vec2text, al testo originale quasi integralmente.
image_subjects:
  - en:Word embedding
  - it:Intelligenza artificiale generativa
deep: "Per chi conserva vettori, la conseguenza è pratica: l'archivio di embedding va protetto come l'archivio dei testi, perché la trasformazione numerica non separa il contenuto dalla sua forma. Pensare di aver anonimizzato i dati solo perché sono numeri è l'errore che questa ricostruzione smonta. Il vettore, che sembrava una riduzione innocua, custodisce il testo quasi intero."
deep_from: idea
image:
  key: 93923eae6389d88b294d4c4d.webp
  w: 800
  h: 748
  credit: Fschwarzentruber
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Word_embedding_illustration.svg
  article: en:Word embedding
  bg: "#ffffff"
  subject: Schema di word embedding
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-06T09:31:46.812Z
---

# Gli embedding possono contenere quasi tutto il testo originale

Un embedding è un vettore numerico prodotto da un modello neurale per rappresentare un testo. Si pensava che fosse una forma compressa e sicura, ma l'autore mostra che il testo può essere ricostruito quasi perfettamente a partire dal vettore. ==Un embedding non è quindi una protezione automatica dei dati==, e chi conserva vettori dovrebbe considerarli informazione sensibile come il testo stesso.
