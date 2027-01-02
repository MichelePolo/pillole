---
id: 44a215-v8-05-con-xread-piu-client-leggono-gli
lang: it
kind: concetto
context: Redis Streams, XREAD contro le liste bloccanti
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 44a215c5a2e7
  lang: en
  title: "Streams: a new general purpose data structure in Redis."
  site: antirez.com
  url: http://antirez.com/news/114
anchor: Similarly to what happens with blocking list operations, but here data is not consumed from the stream, and multiple clients can access the same data at the same time.
anchor_check: exact
quiz:
  q: In che cosa XREAD sugli stream di Redis differisce dalle operazioni bloccanti sulle liste?
  a: I dati non vengono consumati dalla lettura, quindi più client possono accedere agli stessi elementi contemporaneamente.
deep: "XRANGE, invece, serve a leggere intervalli per ID o tempo oppure singole voci, e permette di iterare l'intero stream a blocchi: l'ID successivo si ottiene incrementando la sequenza. Sanfilippo dice di aver voluto evitare con gli stream l'errore della famiglia di comandi SCAN, che iterano strutture non progettate per esserlo."
image_subjects:
  - en:Redis
  - en:Blocking (computing)
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · voce senza immagine libera: en:Blocking (computing)"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-19T02:21:11.353Z
---

# Con XREAD più client leggono gli stessi dati senza consumarli

Il comando XREAD di Redis legge da più stream indicando l'ID dell'ultima voce già ricevuta e può bloccarsi finché non arrivano dati nuovi. Somiglia alle operazioni bloccanti sulle liste, ma i dati non vengono consumati: ==più client possono leggere gli stessi elementi== nello stesso momento. L'ID speciale «$» significa: considera già letto tutto ciò che c'è ora e dammi solo i nuovi arrivi. Quando un client si ricollega dopo molto tempo, possono essersi accumulati molti messaggi, quindi conviene usare sempre l'opzione COUNT per limitarne il numero.
