---
id: b003e8-v3-06-ricordare-esperienze-passate-evita-l-oblio
lang: it
kind: concetto
topics:
  - ai
  - psicologia
subtopics:
  - agenti
  - apprendimento-memoria
source:
  id: b003e8b2488e
  lang: en
  title: Meta Reinforcement Learning
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2019-06-23-meta-rl/
anchor: Meanwhile, explicitly saving the task-dependent experience in an external memory avoids forgetting.
anchor_check: exact
quiz:
  q: In che modo la memoria episodica aiuta a evitare l'oblio?
  a: Conservando esplicitamente le esperienze passate e usandole come riferimento per le nuove decisioni, invece di affidarsi solo a piccoli aggiornamenti dei pesi.
image_subjects:
  - en:Catastrophic interference
  - en:Episodic memory
  - en:Reinforcement learning
image_miss: "voce senza immagine libera: en:Catastrophic interference · voce senza immagine libera: en:Episodic memory, e voce senza immagine libera: it:Memoria episodica · en:Reinforcement learning: immagine già usata da 3 idee"
deep: "Quando il sistema aggiorna con piccoli passi, le nuove esperienze tendono a cancellare quelle vecchie, mentre una memoria che conserva gli episodi li lascia disponibili come riferimento. La conseguenza pratica è che il limite non sta solo nella quantità di memoria, ma nel modo in cui gli stati vengono descritti: se la codifica è povera, il confronto con il passato non serve a molto. La scelta di come rappresentare una situazione pesa quanto la scelta di cosa ricordare."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-26T11:00:57.227Z
---

# Ricordare esperienze passate evita l'oblio

Un sistema che dipende dall'apprendimento incrementale con piccoli passi tende a dimenticare ciò che si è imparato prima. La memoria episodica risolve questo problema conservando esplicitamente le esperienze passate e usandole come riferimento per decidere. Secondo l'autrice, questo approccio evita l'oblio catastrofico e può accelerare l'apprendimento, ma la sua capacità è limitata dalla complessità dell'ambiente, perché la codifica degli stati diventa cruciale.
