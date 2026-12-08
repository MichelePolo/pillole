---
id: 189b69-v3-04-con-larghezza-infinita-la-rete-evolve
lang: it
kind: metodo
topics:
  - ai
  - matematica
subtopics:
  - modelli-linguistici
  - probabilita-statistica
source:
  id: 189b698067bc
  lang: en
  title: Some Math behind Neural Tangent Kernel
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2022-09-08-ntk/
anchor: a neural network with infinite width can be considerably simplified as governed by the above linearized model
anchor_check: exact
quiz:
  q: Perché una rete di larghezza infinita può essere trattata come un modello lineare durante l'addestramento?
  a: Perché l'approssimazione di Taylor al primo ordine intorno ai parametri iniziali, con kernel costante, rende la dinamica dell'output lineare e risolvibile in forma chiusa.
image_subjects:
  - en:Neural tangent kernel
  - it:Rete neurale artificiale
  - en:Taylor series
deep: "Linearizzare la rete al primo ordine attorno ai pesi iniziali vuol dire trattarla come una funzione lineare dei parametri, e questo cambia il modo in cui si legge l'errore: con perdita quadratica la distanza dalle previsioni agli obiettivi si riduce a ritmo esponenziale, quindi la velocità di convergenza si può calcolare in anticipo. La tesi dell'autore è che, per reti molto larghe, questa lettura lineare descriva l'intero addestramento."
deep_from: idea
image:
  key: b610d7d361e03eb533039136.webp
  w: 800
  h: 800
  credit: IkamusumeFan
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Sintay_SVG.svg
  article: en:Taylor series
  bg: "#ffffff"
  subject: Approssimazioni di Taylor del seno
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-07T08:54:21.364Z
---

# Con larghezza infinita la rete evolve come un modello lineare

Sviluppando la funzione della rete con Taylor al primo ordine intorno ai parametri iniziali, la dinamica dell'addestramento si semplifica in un modello lineare. Nel limite di larghezza infinita, il kernel rimane costante, quindi l'evoluzione dell'output si può risolvere in forma chiusa. Con perdita quadratica, la distanza tra previsioni e obiettivi decresce esponenzialmente. Secondo l'autore, questo implica che una rete molto larga può essere trattata come un modello lineare sotto discesa del gradiente.
