---
id: 44a215-v8-06-gli-stream-limitano-la-lunghezza-e
lang: it
kind: concetto
context: Redis Streams, MAXLEN e i consumer group
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: 44a215c5a2e7
  lang: en
  title: "Streams: a new general purpose data structure in Redis."
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/114
anchor: Automatically all the clients in the same group will get *different* messages.
anchor_check: exact
quiz:
  q: Nei consumer group degli stream di Redis, come vengono distribuiti i messaggi tra i client?
  a: I client dello stesso gruppo ricevono messaggi diversi, mentre ogni gruppo distinto riceve copie degli stessi messaggi.
deep: Per cancellare voci nel mezzo di uno stream, Sanfilippo prevedeva di segnarle come cancellate e, superato un certo rapporto tra voci totali e voci cancellate, riscrivere il blocco, unendolo se serve a uno adiacente.
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - en:Apache Kafka
  - en:Redis
image_miss: "voce senza immagine libera: en:Apache Kafka, e voce senza immagine libera: it:Apache Kafka · voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-19T02:21:11.354Z
---

# Gli stream limitano la lunghezza e dividono i messaggi tra gruppi

Gli stream di Redis hanno un meccanismo per scartare i messaggi vecchi: l'opzione MAXLEN di XADD, il comando che aggiunge una voce, fissa la lunghezza massima: equivale ad aggiungere in coda e poi accorciare una lista (RPUSH più LTRIM), ma è integrata. Rimuovere un messaggio a ogni inserimento costa CPU, quindi con il simbolo «~» si accetta una lunghezza approssimata e si cancellano solo nodi interi. Ispirati a Kafka, un diffuso sistema di messaggistica, i consumer group (gruppi di consumatori) fanno sì che i client dello stesso gruppo ricevano messaggi diversi, mentre gruppi distinti ricevono copie degli stessi messaggi. ==Un messaggio non confermato con XACK (comando di conferma di avvenuta elaborazione) può essere riconsegnato== dopo un intervallo, per un'affidabilità di massima, senza garanzie assolute.
