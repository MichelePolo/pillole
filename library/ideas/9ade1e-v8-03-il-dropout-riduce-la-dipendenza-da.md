---
id: 9ade1e-v8-03-il-dropout-riduce-la-dipendenza-da
lang: it
kind: concetto
context: Lilian Weng, il dropout nelle celle LSTM
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 9ade1e8359c4
  lang: en
  title: "Predict Stock Prices Using RNN: Part 1"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-07-08-stock-rnn-part-1/
anchor: The goal of dropout is to remove the potential strong dependency on one dimension so as to prevent overfitting.
anchor_check: exact
quiz:
  q: Nelle celle LSTM del modello di Lilian Weng, a che cosa serve applicare il dropout alle uscite?
  a: A eliminare la possibile forte dipendenza da una singola dimensione, per prevenire l'overfitting.
deep: "Il dropout è un iperparametro come gli altri: nel codice si applica solo se keep_prob è minore di 1,0, altrimenti la cella viene usata senza maschera. La stessa configurazione prevede un tasso di apprendimento che parte da 0,001, resta costante per le prime epoche e poi decade di un fattore 0,99 a ogni epoca successiva."
image_subjects:
  - en:Long short-term memory
  - en:Dropout (neural networks)
  - en:Overfitting
image:
  key: 39a37d50ecec6e08ed9c30ad.webp
  w: 800
  h: 434
  credit: Tokenzero
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Long_short-term_memory_(LSTM)_cell.svg
  article: en:Long short-term memory
  subject: Cella di una rete LSTM
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T02:21:19.555Z
---

# Il dropout riduce la dipendenza da una sola dimensione

Nel modello costruito da Lilian Weng ogni strato è formato da celle LSTM (long short-term memory), unità progettate per aiutare la rete ricorrente a ricordare il contesto di lungo periodo. All'uscita di ciascuna cella si applica una maschera di dropout con probabilità di conservazione keep_prob: ogni uscita viene mantenuta solo con quella probabilità, altrimenti è scartata. ==Lo scopo è eliminare la possibile forte dipendenza da una singola dimensione==, e così prevenire l'overfitting, cioè l'adattamento eccessivo ai dati di addestramento a scapito della capacità di generalizzare. Nella configurazione dell'esperimento keep_prob vale 0,8.
