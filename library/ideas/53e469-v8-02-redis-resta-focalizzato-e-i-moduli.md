---
id: 53e469-v8-02-redis-resta-focalizzato-e-i-moduli
lang: it
kind: concetto
context: Redis Labs, i moduli fuori dal perimetro di Redis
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
anchor: This is what Redis Labs is doing, it’s using the same Redis technology and approach to do more than what Redis wanted to do.
anchor_check: exact
quiz:
  q: Perché Sanfilippo sostiene che i moduli di Redis Labs non tolgono nulla a Redis?
  a: Perché esplorano funzioni (ricerca full text, JSON, grafi) che Redis non voleva coprire, usando la stessa tecnologia senza sottrarre nulla al nucleo.
deep: Per Sanfilippo c'è anche un vantaggio organizzativo. Pagare lui e pochi altri sviluppatori per la parte open source costa relativamente poco, e le altre risorse vanno ai prodotti dell'azienda, come il servizio e i prodotti enterprise di Redis. Il progetto libero non ha comunque la forza di sviluppo per mantenere tutte queste funzioni, anche se riceve molti contributi dalla comunità.
warnings:
  - occhiello di 9 parole (avviso oltre 8)
image_subjects:
  - it:Redis
  - it:Redis Labs
  - it:Banca dati a grafo
image_miss: "voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · voce inesistente: it:Redis Labs · voce inesistente: it:Banca dati a grafo"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-13T02:20:19.376Z
---

# Redis resta focalizzato e i moduli esplorano altri problemi

Sanfilippo si dichiara conservatore: Redis deve occuparsi solo di ciò che le strutture dati in memoria fanno meglio di altri approcci, senza inseguire ogni compromesso di consistenza. Redis Labs, l'azienda che sviluppa Redis, ha però visto clienti chiedere funzioni fuori da questo perimetro: un motore di ricerca full text (ricerca nel testo completo), un'API per lavorare direttamente con JSON, un database a grafo con un linguaggio di interrogazione ricco. Sanfilippo non le vuole nel nucleo di Redis. ==I moduli sviluppati da Redis Labs usano la stessa tecnologia per spingersi oltre ciò che Redis vuole fare==, senza togliere nulla a Redis.
