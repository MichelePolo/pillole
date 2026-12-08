---
id: 76583c-v3-02-la-coerenza-tra-versioni-della-stessa
lang: it
kind: metodo
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 76583c4985bd
  lang: en
  title: "Learning with not Enough Data Part 1: Semi-Supervised Learning"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2021-12-05-semi-supervised/
anchor: Consistency Regularization, also known as Consistency Training, assumes that randomness within the neural network
anchor_check: exact
quiz:
  q: Su quale principio si basa la regolarizzazione di coerenza?
  a: Sul fatto che la casualità del modello o le trasformazioni dei dati non dovrebbero cambiare la previsione per lo stesso input.
image_subjects:
  - en:Data augmentation
  - en:Dropout (neural networks)
  - en:Semi-supervised learning
deep: Il principio è che una piccola alterazione dell'input non dovrebbe cambiare la risposta del modello, e questa richiesta non ha bisogno di conoscere la risposta giusta. Da qui deriva la possibilità di imparare anche da dati senza etichetta, perché la coerenza tra versioni diverse della stessa osservazione diventa il segnale di addestramento. Lo stesso impulso, secondo la tesi riportata, sostiene anche una parte dell'apprendimento auto-supervisionato, e collega due famiglie di metodi che sembrano separate.
deep_from: idea
image:
  key: df7e4923a2348958795a530f.webp
  w: 800
  h: 328
  credit: Daniel Voigt Godoy
  license: CC BY 4.0
  page: https://commons.wikimedia.org/wiki/File:Dropout_mechanism.png
  article: en:Dropout (neural networks)
  bg: "#ffffff"
  subject: Schema del dropout in una rete neurale
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-11T10:12:51.185Z
---

# La coerenza tra versioni della stessa osservazione

Molti metodi semi-supervisionati si basano sull'idea che il modello debba dare la stessa previsione a un dato e a una sua versione leggermente perturbata, per esempio con dropout o augmentation. Questo principio, chiamato regolarizzazione di coerenza, non richiede etichette, quindi può usare anche dati non etichettati. Secondo l'autrice, la stessa motivazione sta dietro anche a molti metodi di apprendimento auto-supervisionato.
