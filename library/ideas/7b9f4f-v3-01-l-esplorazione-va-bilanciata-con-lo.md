---
id: 7b9f4f-v3-01-l-esplorazione-va-bilanciata-con-lo
lang: it
kind: concetto
topics:
  - ai
  - psicologia
subtopics:
  - agenti
  - abitudini-motivazione
source:
  id: 7b9f4f54765d
  lang: en
  title: Exploration Strategies in Deep Reinforcement Learning
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2020-06-07-exploration-drl/
anchor: committing to solutions too quickly without enough exploration sounds pretty bad
anchor_check: exact
quiz:
  q: Perché impegnarsi troppo presto su una soluzione è un problema per un agente che apprende?
  a: Perché senza esplorazione sufficiente l'agente può restare bloccato in minimi locali o fallire completamente.
image_subjects:
  - en:Multi-armed bandit
  - en:Reinforcement learning
  - en:Exploration-exploitation dilemma
deep: "Chi apprende per prove deve dosare il tempo tra usare ciò che sa e tentare strade nuove, perché fermarsi presto può intrappolarlo in una soluzione mediocre. Gli algoritmi attuali sfruttano già bene ciò che trovano, mentre la parte da migliorare resta l'esplorazione. La stessa dinamica si ritrova fuori dall'informatica: chi non prova alternative tende a restare con la prima soluzione decente trovata."
deep_from: idea
image:
  key: 9b682909740e73c8c657fafb.webp
  w: 800
  h: 558
  credit: Yamaguchi先生
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Las_Vegas_slot_machines.jpg
  article: en:Multi-armed bandit
  subject: Slot machine a Las Vegas
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-21T09:56:47.927Z
---

# L'esplorazione va bilanciata con lo sfruttamento

Un agente di apprendimento per rinforzo deve scegliere tra sfruttare ciò che già conosce e provare azioni nuove. ==Impegnarsi troppo presto su una soluzione rischia di bloccarlo in minimi locali o in un fallimento totale.== Gli algoritmi moderni sfruttano bene, mentre l'esplorazione resta il problema più aperto. Il principio vale ben oltre l'informatica: chi non prova alternative finisce spesso prigioniero della prima buona soluzione trovata.
