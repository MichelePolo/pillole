---
id: 44a215-v8-03-alberi-radix-e-listpack-danno-un
lang: it
kind: dato
context: Redis Streams, alberi radix e listpack
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 44a215c5a2e7
  lang: en
  title: "Streams: a new general purpose data structure in Redis."
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/114
anchor: Mixing radix trees + listpacks, it is possible to easily build a log that is at the same time very space efficient, and indexed
anchor_check: exact
quiz:
  q: Come ottengono gli stream di Redis un log sia compatto sia indicizzato?
  a: Combinando un albero radix, che permette l'accesso per intervalli in tempo logaritmico, con blocchi listpack, che memorizzano molte voci in una sola allocazione.
deep: "Sanfilippo riporta che con messaggi semplici 100 MB di memoria contengono alcuni milioni di voci, e che Redis legge 5 milioni di voci da un file RDB (lo snapshot su disco) in 0,3 secondi. Ogni blocco contiene di solito 50-150 messaggi, e il primo fa da riferimento: le voci successive con gli stessi campi sono compresse con un solo flag (un indicatore)."
image_subjects:
  - en:Radix tree
  - en:Redis
image:
  key: 2bdc443432e7a121c1660525.webp
  w: 800
  h: 640
  credit: Cmglee
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Radix_tree.svg
  article: en:Radix tree
  subject: Esempio di albero radix
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-19T02:21:11.353Z
---

# Alberi radix e listpack danno un log compatto e indicizzato

Negli stream di Redis, la combinazione di due strutture produce un log molto compatto che resta indicizzato. Un albero radix (struttura ad albero in cui le chiavi condividono i prefissi) permette di accedere a intervalli in tempo logaritmico, cioè con pochi passi anche quando i dati sono moltissimi. Un listpack, successore di ziplist (la precedente rappresentazione compatta delle liste), rappresenta una lista di stringhe in una sola allocazione di memoria e può essere letto anche da destra a sinistra. I blocchi listpack sono i nodi dell'albero. Il risultato consente di raggiungere direttamente qualsiasi voce per ID o per tempo ==con poca memoria==. Poiché in memoria e su disco la rappresentazione è la stessa, salvare su disco e rileggere i dati è quasi immediato.
