---
id: e63a1e-v8-05-il-collo-di-bottiglia-costringe-l
lang: it
kind: concetto
context: Gli autoencoder, secondo Weng, Hinton e Salakhutdinov
topics:
  - ai
subtopics:
  - altro
source:
  id: e63a1e66232d
  lang: en
  title: An Overview of Deep Learning for Curious People
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-06-21-overview/
anchor: With limited capacity, the model is forced to form a very efficient encoding of the data, that is essentially the low-dimensional code we learned.
anchor_check: exact
quiz:
  q: Perché in un autoencoder lo strato centrale ha pochissimi nodi?
  a: Perché, con capacità limitata, la rete è costretta a formare una codifica molto efficiente dei dati, cioè la rappresentazione a bassa dimensione che si cerca.
deep: Hinton e Salakhutdinov hanno usato gli autoencoder per comprimere documenti su vari argomenti. Riducendoli a due sole dimensioni, l'autoencoder ha dato risultati molto migliori della PCA. Secondo Weng, questa compressione può accelerare il recupero di informazioni, sia di documenti sia di immagini.
image_subjects:
  - it:Autoencoder
  - en:Autoencoder
  - it:Analisi delle componenti principali
image:
  key: b894c46cd49a6ad4690e0431.webp
  w: 800
  h: 800
  credit: Nicoguaro
  license: CC BY 4.0
  page: https://commons.wikimedia.org/wiki/File:GaussianScatterPCA.svg
  article: it:Analisi delle componenti principali
  subject: Grafico di analisi delle componenti principali
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-17T02:23:40.900Z
---

# Il collo di bottiglia costringe l'autoencoder a comprimere

Un autoencoder è una rete per l'apprendimento non supervisionato, cioè senza esempi etichettati, che impara una rappresentazione a poche dimensioni di dati a molte dimensioni, come fa l'analisi delle componenti principali (PCA). Cerca di riprodurre l'ingresso, ma uno strato centrale con pochissimi nodi, il collo di bottiglia, ne limita la capacità. ==Con risorse così ridotte la rete è obbligata a trovare una codifica molto efficiente dei dati==, ed è proprio questa codifica a bassa dimensione che si vuole ottenere.
