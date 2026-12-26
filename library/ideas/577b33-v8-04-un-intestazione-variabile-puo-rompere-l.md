---
id: 577b33-v8-04-un-intestazione-variabile-puo-rompere-l
lang: it
kind: storia
context: Redis 3.2, SDS e la funzione di hash
topics:
  - tecnologia
subtopics:
  - architettura-software
  - privacy-sicurezza
source:
  id: 577b33911ade
  lang: en
  title: "Redis on the Raspberry Pi: adventures in unaligned lands"
  site: antirez.com
  url: http://antirez.com/news/111
anchor: Starting with Redis 3.2 the SDS header is variable in size, so this is no longer the case.
anchor_check: exact
quiz:
  q: Perché in Redis 3.2 la funzione di hash delle chiavi ha cominciato a fare accessi non allineati?
  a: Perché l'intestazione delle stringhe SDS è diventata di dimensione variabile, e quindi i dati da elaborare non partono più sempre da indirizzi allineati.
deep: Il passaggio a SipHash è anche una correzione di sicurezza contro gli attacchi HashDoS, che sfruttano le collisioni dell'hash per rallentare il programma. Redis usa la variante SipHash1-2, con meno round, per evitare un rallentamento notevole. Secondo antirez non risultano attacchi pratici, e resta più sicura di Murmurhash2, dove si possono generare collisioni indipendenti dal seed.
image_subjects:
  - en:Redis
  - en:SipHash
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · voce senza immagine libera: en:SipHash"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-22T02:20:24.669Z
---

# Un'intestazione variabile può rompere l'allineamento dell'hash

La libreria di stringhe di Redis, SDS, aveva un'intestazione di dimensione fissa, quindi durante l'hash delle chiavi gli accessi erano sempre allineati. Da Redis 3.2 l'intestazione ha dimensione variabile e questo non è più vero: la funzione di hash, cioè quella che trasforma ogni chiave in un numero per trovarla in tabella, iniziava a fare accessi non allineati, che su SPARC (architettura che non ne accetta nessuno) causavano errori. Per risolvere il problema Sanfilippo è passato a SipHash, progettato per gestire gli accessi non allineati e per essere indipendente dall'ordine dei byte (endian). ==Un cambio di struttura dei dati può rendere non allineato un codice che prima non lo era.==
