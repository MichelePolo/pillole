---
id: fab235-v8-02-redis-indicizza-per-coordinate-e-cerca
lang: it
kind: concetto
context: Redis 3.2.0, la GEO API
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: fab23525f6f9
  lang: en
  title: Redis 3.2.0 is out!
  site: antirez.com
  url: http://antirez.com/news/104
anchor: Index whatever you want by latitude and longitude, and query by radius
anchor_check: exact
quiz:
  q: Che cosa permette di fare la GEO API introdotta in Redis 3.2.0?
  a: Indicizzare elementi per latitudine e longitudine e interrogarli per raggio, con la stessa velocità e facilità d'uso delle altre strutture dati di Redis.
deep: L'implementazione iniziale è di Matt Stancliff, poi rielaborata, ma resta al centro della GEO API. Stancliff era partito dal codice di indicizzazione geografica scritto dagli sviluppatori di ARDB, un altro database. La documentazione dei comandi si trova nella sezione geo di redis.io.
image_subjects:
  - en:Redis
  - it:Redis
  - en:Geohash
image:
  key: 506b3d87f3c018c4d0d01d41.webp
  w: 800
  h: 516
  credit: Krauss
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Geohash-grid.png
  article: en:Geohash
  subject: Cella geohash 6g
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-29T02:20:21.547Z
---

# Redis indicizza per coordinate e cerca per raggio

Redis 3.2.0 introduce la GEO API, un insieme di comandi per indicizzare elementi qualsiasi tramite latitudine e longitudine e poi interrogarli per raggio, cioè cercando ciò che si trova entro una certa distanza da un punto. Secondo antirez, che firma l'annuncio, questo avviene con la stessa velocità e la stessa facilità d'uso delle altre strutture dati (modi di organizzare i dati) di Redis, il database in memoria a cui i comandi appartengono. ==La posizione geografica diventa un criterio di ricerca al pari degli altri.== Si può indicizzare qualunque cosa abbia delle coordinate, non solo luoghi.
