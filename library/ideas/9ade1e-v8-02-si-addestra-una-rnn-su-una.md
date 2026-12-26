---
id: 9ade1e-v8-02-si-addestra-una-rnn-su-una
lang: it
kind: concetto
context: Lilian Weng, la RNN "srotolata" in TensorFlow
topics:
  - ai
  - tecnologia
subtopics:
  - modelli-linguistici
source:
  id: 9ade1e8359c4
  lang: en
  title: "Predict Stock Prices Using RNN: Part 1"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-07-08-stock-rnn-part-1/
anchor: it is common practice to create an “unrolled” version of the network, which contains a fixed number (num_steps) of LSTM inputs and outputs.
anchor_check: exact
quiz:
  q: Perché una RNN si addestra di solito in una versione "srotolata" con un numero fisso di passi?
  a: Perché l'uscita dipende da ingressi arbitrariamente lontani e la retropropagazione diventerebbe troppo difficile; con un numero fisso di passi si addestra un'approssimazione finita della rete.
deep: Con input_size=3 e num_steps=2, il primo esempio di addestramento usa i prezzi da p0 a p5, divisi in due finestre da tre, e l'etichetta è la terza finestra, da p6 a p8. L'esempio successivo scorre in avanti di una finestra, così gli esempi si sovrappongono, mentre le finestre di prezzi in sé non si sovrappongono mai.
image_subjects:
  - en:Recurrent neural network
  - en:Backpropagation through time
  - en:TensorFlow
image:
  key: 730f9242a2e58bb2d6b80323.webp
  w: 800
  h: 512
  credit: Google LLC
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:TensorFlow_logo.svg
  article: en:TensorFlow
  subject: Logo di TensorFlow
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T02:21:19.546Z
---

# Si addestra una RNN su una versione srotolata

L'uscita di una rete neurale ricorrente (RNN) dipende per costruzione da ingressi arbitrariamente lontani nel tempo, e questo rende difficile la retropropagazione, il calcolo che aggiorna i pesi della rete a partire dall'errore. Per renderlo trattabile si addestra una versione "srotolata" della rete, con un numero fisso di passi (num_steps) di ingressi e uscite. ==Il modello è così una approssimazione finita della RNN==, addestrata fornendo blocchi di num_steps ingressi alla volta ed eseguendo un passaggio all'indietro dopo ogni blocco. Nel tutorial di Lilian Weng, num_steps finestre consecutive di prezzi formano un esempio e la finestra successiva è l'etichetta da prevedere.
