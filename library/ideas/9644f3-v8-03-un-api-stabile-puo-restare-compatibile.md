---
id: 9644f3-v8-03-un-api-stabile-puo-restare-compatibile
lang: it
kind: metodo
context: L'API dei moduli di Redis, compatibilità
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 9644f378c5df
  lang: en
  title: Redis Loadable Modules System
  site: antirez.com
  url: http://antirez.com/news/106
anchor: the module registration asks for a given API version, so it will be possible to maintain the backward compatibility while at the same time release new versions of the API.
anchor_check: exact
quiz:
  q: Come fa il sistema di moduli di Redis a garantire compatibilità nel tempo pur permettendo di migliorare l'API?
  a: "Ogni modulo, registrandosi, chiede una determinata versione dell'API: così le vecchie versioni restano supportate mentre ne escono di nuove."
deep: "Il meccanismo è nella registrazione: il modulo dichiara la versione dell'API di cui ha bisogno, per esempio con la costante REDISMODULE_APIVER_1 nella funzione di inizializzazione. Sanfilippo prometteva di non rompere l'API per anni dopo la release candidate (versione di prova prima della stabile) di Redis 4.0, così che il lavoro sui moduli non andasse sprecato."
image_subjects:
  - en:Redis
  - en:Salvatore Sanfilippo
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · en:Salvatore Sanfilippo: immagine già usata da 3 idee"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-27T02:20:21.240Z
---

# Un'API stabile può restare compatibile per anni

Salvatore Sanfilippo si è posto un obiettivo estremo: un modulo scritto oggi doveva funzionare con la stessa API tra quattro anni, qualunque cambiamento subisca il core di Redis. Voleva anche la compatibilità binaria: un modulo vecchio di quattro anni doveva poter essere caricato dalle nuove versioni senza essere ricompilato. L'API (l'insieme di funzioni che il modulo usa per dialogare con Redis) può comunque migliorare, perché in fase di registrazione il modulo chiede una specifica versione dell'API. ==Così si mantiene la retrocompatibilità e si rilasciano nuove versioni dell'API.==
