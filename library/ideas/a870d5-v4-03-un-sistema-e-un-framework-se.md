---
id: a870d5-v4-03-un-sistema-e-un-framework-se
lang: it
kind: concetto
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: a870d5c4fd20
  lang: en
  title: Redis 6 RC1 is out today
  author: Salvatore Sanfilippo (antirez)
  site: antirez.com
  url: http://antirez.com/news/131
anchor: The result is that Redis is really a framework in order to write systems as modules
anchor_check: exact
quiz:
  q: Che cosa rende Redis una piattaforma su cui costruire altri sistemi?
  a: Un'API dei moduli abbastanza potente da permettere di scrivere sistemi complessi senza partire da zero.
prompt_version: v4
model: claude-haiku-5-5
created: 2026-12-06T08:01:51.283Z
---

# Un sistema è un framework se ha interfacce modulari

Redis 6 ha portato l'API dei moduli a un nuovo livello. Il progetto Disque è stato riscritto come modulo, e questo ha mostrato quanto il sistema sia potente: API del bus di cluster, possibilità di bloccare e riprendere i client, timer, e controllo dei dati privati dei moduli su AOF e RDB. Il risultato è che Redis può fare da base per costruire altri sistemi senza reinventare tutto da zero. ==Un nucleo con interfacce estendibili diventa una piattaforma su cui costruire==.
