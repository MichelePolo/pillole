---
id: 53e469-v8-03-redis-rinuncia-ai-crdt-per-restare
lang: it
kind: dato
context: Redis e i CRDT, una scelta di consistenza
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: 53e469ccbdd5
  lang: en
  title: Redis is not "open core"
  site: antirez.com
  url: http://antirez.com/news/121
anchor: I think that, for instance, CRDTs while super cool in certain use cases, where not the right thing for Redis
anchor_check: exact
quiz:
  q: Perché secondo Sanfilippo i CRDT non rientrano in Redis?
  a: Perché per mantenere memoria, prestazioni e semplicità di Redis accetta una consistenza più debole, e i CRDT non sono la scelta giusta per questo.
deep: Sanfilippo riconosce che una funzione simile può essere molto utile per certe operazioni. Per lui il punto è che Redis non nasce per risolvere ogni problema, e che esplorare altre scelte sul fronte della consistenza è un lavoro che Redis Labs porta avanti fuori dal progetto, che non ne esce impoverito.
image_subjects:
  - it:Redis
  - it:Conflict-free replicated data type
  - it:Banca dati
image:
  key: 60156ce665bfd779e79d834e.webp
  w: 800
  h: 854
  credit: Aybige
  license: CC BY 4.0
  page: https://commons.wikimedia.org/wiki/File:Noun_project_database_1276526_cc.svg
  article: it:Base di dati
  subject: Icona di base di dati
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-13T02:20:19.377Z
---

# Redis rinuncia ai CRDT per restare semplice e veloce

Sanfilippo ritiene che i CRDT, tipi di dati replicati che permettono a più copie di essere modificate in modo indipendente e poi riconciliate, siano molto utili in certi casi ma non adatti a Redis. Per mantenere lo stesso consumo di memoria, le stesse prestazioni e la stessa semplicità, accetta un modello di consistenza più debole. Redis Labs ha invece realizzato una funzione basata sui CRDT insieme a un ricercatore esperto del settore, come prodotto proprietario senza codice sorgente disponibile. ==Un compromesso di consistenza scartato dal progetto libero può diventare un prodotto separato.==
