---
id: 7b9f4f-v3-06-il-disaccordo-tra-modelli-segnala-l
lang: it
kind: concetto
topics:
  - ai
  - matematica
subtopics:
  - agenti
  - probabilita-statistica
source:
  id: 7b9f4f54765d
  lang: en
  title: Exploration Strategies in Deep Reinforcement Learning
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2020-06-07-exploration-drl/
anchor: we could use the disagreement among models to set the exploration bonus
anchor_check: exact
quiz:
  q: Perché il disaccordo tra più modelli predittivi può guidare l'esplorazione?
  a: Perché indica bassa confidenza nelle previsioni, quindi richiede più esplorazione.
image_subjects:
  - en:Ensemble learning
  - en:Uncertainty quantification
  - en:Variance
deep: "Un insieme di previsioni che non concordano mostra dove il sistema non sa abbastanza, e questo è un'informazione utile in sé. Chi deve scegliere dove concentrare le prove può usare quella dispersione come criterio, invece di affidarsi alla media, che nasconde proprio le zone più incerte. Il vantaggio è che non serve sapere in anticipo quale modello abbia ragione: basta osservare dove si separano le stime e spostare lì l'attenzione."
deep_from: idea
image:
  key: a07a39bbddd447fb369d9654.webp
  w: 800
  h: 592
  credit: JRBrown
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Comparison_standard_deviations.svg
  article: en:Variance
  subject: Confronto tra deviazioni standard
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-21T09:56:47.931Z
---

# Il disaccordo tra modelli segnala l'incertezza

Quando più modelli predittivi indipendenti danno risposte diverse, il disaccordo tra loro è un segnale di bassa confidenza e suggerisce di esplorare di più. Usare la varianza di un insieme di modelli come bonus è un'idea semplice e robusta. ==L'incertezza collettiva diventa così una guida diretta all'esplorazione.== Questo approccio riflette l'idea più generale che il disaccordo tra fonti indipendenti sia un buon motivo per indagare.
