---
id: 27ed09-v8-04-otto-bit-contano-circa-un-milione
lang: it
kind: dato
context: Redis unstable, il contatore LFU a 8 bit
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: 27ed09c103d1
  lang: en
  title: Random notes on improving the Redis LRU algorithm
  site: antirez.com
  url: http://antirez.com/news/109
anchor: Basically the greater is the value of the counter, the less probable
anchor_check: exact
quiz:
  q: Perché il contatore LFU di Redis, che usa solo 8 bit, è logaritmico?
  a: Perché un contatore normale a 8 bit si saturerebbe troppo presto; con un incremento probabilistico sempre più raro arriva a 255 solo dopo circa un milione di accessi.
deep: Il valore base è il contatore meno il suo valore iniziale, e non scende sotto zero. A ogni accesso si estrae un numero casuale r tra 0 e 1 e il contatore sale solo se r è minore di p. Il fattore è configurabile in redis.conf. I test iniziali, con accessi a legge di potenza, davano LFU meglio di LRU a parità di memoria, ma i carichi reali possono differire.
image_subjects:
  - it:Redis
  - en:Redis
image_miss: "voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-24T02:20:42.787Z
---

# Otto bit contano circa un milione di accessi

Per realizzare l'algoritmo LFU (Least Frequently Used, che elimina le chiavi con meno accessi) Redis ha a disposizione solo i 24 bit dell'oggetto: 16 per l'ora dell'ultimo decremento, in minuti, e 8 per il contatore. Un contatore a 8 bit si satura a 255 troppo in fretta, quindi è logaritmico (aumenta con probabilità sempre più bassa al crescere del valore): a ogni accesso aumenta solo con probabilità p = 1/(valore base × fattore + 1), sempre più piccola al crescere del contatore. Con le impostazioni predefinite, dopo 100 accessi vale 10, dopo 1000 vale 18, dopo 100.000 vale 142 e dopo un milione raggiunge il limite di 255.
