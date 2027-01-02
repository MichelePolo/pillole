---
id: e54781-v8-02-l-embedding-va-unito-ai-prezzi
lang: it
kind: concetto
context: Lilian Weng, dove inserire l'embedding nella LSTM
topics:
  - ai
subtopics:
  - altro
source:
  id: e54781a12cf5
  lang: en
  title: "Predict Stock Prices Using RNN: Part 2"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-07-22-stock-rnn-part-2/
anchor: However, in this way, the LSTM cell cannot tell apart prices of one stock from another and its power would be largely restrained.
anchor_check: exact
quiz:
  q: Nel modello LSTM di Lilian Weng per i prezzi azionari, perché l'embedding del titolo non viene unito soltanto all'ultimo stato della cella?
  a: Perché la cella non saprebbe distinguere i prezzi di un titolo da quelli di un altro e la sua capacità sarebbe molto limitata.
deep: "In pratica l'etichetta intera del titolo viene ripetuta per ogni passo temporale della rete srotolata (la rete copiata per ogni passo temporale), trasformata in vettore con una tabella di consultazione (la matrice di embedding) e incollata ai prezzi lungo l'ultima dimensione. Il numero di esempi per lotto e di passi resta invariato: cresce soltanto la lunghezza del vettore d'ingresso, somma del numero di prezzi e della dimensione dell'embedding."
image_subjects:
  - en:Long short-term memory
  - en:Recurrent neural network
  - it:Rete neurale ricorrente
image:
  key: 39a37d50ecec6e08ed9c30ad.webp
  w: 800
  h: 434
  credit: Tokenzero
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Long_short-term_memory_(LSTM)_cell.svg
  article: en:Long short-term memory
  subject: Schema di una cella LSTM
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T00:35:20.770Z
---

# L'embedding va unito ai prezzi, non all'uscita

Nel modello di Lilian Weng il vettore di embedding del titolo viene concatenato ai prezzi in ingresso a ogni passo, prima della cella LSTM (long short-term memory, un tipo di cella di rete ricorrente con memoria interna). L'alternativa sarebbe unirlo solo all'ultimo stato della cella, nello strato di uscita, dove si apprendono nuovi pesi e un bias. In quel caso però la cella non potrebbe distinguere i prezzi di un titolo da quelli di un altro, e la sua capacità resterebbe molto limitata. ==L'informazione su quale titolo si sta leggendo deve arrivare alla cella già in ingresso.==
