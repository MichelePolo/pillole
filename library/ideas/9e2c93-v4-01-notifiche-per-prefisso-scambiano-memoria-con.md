---
id: 9e2c93-v4-01-notifiche-per-prefisso-scambiano-memoria-con
lang: it
kind: concetto
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: 9e2c9359861c
  lang: en
  title: Redis 6.0.0 GA is out!
  author: Salvatore Sanfilippo (antirez)
  site: antirez.com
  url: http://antirez.com/news/132
anchor: When broadcasting is used, the server no longer try to remember what keys each client requested.
anchor_check: exact
quiz:
  q: Che cosa si guadagna e che cosa si paga usando la modalità a diffusione della cache lato client?
  a: Si guadagna memoria sul server, ma arrivano più messaggi di invalidazione, perché i client ricevono avvisi per tutte le chiavi dei prefissi scelti.
image_subjects:
  - en:Redis
  - en:Cache (computing)
deep: "Con la modalità a diffusione il server rinuncia a sapere quale client conserva quale chiave, e lo sostituisce con l'iscrizione a un prefisso. Il costo si sposta dalla memoria alla rete: arrivano più messaggi, ma solo per le chiavi che rientrano nei prefissi scelti. È un compromesso tra precisione e memoria, sensato quando la memoria è il vincolo principale."
deep_from: idea
image:
  key: abcabe1b88059bfebf7c37db.webp
  w: 800
  h: 350
  credit: Traced by Stannered
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Cache,basic.svg
  article: en:Cache (computing)
  subject: Schema del funzionamento di una cache
  subject_by: model
prompt_version: v4
model: claude-haiku-5-5
created: 2026-12-03T00:37:50.210Z
---

# Notifiche per prefisso scambiano memoria con traffico

Normalmente il server ricorda quali chiavi ogni client ha messo in cache, così può inviare notifiche di invalidazione solo a chi le possiede. Nella modalità a diffusione questa memoria non esiste: i client si iscrivono a prefissi di chiavi e ricevono un avviso ogni volta che cambia una chiave con quel prefisso. ==Il costo si sposta dalla memoria del server alla rete==: arrivano più messaggi, ma solo per i prefissi scelti. È un compromesso tra precisione e risparmio di memoria, utile quando la memoria scarseggia.
