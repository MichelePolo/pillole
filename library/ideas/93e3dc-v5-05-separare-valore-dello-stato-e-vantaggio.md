---
id: 93e3dc-v5-05-separare-valore-dello-stato-e-vantaggio
lang: it
kind: concetto
context: Wang e colleghi, la dueling Q-network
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
anchor: the output layer branches out into two heads, one for predicting state value, V, and the other for advantage, A
anchor_check: exact
quiz:
  q: Nella dueling Q-network, come si ricostruisce il valore Q a partire dai due rami?
  a: Come somma del valore dello stato e del vantaggio dell'azione, con il vantaggio medio sottratto.
image_subjects:
  - en:Deep Q-network
  - en:Reinforcement learning
image_miss: "voce inesistente: en:Deep Q-network · en:Reinforcement learning: immagine già usata da 3 idee"
deep: "Molti stati sono buoni o cattivi quasi indipendentemente dall'azione scelta, e una rete che deve imparare ogni Q separatamente spreca dati per ripetere la stessa informazione. Separando il valore dello stato dal vantaggio delle azioni, l'apprendimento del primo si basa su tutte le esperienze disponibili. Sottrarre la media dei vantaggi rende unica la scomposizione: altrimenti V e A potrebbero spostarsi insieme senza che Q cambi."
deep_from: idea
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-07T11:10:12.168Z
---

# Separare valore dello stato e vantaggio delle azioni

La dueling Q-network divide l'uscita in due rami: uno stima il valore dello stato V, l'altro il vantaggio A di ciascuna azione rispetto alla media. Il valore Q si ricostruisce come somma dei due, dopo aver sottratto la media dei vantaggi, così che la scomposizione sia unica. Questo permette alla rete di capire quanto uno stato sia buono indipendentemente dalle singole azioni.
