---
id: 7b9f4f-v3-04-un-idea-di-novita-va-misurata
lang: it
kind: metodo
topics:
  - ai
  - matematica
subtopics:
  - agenti
  - probabilita-statistica
source:
  id: 7b9f4f54765d
  lang: en
  title: Exploration Strategies in Deep Reinforcement Learning
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2020-06-07-exploration-drl/
anchor: We need an non-zero count for most states, even when they haven't been seen before.
anchor_check: exact
quiz:
  q: Perché il semplice conteggio delle visite non basta negli spazi di stati continui o ad alta dimensione?
  a: Perché quasi tutti gli stati risultano mai visitati, quindi serve una stima di conteggio non nulla anche per stati nuovi.
image_subjects:
  - en:Reinforcement learning
  - en:Hash function
  - en:Density estimation
deep: Quando gli stati sono continui o ad alta dimensione, contare le visite smette di funzionare, perché quasi nessuno stato risulta mai visto prima. Il conteggio va allora sostituito con una stima, uno pseudo-conteggio ottenuto da un modello di densità o da funzioni hash che raggruppano stati simili. In questo modo anche uno stato mai incontrato riceve un valore di novità significativo, invece di essere trattato come del tutto sconosciuto.
deep_from: idea
image:
  key: 82dbcbbaf5058a120976e46a.webp
  w: 800
  h: 613
  credit: Jorge Stolfi
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Hash_table_4_1_1_0_0_1_0_LL.svg
  article: en:Hash function
  bg: "#ffffff"
  subject: Schema di una funzione di hash
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-21T09:56:47.930Z
---

# Un'idea di novità va misurata, non solo contata

Contare quante volte uno stato è stato visitato funziona nei problemi semplici, ma diventa impraticabile quando gli stati sono continui o ad alta dimensione, perché quasi nessuno stato risulta mai visto. La soluzione è stimare uno pseudo-conteggio con un modello di densità o con funzioni hash che raggruppano stati simili. ==Così anche gli stati nuovi ricevono un valore di novità significativo.==
