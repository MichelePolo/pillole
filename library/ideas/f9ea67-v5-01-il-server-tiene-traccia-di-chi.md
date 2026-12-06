---
id: f9ea67-v5-01-il-server-tiene-traccia-di-chi
lang: it
kind: concetto
context: Antirez, il tracking lato server di Redis 6
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: f9ea670eb762
  lang: en
  title: Client side caching in Redis 6
  site: antirez.com
  url: http://antirez.com/news/130
anchor: it will also, as a side effect, remember the caching slots of all the keys the client requested so far
anchor_check: exact
quiz:
  q: Nel tracking lato server di Redis 6, chi decide quali client ricevono un'invalidazione quando una chiave cambia?
  a: Il server, che ricorda per ogni slot quali client hanno letto chiavi di quello slot con comandi di sola lettura e invia loro il messaggio di invalidazione.
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-06T10:31:02.464Z
---

# Il server tiene traccia di chi ha letto cosa

Invece di lasciare ai client il compito di sapere quando una cache locale è diventata obsoleta, il server ricorda quali client hanno letto quali chiavi. Quando una chiave cambia, ==il server avvisa solo i client che potrebbero averne una copia==, e la cache locale resta coerente senza controlli continui. Questo rende la cache lato client molto più semplice da implementare e più precisa nell'invalidazione.
