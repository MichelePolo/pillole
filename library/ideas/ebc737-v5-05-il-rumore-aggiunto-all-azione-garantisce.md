---
id: ebc737-v5-05-il-rumore-aggiunto-all-azione-garantisce
lang: it
kind: concetto
context: Lillicrap et al., il DDPG
topics:
  - ai
subtopics:
  - agenti
source:
  id: ebc73787cbe5
  lang: en
  title: Policy Gradient Algorithms
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-04-08-policy-gradient/
anchor: In order to do better exploration, an exploration policy
anchor_check: exact
quiz:
  q: Nel DDPG, perché si aggiunge rumore alla politica deterministica?
  a: Per garantire esplorazione sufficiente, visto che una politica deterministica sceglie sempre la stessa azione.
warnings:
  - corpo di 51 parole (60-120)
image_subjects:
  - en:Deep deterministic policy gradient
  - en:Reinforcement learning
image_miss: "en:Deep deterministic policy gradient: immagine già usata da 3 idee · en:Reinforcement learning: immagine già usata da 3 idee"
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-07T11:41:55.077Z
---

# Il rumore aggiunto all'azione garantisce l'esplorazione

Una politica deterministica esplora poco, perché produce sempre la stessa azione in ogni stato. Il DDPG aggiunge rumore alla politica per esplorare, e aggiorna i parametri della rete target con piccoli passi, in modo che il bersaglio dell'apprendimento cambi lentamente. Il rumore rende la politica non deterministica proprio per poter imparare.
