---
id: 57a4a3-v3-05-non-tutti-gli-strati-di-una
lang: it
kind: dato
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 57a4a31db8fe
  lang: en
  title: Are Deep Neural Networks Dramatically Overfitted?
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2019-03-14-overfit/
anchor: "Are all layers created equal? The short answer is: No."
anchor_check: near
quiz:
  q: Quali strati di una rete tendono a essere critici quando li si reinizializza?
  a: Soprattutto i primi strati, quelli più vicini all'ingresso, mentre reinizializzare gli strati superiori causa solo un calo trascurabile.
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - en:Residual neural network
  - en:Deep learning
  - en:Artificial neural network
deep: Riportare uno strato al valore iniziale mostra che solo i primi, vicino all'ingresso, sono davvero critici, mentre i superiori contano poco. Ne segue che una rete sovra-capacitata tende a usare pochi strati decisivi. Nelle reti residuali, invece, le connessioni di scorciatoia spalmano questa sensibilità lungo tutta la profondità.
deep_from: idea
image:
  key: 65682375d898be3e0054ed38.webp
  w: 800
  h: 1039
  credit: Cosmia Nebula
  license: CC0
  page: https://commons.wikimedia.org/wiki/File:ResBlock-stream.svg
  article: en:Residual neural network
  bg: "#ffffff"
  subject: Schema di un blocco residuale
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-28T10:34:15.258Z
---

# Non tutti gli strati di una rete contano allo stesso modo

Reinizializzare o ri-randomizzare un singolo strato mostra quanto ciascuno sia critico. Ri-randomizzare qualunque strato distrugge le prestazioni, mentre se lo si riporta al valore iniziale risultano critici solo i primi strati, vicini all'ingresso; gli strati superiori contano poco. Nelle reti residuali le connessioni di scorciatoia distribuiscono questa sensibilità lungo la rete. ==Gli strati non sono tutti uguali==, e questo suggerisce che le reti sovra-capacitate si limitano da sole a pochi strati critici.
