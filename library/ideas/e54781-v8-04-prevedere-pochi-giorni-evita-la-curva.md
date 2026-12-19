---
id: e54781-v8-04-prevedere-pochi-giorni-evita-la-curva
lang: it
kind: dato
context: Lilian Weng, previsione dei prezzi a cinque giorni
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
anchor: With a small input_size, the model does not need to worry about the long-term growth curve.
anchor_check: exact
quiz:
  q: Nel modello di Lilian Weng per i prezzi azionari, perché la previsione a 5 giorni è relativamente facile?
  a: Perché con un orizzonte così breve il modello non deve occuparsi della curva di crescita di lungo periodo; allungandolo, il compito diventerebbe molto più difficile.
deep: I prezzi sono normalizzati su finestre scorrevoli consecutive, e nei grafici i valori vengono moltiplicati per 5 per confrontare meglio le tendenze. Weng segnala che durante l'addestramento le previsioni si riducono e si appiattiscono con l'errore quadratico medio come perdita (la misura dell'errore che l'addestramento cerca di ridurre). Ipotizza, senza verificarlo, che una perdita capace di penalizzare di più gli errori di direzione possa aiutare.
image_subjects:
  - en:Recurrent neural network
  - en:Time series
  - it:Serie storica
image_miss: "en:Recurrent neural network: immagine già usata da 3 idee · licenza con attribuzione ma senza autore: Random-data-plus-trend-r2.png · voce senza immagine libera: it:Serie storica, e licenza con attribuzione ma senza autore: Random-data-plus-trend-r2.png"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T00:35:20.776Z
---

# Prevedere pochi giorni evita la curva di lungo periodo

Nell'esperimento di Lilian Weng la rete ricorrente usa tutta la storia dei prezzi per prevedere soltanto i 5 giorni successivi, un numero fissato dal parametro input_size. Con un orizzonte così breve il modello non deve occuparsi della curva di crescita di lungo periodo. Sui dati di test di titoli come KO, AAPL, GOOG e NFLX le tendenze generali delle previsioni coincidono con quelle reali, ma si tratta di un confronto visivo, non di una misura. ==Aumentando input_size il compito diventerebbe molto più difficile.==
