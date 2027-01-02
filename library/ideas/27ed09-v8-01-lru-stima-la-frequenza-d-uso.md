---
id: 27ed09-v8-01-lru-stima-la-frequenza-d-uso
lang: it
kind: concetto
context: Redis, l'eliminazione LRU nelle cache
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
anchor: Keys that are accessed with an higher frequency have a greater probability of being idle
anchor_check: exact
quiz:
  q: Perché l'algoritmo LRU di una cache come Redis tiene traccia solo dell'ultimo accesso a ogni chiave?
  a: Perché le chiavi lette più spesso tendono a restare inattive per meno tempo, quindi l'ultimo accesso è un indizio della frequenza d'uso.
deep: Il segnale è imperfetto. In un esempio con quattro chiavi, A è letta ogni 5 secondi, B ogni 2, C e D ogni 10. B ha un tempo di inattività tra i più bassi, e A e C (2 e 6 secondi) riflettono la loro frequenza, ma D ha l'accesso più recente di tutte. Alla lunga, però, le chiavi più frequenti hanno di norma un'inattività minore.
image_subjects:
  - it:Redis
  - en:Cache (computing)
image_miss: "voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · en:Cache (computing): immagine già usata da 3 idee"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-24T02:20:42.785Z
---

# LRU stima la frequenza d'uso dall'ultimo accesso

Una cache (memoria che conserva dati per riusarli in fretta) con memoria massima fissa deve decidere quali dati eliminare, e la scelta migliore sarebbe scartare la chiave (l'elemento identificato da un nome) meno probabile da richiedere in futuro. Nessuna cache però prevede il futuro. L'algoritmo LRU (Least Recently Used, «usato meno di recente») ripiega su un indizio semplice: registra solo l'istante dell'ultimo accesso a ogni chiave, perché le chiavi lette più spesso tendono a restare inattive per meno tempo. ==Si elimina la chiave rimasta inattiva più a lungo.== Basta una lista concatenata: l'oggetto appena letto va in testa, l'eliminazione parte dalla coda.
