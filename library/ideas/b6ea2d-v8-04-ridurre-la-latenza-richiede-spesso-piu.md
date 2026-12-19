---
id: b6ea2d-v8-04-ridurre-la-latenza-richiede-spesso-piu
lang: it
kind: concetto
context: Dan Luu, complessità e latenza
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: b6ea2dc5180b
  lang: en
  title: "Computer latency: 1977-2017"
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/input-lag/
anchor: the solution to poor performance caused by “excess” complexity is often to add more complexity.
anchor_check: exact
quiz:
  q: Perché, secondo Dan Luu, è difficile ridurre la latenza dei computer semplicemente eliminando la complessità?
  a: Perché molta complessità porta benefici (personalizzazione, multitasking, costi bassi) e le soluzioni per tornare veloci hanno richiesto ancora più complessità.
deep: L'iPad Pro è veloce perché si è lavorato sulla frequenza di aggiornamento in ingresso e in uscita e si sono eliminati i buffer superflui, le memorie intermedie in cui i dati attendono. Lo stesso vale per la cache (una copia rapida dei dati), che abbassa la latenza ma rende il sistema più complicato. Le implementazioni RoCE (accesso remoto ai dati) portano la latenza da millisecondi a microsecondi, ma le prime su grande scala richiesero decine di anni-persona (anni di lavoro di una persona).
image_subjects:
  - en:Operating system
  - en:Apple II
image:
  key: 2a707747e8602b9de9fab83f.webp
  w: 800
  h: 1184
  credit: Golftheman
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Operating_system_placement.svg
  article: en:Operating system
  subject: Grafico della posizione del sistema operativo
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-19T02:21:11.360Z
---

# Ridurre la latenza richiede spesso più complessità

Secondo Dan Luu la causa della latenza gonfiata è la complessità, ma eliminarla è più difficile che denunciarla, perché molta di essa dà benefici. Un processore generico per leggere la tastiera costa di più di una logica dedicata e può essere più lento, ma permette di personalizzarla e sposta la programmazione dall'hardware al software. I sistemi operativi moderni gestiscono molti programmi insieme, a prezzo di passaggi che costano tempo. E ==le macchine tornate veloci come quelle di quarant'anni fa ci sono riuscite aggiungendo complessità==, non riducendola.
