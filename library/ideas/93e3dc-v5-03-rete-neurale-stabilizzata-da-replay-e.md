---
id: 93e3dc-v5-03-rete-neurale-stabilizzata-da-replay-e
lang: it
kind: concetto
context: Mnih e colleghi, la Deep Q-Network
topics:
  - ai
subtopics:
  - agenti
source:
  id: 93e3dc44b067
  lang: en
  title: Implementing Deep Reinforcement Learning Models with Tensorflow + OpenAI Gym
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-05-05-drl-implementation/
anchor: Two key ingredients are experience replay and a separately updated target network.
anchor_check: exact
quiz:
  q: Nella Deep Q-Network, quali due elementi rendono più stabile l'addestramento della rete Q?
  a: Il replay di esperienze e una rete target aggiornata separatamente.
image_subjects:
  - en:Deep Q-network
  - en:Volodymyr Mnih
  - en:Reinforcement learning
image_miss: "voce inesistente: en:Deep Q-network · voce inesistente: en:Volodymyr Mnih · en:Reinforcement learning: immagine già usata da 3 idee"
deep: "Se la rete che produce il valore obiettivo cambiasse a ogni aggiornamento, ogni correzione della rete principale sposterebbe anche il bersaglio, e l'errore si propagherebbe ai passi successivi. Tenere fissa la rete target per un certo numero di passi rende ogni fase vicina a una regressione ordinaria. Il replay agisce su un'altra fonte di instabilità: transizioni consecutive sono correlate, e mescolarle attenua questa dipendenza."
deep_from: idea
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-07T11:10:12.167Z
---

# Rete neurale stabilizzata da replay e rete target

Quando il valore Q è approssimato da una rete neurale, l'apprendimento diventa instabile. La Deep Q-Network risolve il problema con due ingredienti: il replay di esperienze, che mescola transizioni passate, e una rete target aggiornata separatamente, che fornisce il valore obiettivo. Così la rete principale non insegue un bersaglio che si muove a ogni passo. Il risultato è un addestramento più stabile e più efficiente nell'uso dei dati.
