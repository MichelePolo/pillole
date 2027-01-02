---
id: 9ade1e-v8-04-il-grafo-definisce-il-calcolo-prima
lang: it
kind: concetto
context: TensorFlow 1.x, il grafo computazionale
topics:
  - ai
  - tecnologia
subtopics:
  - modelli-linguistici
  - architettura-software
source:
  id: 9ade1e8359c4
  lang: en
  title: "Predict Stock Prices Using RNN: Part 1"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-07-08-stock-rnn-part-1/
anchor: A tf.Graph is not attached to any real data. It defines the flow of how to process the data and how to run the computation.
anchor_check: exact
quiz:
  q: In TensorFlow, nella versione descritta da Lilian Weng, quando avviene davvero il calcolo di un tf.Graph?
  a: Solo quando il grafo viene alimentato con i dati dentro una sessione; prima descrive soltanto il flusso dei dati e del calcolo.
deep: "Nell'esempio i segnaposto sono tre: gli ingressi, un tensore di forma (numero di esempi, num_steps, input_size), le etichette e il tasso di apprendimento. Durante l'addestramento ogni mini-batch viene passato alla sessione insieme al tasso di apprendimento corrente. Weng avverte anche che le API di TensorFlow cambiavano in fretta, e i vecchi tutorial smettevano di funzionare."
image_subjects:
  - it:TensorFlow
  - en:TensorFlow
  - en:Computational graph
image_miss: "it:TensorFlow: immagine già usata da un'idea della stessa fonte · en:TensorFlow: immagine già usata da un'idea della stessa fonte · voce inesistente: en:Computational graph"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T02:21:19.557Z
---

# Il grafo definisce il calcolo prima dei dati

In TensorFlow (una libreria open source per il machine learning), nella versione descritta da Lilian Weng, un tf.Graph non è legato a dati reali: descrive come i dati vengono elaborati e come si esegue il calcolo. I dati entrano come segnaposto (tf.placeholder), perché al momento della costruzione del grafo non si sa quali saranno, e nemmeno quanti esempi arriveranno, indicati con None. ==Il calcolo avviene davvero solo quando il grafo viene alimentato con i dati dentro una sessione (tf.Session).== Questa separazione tra definizione ed esecuzione permette di costruire il modello una volta e poi addestrarlo con mini-batch diversi.
