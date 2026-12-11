---
id: e2745d-v6-05-lolwut-un-comando-che-non-deve
lang: it
kind: storia
context: Antirez, il comando LOLWUT di Redis
topics:
  - tecnologia
subtopics:
  - architettura-software
  - storia-informatica
source:
  id: e2745d62c778
  lang: en
  title: "LOLWUT: a piece of art inside a database command"
  site: antirez.com
  url: http://antirez.com/news/123
anchor: It can’t do anything technologically useful.
anchor_check: exact
quiz:
  q: Quali sono le tre regole che Antirez fissa per ogni versione del comando LOLWUT di Redis?
  a: Non fare nulla di tecnicamente utile, essere veloce e sicuro da chiamare in produzione, e produrre un output divertente.
deep: Le tre regole sono una scelta di progetto insolita per un database, dove di solito ogni comando deve avere una funzione precisa. Vincolare un comando a non essere utile rende esplicito che Redis è anche un progetto di persone, non soltanto un insieme di funzioni ottimizzate per un uso produttivo.
image_subjects:
  - it:Redis
  - it:LOLWUT (Redis)
image_miss: "voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · voce inesistente: it:LOLWUT (Redis)"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T18:19:23.850Z
---

# LOLWUT: un comando che non deve servire a nulla

Antirez ha scritto il comando LOLWUT di Redis come tradizione ripetuta a ogni versione maggiore, con tre regole: non deve fare nulla di tecnicamente utile, deve essere veloce così da poter essere chiamato anche sui server di produzione, e deve risultare divertente in qualche modo. Il contenuto cambia a ogni versione, mentre le regole restano. ==L'arte in un comando è un promemoria che la programmazione è nata per esplorare.==
