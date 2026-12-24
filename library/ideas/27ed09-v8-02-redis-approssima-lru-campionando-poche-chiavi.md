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
  site: antirez.com
  url: http://antirez.com/news/109
anchor: Basically we do random sampling over the key space and evict
anchor_check: exact
quiz:
  q: Come Redis 2.8 sceglieva quale chiave eliminare nella sua approssimazione di LRU?
  a: Pescava a caso poche chiavi (3, poi 5 per impostazione predefinita) ed eliminava quella con il maggior tempo di inattività.
deep: La precisione di questo schema dipende da quante chiavi si campionano. Con 10 chiavi per ciclo l'algoritmo risultava quasi accurato quanto un LRU teorico, e per il resto era difficile da migliorare. Il limite sta nella quantità di dati campionati nel database, non nella logica con cui si sceglie la chiave da eliminare.
image_subjects:
  - it:Redis
  - en:Redis
image_miss: "voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-24T02:20:42.786Z
---

# Redis approssima LRU campionando poche chiavi a caso

Redis 2.8 (archivio chiave-valore che tiene i dati in memoria) non poteva usare una lista concatenata (catena di elementi in cui ognuno punta al successivo): negli oggetti c'erano solo 24 bit liberi, sufficienti a memorizzare i bit meno significativi del tempo unix in secondi (il cosiddetto «LRU clock», che va in overflow dopo 194 giorni), e le chiavi stanno in una tabella hash piatta (tabella che associa ogni chiave ai suoi dati, senza livelli intermedi) a cui non si potevano affiancare altre strutture. Così LRU fu approssimato: per liberare spazio si pescano a caso 3 chiavi (poi N, con 5 come valore predefinito) e si elimina quella inattiva da più tempo. ==Non si prende mai la decisione migliore, ma è improbabile prenderne una pessima==: se esiste un gruppo di chiavi molto usate, è difficile pescarne cinque tutte recenti.
