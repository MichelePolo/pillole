---
id: 93e3dc-v5-02-discretizzare-gli-stati-rende-tabellare-il
lang: it
kind: metodo
context: Lilian Weng, la discretizzazione delle osservazioni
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
anchor: we apply a wrapper to discretize the observation
anchor_check: exact
quiz:
  q: Perché si discretizzano le osservazioni continue prima di usare una tabella Q?
  a: Perché una tabella non può memorizzare un numero infinito di stati, quindi gli intervalli rendono finito lo spazio degli stati.
image_subjects:
  - en:Discretization
  - en:OpenAI Gym
  - en:Q-learning
image:
  key: d19943c5483ab243282b78c5.webp
  w: 800
  h: 559
  credit: Oleg Alexandrov
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Finite_element_solution.svg
  article: en:Discretization
  bg: "#ffffff"
  subject: Soluzione con il metodo agli elementi finiti
  subject_by: model
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-07T11:10:12.165Z
---

# Discretizzare gli stati rende tabellare il Q-learning

Molti ambienti hanno osservazioni continue, cioè infinite combinazioni possibili, che una tabella non può memorizzare. Un wrapper può dividere ogni dimensione in un numero fisso di intervalli e trasformare l'intera osservazione in un unico numero intero. Così il Q-learning tabellare diventa applicabile anche a problemi continui, al prezzo di perdere precisione. Il wrapper è un oggetto che avvolge l'ambiente e ne modifica osservazioni, azioni o passo, lasciando intatto l'ambiente originale.
