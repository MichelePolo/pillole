---
id: c7babf-v3-02-il-ragionamento-puo-emergere-dal-reinforcement
lang: it
kind: dato
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: c7babf95d158
  lang: en
  title: Reasoning models are just LLMs
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/146
anchor: just generating chain of thoughts, and improving it with a reward function, using reinforcement learning
anchor_check: exact
quiz:
  q: Che cosa permette a R1 Zero di sviluppare capacità di ragionamento senza fine tuning supervisionato?
  a: Generare catene di pensiero e migliorarle con una funzione di ricompensa tramite apprendimento per rinforzo.
image_subjects:
  - en:DeepSeek
  - en:Reinforcement learning
deep: Se il ragionamento emerge da un segnale di ricompensa, allora non va insegnato passo per passo con esempi annotati. Il modello genera le proprie catene di pensiero e viene migliorato dal risultato, con un apprendimento per rinforzo che parte da un modello già addestrato. La conseguenza è che la capacità può comparire senza una fase di messa a punto supervisionata, cioè senza mostrare al sistema come ragionare.
deep_from: idea
image:
  key: 8c10b588fc490d5fa9a878b0.webp
  w: 800
  h: 773
  credit: Megajuice
  license: CC0
  page: https://commons.wikimedia.org/wiki/File:Reinforcement_learning_diagram.svg
  article: en:Reinforcement learning
  bg: "#ffffff"
  subject: Schema dell'apprendimento per rinforzo
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-18T10:18:36.910Z
---

# Il ragionamento può emergere dal reinforcement learning

Secondo l'autore, DeepSeek R1 Zero ottiene capacità di ragionamento simili a quelle di R1 senza alcun fine tuning supervisionato. Basta generare catene di pensiero e migliorarle con una funzione di ricompensa tramite apprendimento per rinforzo. In questo modo il modello impara una forma più forte di ragionamento. ==Il ragionamento può nascere da un segnale di ricompensa applicato a un modello già addestrato.== Il punto è che la capacità non deve essere insegnata esplicitamente esempio per esempio.
