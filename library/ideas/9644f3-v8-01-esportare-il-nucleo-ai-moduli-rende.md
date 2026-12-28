---
id: 9644f3-v8-01-esportare-il-nucleo-ai-moduli-rende
lang: it
kind: concetto
context: Salvatore Sanfilippo, i moduli di Redis
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 9644f378c5df
  lang: en
  title: Redis Loadable Modules System
  author: "Salvatore Sanfilippo"
  site: antirez.com
  url: http://antirez.com/news/106
anchor: "Directly exporting the Redis core functions to modules creates huge problems: the module starts to depend on the internal details of Redis."
anchor_check: exact
quiz:
  q: "Secondo Sanfilippo, che cosa succede se i moduli di Redis usano direttamente le funzioni interne del nucleo?"
  a: "O l'ecosistema dei moduli diventa fragile, o il nucleo smette di evolvere."
deep: "Per anni Sanfilippo aveva rimandato i moduli grazie allo scripting in Lua, un linguaggio di programmazione incorporato in Redis. L'esperienza gli ha però mostrato che uno script compone funzioni già esistenti, ma non estende il sistema a usi per cui non era stato progettato."
image_subjects:
  - en:Redis
  - en:Salvatore Sanfilippo
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · en:Salvatore Sanfilippo: immagine già usata da 3 idee"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-27T02:20:21.239Z
---

# Moduli legati al funzionamento interno rendono fragile o immobile un sistema

Per molti aspetti, dice Salvatore Sanfilippo, Redis somiglia più a un linguaggio di programmazione che a un database: per estenderlo davvero, un modulo deve poter usare le sue funzioni interne. Esportarle direttamente, però, crea grossi problemi: il modulo comincia a dipendere dai dettagli interni e, se il nucleo cambia, va riscritto. ==Si finisce con un ecosistema di moduli fragile oppure con un nucleo che smette di evolvere.== Per questo Sanfilippo ha progettato uno strato intermedio, che dà ai moduli un accesso di basso livello ai dati senza legarli al funzionamento interno.
