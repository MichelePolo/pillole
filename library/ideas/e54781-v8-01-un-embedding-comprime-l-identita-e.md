---
id: e54781-v8-01-un-embedding-comprime-l-identita-e
lang: it
kind: concetto
context: Lilian Weng, embedding dei titoli azionari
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
anchor: Similar stocks could be associated with similar embeddings and help the prediction of each others
anchor_check: exact
quiz:
  q: Nel modello di Lilian Weng per prevedere i prezzi azionari, perché per indicare il titolo si preferisce un embedding alla codifica one-hot?
  a: Perché è una rappresentazione molto più compatta e, essendo appresa, può dare embedding simili a titoli simili, che si aiutano nella previsione.
deep: Nell'esperimento ogni titolo è mappato su un vettore di 3 numeri. La matrice che li contiene è inizializzata a caso nell'intervallo [-1, 1] e aggiunge al modello un numero di variabili pari alla lunghezza del vettore per il numero di titoli. Dopo l'addestramento sui titoli dell'S&P 500 (indice di 500 grandi società quotate negli USA) con maggiore valore di mercato, GOOG risulta il più simile a GOOGL.
image_subjects:
  - en:Word embedding
  - en:Recurrent neural network
  - en:One-hot
image_miss: "en:Word embedding: immagine già usata da 3 idee · en:Recurrent neural network: immagine già usata da 3 idee · voce senza immagine libera: en:One-hot, e voce senza immagine libera: it:One-hot"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T00:35:20.763Z
---

# Un embedding comprime l'identità e coglie le somiglianze

Nel suo tutorial sulla previsione dei prezzi azionari con una rete neurale ricorrente, Lilian Weng deve dire al modello di quale titolo sta leggendo i prezzi. Invece della codifica one-hot (un vettore con tanti elementi quanti sono i titoli, quasi tutti a zero) usa un embedding, cioè un vettore breve di numeri, di lunghezza k molto minore del numero N di titoli. La rappresentazione risulta molto più compatta. Inoltre i valori dell'embedding sono variabili apprese durante l'addestramento, perciò titoli simili possono ottenere embedding simili e aiutarsi a vicenda nella previsione. ==L'embedding comprime l'identità del titolo e può codificarne le somiglianze.==
