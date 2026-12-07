---
id: 4810e1-v3-02-dividere-i-vettori-su-piu-chiavi
lang: it
kind: metodo
topics:
  - tecnologia
subtopics:
  - infrastrutture
source:
  id: 4810e1d5f1e4
  lang: en
  title: Vector Sets are part of Redis
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/149
anchor: if you split your vectors into N different keys (hashing the item you are inserting or alike to select which key to pick)
anchor_check: exact
quiz:
  q: Come si possono unire i risultati di ricerche fatte su chiavi diverse?
  a: Si raccolgono i risultati di tutte le chiavi o istanze e li si ordina per punteggio di similarità.
image_subjects:
  - en:Redis
  - en:Vector database
  - en:Hash function
deep: Distribuire i vettori con una funzione di hash fa sì che ogni chiave veda solo il proprio sottoinsieme, e le scritture non si accumulano più su un unico punto. La conseguenza pratica è che aggiungere chiavi aumenta la capacità di inserimento, purché le interrogazioni vengano ricomposte correttamente. Unire risultati provenienti da fonti diverse richiede che il punteggio, da 1 per vettori identici a 0 per vettori opposti, sia confrontabile tra le fonti.
deep_from: idea
image:
  key: 82dbcbbaf5058a120976e46a.webp
  w: 800
  h: 613
  credit: Jorge Stolfi
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Hash_table_4_1_1_0_0_1_0_LL.svg
  article: en:Hash function
  bg: "#ffffff"
  subject: Schema di una funzione di hash
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-14T09:05:17.318Z
---

# Dividere i vettori su più chiavi scala le scritture

Se i vettori vengono distribuiti su N chiavi diverse, scegliendo la chiave con una funzione di hash sull'elemento inserito, ogni sottoinsieme riceve le proprie scritture. Così gli inserimenti possono avvenire in parallelo e le scritture crescono in modo quasi lineare. Anche le interrogazioni su chiavi diverse, o su istanze diverse, si possono unire: basta ordinare i risultati per punteggio, dove 1 indica vettori identici e 0 vettori opposti. ==La scalabilità nasce dalla composizione di insiemi indipendenti.==
