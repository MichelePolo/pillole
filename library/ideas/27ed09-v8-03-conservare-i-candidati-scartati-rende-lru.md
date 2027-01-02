---
id: 27ed09-v8-03-conservare-i-candidati-scartati-rende-lru
lang: it
kind: concetto
context: Redis 3.0, il pool di candidati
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
anchor: This small change improved the performances of the algorithm
anchor_check: exact
quiz:
  q: Nel Redis 3.0, a che cosa serve il pool di 16 chiavi usato per l'eliminazione in stile LRU?
  a: A conservare tra un ciclo e l'altro le migliori candidate trovate col campionamento, ordinate per tempo di inattività, invece di scartarle.
deep: Il miglioramento è stato misurato con un programma che inserisce un certo numero di chiavi, le legge in sequenza così che abbiano tempi di inattività decrescenti e ne aggiunge un altro 50 per cento. In un LRU perfetto nessuna chiave nuova viene eliminata, e se ne va solo la metà iniziale più vecchia. Un secondo test, redis-cli con l'opzione --lru-test, simula accessi concentrati su poche chiavi.
image_subjects:
  - it:Redis
  - en:Redis
image_miss: "voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-24T02:20:42.787Z
---

# Conservare i candidati scartati rende LRU più preciso

Nell'algoritmo originale di Redis, a ogni eliminazione si campionano (si estraggono a caso per il confronto) alcune chiavi, si elimina la migliore e le altre candidate buone vengono dimenticate: al ciclo successivo si riparte da zero. Redis 3.0 le conserva in un insieme di candidati (pool) di 16 chiavi, ordinato per tempo di inattività. Una chiave campionata vi entra solo se è inattiva da più tempo di una già presente, oppure se c'è posto libero. ==L'informazione già raccolta non viene più buttata via.== La modifica non era complessa e migliorò molto la precisione nei test.
