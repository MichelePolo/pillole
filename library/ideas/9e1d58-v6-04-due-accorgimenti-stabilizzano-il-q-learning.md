---
id: 9e1d58-v6-04-due-accorgimenti-stabilizzano-il-q-learning
lang: it
kind: metodo
context: Mnih e colleghi, sul Deep Q-Network
topics:
  - ai
  - tecnologia
subtopics:
  - agenti
  - architettura-software
source:
  id: 9e1d58627b38
  lang: en
  title: A (Long) Peek into Reinforcement Learning
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-02-19-rl-overview/
anchor: Experience replay improves data efficiency, removes correlations in the observation sequences, and smooths over changes in the data distribution.
anchor_check: exact
quiz:
  q: Quali due meccanismi rendono più stabile l'addestramento del Deep Q-Network e perché?
  a: Il replay memory, che rompe le correlazioni tra esperienze consecutive, e un obiettivo congelato aggiornato periodicamente, che riduce le oscillazioni.
deep: "Il replay memory migliora anche l'efficienza dei dati, perché uno stesso campione può essere riutilizzato più volte. Il testo riconosce però un limite pratico: la stabilità non è garantita in ogni caso, e il metodo resta un compromesso. Anche il ritaglio dell'errore nell'intervallo tra meno uno e uno, usato per contenere i gradienti, viene presentato dall'autrice come una scelta utile in pratica ma meno elegante dal punto di vista matematico."
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-08T13:22:50.947Z
---

# Due accorgimenti stabilizzano il Q-learning con le reti

Quando il valore delle azioni è approssimato da una rete neurale, il Q-learning può diventare instabile. Il Deep Q-Network introduce due accorgimenti: un replay memory, da cui si estraggono campioni casuali di esperienze passate, e un obiettivo di addestramento congelato, aggiornato solo a intervalli regolari. Il primo rompe le correlazioni tra esperienze consecutive, il secondo evita oscillazioni continue. ==Il replay e il bersaglio fisso rendono l'addestramento più stabile.==
