---
id: f9ea67-v5-02-raggruppare-le-chiavi-in-slot-riduce
lang: it
kind: dato
context: Antirez, lo schema degli slot di cache in Redis 6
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
anchor: The memory overhead inside Redis to take the invalidation table is 130 megabyte
anchor_check: exact
quiz:
  q: Perché Redis 6 usa circa sedici milioni di slot di cache invece di un numero minore, nel tracking lato client?
  a: Perché con decine o centinaia di milioni di chiavi un'invalidazione deve colpire pochissime chiavi della cache locale, e uno slot più fine lo permette.
warnings:
  - occhiello di 10 parole (avviso oltre 8)
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-06T10:31:02.465Z
---

# Raggruppare le chiavi in slot riduce l'invalidazione

Usare uno slot per gruppi di chiavi permette di tenere un'unica voce di metadati per molte chiavi, invece di seguire ogni chiave singolarmente. Antirez usa 24 bit del CRC64, quindi più di sedici milioni di slot, perché con cento milioni di chiavi un'invalidazione non deve toccare più di qualche chiave della cache. ==Il prezzo è una tabella di circa 130 megabyte lato server==, considerato accettabile perché la memoria dei client viene usata in modo molto più efficiente.
