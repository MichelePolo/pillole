---
id: a870d5-v4-02-le-funzioni-opzionali-non-devono-appesantire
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
anchor: SSL support was written in a few iterations in order to finally pick the idea that was the most sounding
anchor_check: exact
quiz:
  q: Che cosa ha guidato la progettazione del supporto SSL in Redis?
  a: Mantenere il nucleo del software il più pulito possibile, scegliendo l'approccio più solido tra quelli provati.
prompt_version: v4
model: claude-haiku-5-5
created: 2026-12-06T08:01:51.282Z
---

# Le funzioni opzionali non devono appesantire il nucleo

Secondo l'antirez, anche quando un sistema aggiunge funzioni richieste dal mondo reale, queste si possono progettare in modo molto personale. Gli ACL di Redis sono diversi da quelli di altri sistemi, e il supporto SSL è stato riscritto più volte per scegliere l'approccio che lasciava il nucleo più pulito possibile. ==Aggiungere funzioni è inevitabile, ma il costo va tenuto dentro i confini dell'aggiunta==, senza contaminare la parte centrale del software.
