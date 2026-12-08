---
id: 9e1d58-v6-05-alphago-zero-impara-giocando-contro-se
lang: it
kind: storia
context: Silver e colleghi, su AlphaGo Zero
topics:
  - ai
subtopics:
  - agenti
  - sicurezza-allineamento
source:
  id: 9e1d58627b38
  lang: en
  title: A (Long) Peek into Reinforcement Learning
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-02-19-rl-overview/
anchor: AlphaGo Zero used only reinforcement learning and self-play without human knowledge beyond the basic rules.
anchor_check: exact
quiz:
  q: In che cosa AlphaGo Zero si differenzia da AlphaGo nel modo di imparare a giocare a Go?
  a: AlphaGo Zero impara solo con il reinforcement learning e l'autogioco, senza partite di esperti umani oltre alle regole.
deep: Rispetto ad AlphaGo, la versione Zero ha eliminato l'apprendimento supervisionato e ha unito in un'unica rete la politica e la funzione di valore. Il testo sottolinea che ha ottenuto prestazioni migliori con un tempo di addestramento più breve. Gli autori del testo suggeriscono di leggere i due articoli affiancati per cogliere le differenze, che sono soprattutto di architettura e di fonte dei dati di addestramento.
image_subjects:
  - en:AlphaGo Zero
  - en:AlphaGo
image_miss: "voce senza immagine libera: en:AlphaGo Zero, e voce senza immagine libera: it:AlphaGo Zero · voce senza immagine libera: en:AlphaGo, e voce senza immagine libera: it:AlphaGo"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-08T13:22:50.949Z
---

# AlphaGo Zero impara giocando contro sé stesso

AlphaGo Zero ha raggiunto un livello da professionista usando solo apprendimento per rinforzo e partite contro sé stesso, senza partite di esperti umani oltre alle regole del gioco. Rete neurale e ricerca ad albero Monte Carlo lavorano insieme: la rete suggerisce le mosse e valuta le posizioni, la ricerca migliora la scelta, e la rete viene poi addestrata sui risultati. ==Un sistema può superare la conoscenza umana partendo solo dalle regole.==
