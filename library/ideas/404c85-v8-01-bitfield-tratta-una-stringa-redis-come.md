---
id: 404c85-v8-01-bitfield-tratta-una-stringa-redis-come
lang: it
kind: concetto
context: Redis, il comando BITFIELD
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 404c853b8461
  lang: en
  title: 100 more of those BITFIELDs
  site: antirez.com
  url: http://antirez.com/news/103
anchor: so that I can use a Redis string as an array of 5 bits signed integers, without losing a single bit of juice.
anchor_check: exact
quiz:
  q: Che cosa permette di fare il comando BITFIELD di Redis rispetto alle operazioni sui singoli bit?
  a: Memorizzare e modificare interi di dimensione arbitraria, con o senza segno, a offset arbitrari dentro una stringa, usandola come array compatto di contatori.
deep: "I sottocomandi sono tre: SET imposta un valore e restituisce quello precedente, GET lo legge, INCRBY incrementa un contatore. Si possono mettere più operazioni in un solo comando, e la risposta è sempre un array di risultati: per esempio una lettura, una scrittura e un incremento restituiscono tre valori in un'unica chiamata."
image_subjects:
  - en:Redis
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-30T03:34:58.073Z
---

# BITFIELD tratta una stringa Redis come array di interi

Redis (un database in memoria) già offriva operazioni sui singoli bit di una stringa: impostarli, leggerli, contare quelli attivi in un intervallo. Il comando BITFIELD, scritto da Salvatore Sanfilippo (antirez) a partire da una proposta di Yoav Steinberg di Redis Labs, permette invece di memorizzare interi di dimensione arbitraria a offset arbitrari dentro la stringa. Il tipo si indica con il prefisso «u» (senza segno) o «i» (con segno) seguito dal numero di bit: u8, i5, u20, i53 sono validi. Così una stringa diventa, per esempio, un array di interi con segno a 5 bit, ==senza sprecare nemmeno un bit==. L'unico tipo escluso è u64, perché il protocollo di Redis non sa restituire interi a 64 bit senza segno.
