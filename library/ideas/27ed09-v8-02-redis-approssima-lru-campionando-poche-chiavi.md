---
id: 27ed09-v8-02-redis-approssima-lru-campionando-poche-chiavi
lang: it
kind: concetto
context: Redis 2.8, LRU per campionamento
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: 27ed09c103d1
  lang: en
  title: Random notes on improving the Redis LRU algorithm
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/109
anchor: Basically we do random sampling over the key space and evict
anchor_check: exact
quiz:
  q: "Fra quali chiavi Redis 2.8 cercava quella usata meno di recente?"
  a: "Fra le poche chiavi estratte a caso dal database."
deep: "Il metodo qualche volta sceglie proprio la chiave che sarebbe stata eliminata con un ordinamento completo. Aumentando il campione cresce la possibilità di trovare un dato inattivo da molto tempo, ma aumenta anche il lavoro per ogni eliminazione."
image_subjects:
  - it:Redis
  - en:Redis
image_miss: "voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-24T02:20:42.786Z
---

# Come Redis decide che cosa dimenticare

Quando la memoria si riempie, una cache può liberare spazio eliminando il dato inutilizzato da più tempo. Trovare ogni volta il più vecchio in assoluto richiederebbe di tenere ordinati gli accessi. In Redis 2.8, racconta il suo autore Salvatore Sanfilippo, si estraevano poche chiavi a caso. ==La cache eliminava la meno recente fra quelle estratte.== Poteva così prendere una decisione senza esaminare tutte le chiavi.
