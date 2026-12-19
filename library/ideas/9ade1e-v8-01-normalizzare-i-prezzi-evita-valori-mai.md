---
id: 9ade1e-v8-01-normalizzare-i-prezzi-evita-valori-mai
lang: it
kind: metodo
context: Lilian Weng, previsione dell'indice S&P 500 con RNN
topics:
  - ai
  - matematica
subtopics:
  - modelli-linguistici
  - probabilita-statistica
source:
  id: 9ade1e8359c4
  lang: en
  title: "Predict Stock Prices Using RNN: Part 1"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-07-08-stock-rnn-part-1/
anchor: To solve the out-of-scale issue, I normalize the prices in each sliding window. The task becomes predicting the relative change rates instead of the absolute values.
anchor_check: exact
quiz:
  q: Nel tutorial di Lilian Weng sulla previsione dell'S&P 500 con una RNN, perché si normalizzano i prezzi in ogni finestra?
  a: Perché l'indice cresce nel tempo e i valori del test set uscirebbero dalla scala dell'addestramento; normalizzando si prevedono variazioni relative, che restano nella stessa scala.
deep: "Nella prima versione del tutorial c'era un errore: i prezzi erano divisi per l'ultimo prezzo della stessa finestra invece che per quello della finestra precedente, e i grafici sono stati corretti dopo la segnalazione di un lettore. Anche con la normalizzazione corretta, l'autrice osserva che l'andamento dei prezzi appare molto rumoroso e la previsione resta un compito difficile."
image_subjects:
  - en:S&P 500
  - en:Recurrent neural network
  - en:Stock market
image:
  key: 73705132fb4425d9d4599a6e.webp
  w: 800
  h: 467
  credit: LorenzMan
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:S%26P_500_storico_1928-2026_(log).svg
  article: it:S&P 500
  subject: Andamento storico dell'indice S&P 500
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T02:21:19.532Z
---

# Normalizzare i prezzi evita valori mai visti

Un indice di borsa come l'S&P 500 cresce nel tempo, quindi la maggior parte dei valori del test set, cioè dei dati tenuti da parte per valutare il modello, cade fuori dalla scala di quelli usati per l'addestramento. La rete neurale ricorrente (RNN, un modello che elabora dati in sequenza) deve allora prevedere numeri mai visti, e secondo Lilian Weng fa un pessimo lavoro. La soluzione è normalizzare ogni finestra scorrevole di prezzi dividendo tutti i suoi valori per l'ultimo prezzo della finestra precedente. ==Il compito diventa prevedere variazioni relative, non valori assoluti==, che restano nella stessa scala per tutta la serie.
