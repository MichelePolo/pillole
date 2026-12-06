---
id: 95e296-v4-04-il-modello-autoregressivo-lega-ogni-dato
lang: it
kind: concetto
topics:
  - ai
  - matematica
subtopics:
  - modelli-linguistici
  - probabilita-statistica
source:
  id: 95e296d541c5
  lang: en
  title: Flow-based Deep Generative Models
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-10-13-flow-models/
anchor: each output only depends on the data observed in the past, but not on the future ones
anchor_check: exact
quiz:
  q: Che cosa significa che un modello è autoregressivo?
  a: Ogni elemento della sequenza dipende solo dagli elementi precedenti, e la probabilità dell'intera sequenza è il prodotto delle probabilità condizionate.
prompt_version: v4
model: claude-haiku-5-5
created: 2026-12-03T00:37:50.157Z
---

# Il modello autoregressivo lega ogni dato ai precedenti

Un modello autoregressivo scompone la probabilità di una sequenza nel prodotto delle probabilità condizionate di ciascun elemento dato quelli che lo precedono. In questo modo la probabilità dell'intera sequenza diventa il prodotto di termini più semplici. ==Ogni elemento dipende solo dal passato, mai dal futuro.== Questo vincolo rende il modello adatto a dati sequenziali come audio, immagini pixel per pixel o testi.
