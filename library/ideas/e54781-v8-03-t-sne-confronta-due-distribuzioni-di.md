---
id: e54781-v8-03-t-sne-confronta-due-distribuzioni-di
lang: it
kind: concetto
context: t-SNE, visualizzare gli spazi di embedding
topics:
  - ai
  - matematica
subtopics:
  - altro
  - probabilita-statistica
source:
  id: e54781a12cf5
  lang: en
  title: "Predict Stock Prices Using RNN: Part 2"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-07-22-stock-rnn-part-2/
anchor: it minimizes the Kullback–Leibler divergence between the two distributions with respect to the locations of the points on the map
anchor_check: exact
quiz:
  q: Come funziona t-SNE per portare i punti di uno spazio ad alta dimensione su una mappa a poche dimensioni?
  a: Trasforma le distanze in probabilità di somiglianza nello spazio originale, definisce una distribuzione analoga sulla mappa e sposta i punti per minimizzare la divergenza di Kullback–Leibler tra le due.
deep: Nel tutorial di Weng la mappa t-SNE degli embedding dei titoli, colorata per settore industriale, mostra cinque gruppi. GOOG, GOOGL e FB cadono nello stesso gruppo, mentre AMZN e AAPL stanno in un altro. Nello spazio degli embedding la somiglianza tra due titoli si misura confrontando i loro vettori.
image_subjects:
  - en:T-distributed stochastic neighbor embedding
  - en:Dimensionality reduction
  - it:Riduzione della dimensionalità
image:
  key: 69599a087cbe5750b126af57.webp
  w: 800
  h: 543
  credit: Siobhán Grayson
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:T-SNE_visualisation_of_word_embeddings_generated_using_19th_century_literature.png
  article: en:T-distributed stochastic neighbor embedding
  subject: Visualizzazione t-SNE di word embedding
  bg: "#f2f2f8"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T00:35:20.774Z
---

# t-SNE confronta due distribuzioni di somiglianze

t-SNE (t-Distributed Stochastic Neighbor Embedding), proposto da Maaten e Hinton nel 2008, è una tecnica per visualizzare i gruppi in uno spazio di embedding. Prima converte le distanze euclidee (la distanza in linea retta) tra i punti nello spazio ad alta dimensione in probabilità condizionali, che rappresentano le somiglianze. Poi definisce una distribuzione di probabilità analoga per i punti nello spazio a poche dimensioni della mappa, e ne sposta le posizioni in modo da minimizzare la divergenza di Kullback–Leibler (una misura di quanto una distribuzione differisca da un'altra) tra le due. È una variante di Stochastic Neighbor Embedding con una funzione di costo modificata, più facile da ottimizzare.
