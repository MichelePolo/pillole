---
id: 44a215-v8-04-gli-id-degli-stream-restano-crescenti
lang: it
kind: concetto
context: Redis Streams, il comando XADD e gli ID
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
anchor: So even if, for instance, the computer clock jumps backward, the IDs will continue to be incremental.
anchor_check: exact
quiz:
  q: Negli stream di Redis, perché gli ID restano crescenti anche se l'orologio del server torna indietro?
  a: Perché la parte in millisecondi dell'ID è il massimo tra l'ora locale del server e quella dell'ultima voce dello stream.
deep: "Aggiungendo due voci in rapida successione, per esempio dentro un blocco MULTI/EXEC (esecuzione atomica di più comandi), cambia solo la sequenza: 1506872463535.0 e 1506872463535.1. L'ID si può anche forzare, ad esempio per replicare il comando verso le repliche e i file AOF (il registro su disco dei comandi di scrittura), ma di solito conviene farlo generare con l'asterisco."
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - en:Unix time
  - en:Redis
image:
  key: d7c0d1ac0bffd20e5b2e9251.webp
  w: 800
  h: 343
  credit: Chlor on da.Wikipédia Antaya on fr.Wikipédia (update on Commons)
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:1000000000_seconds_since_Unix_time_epoch.jpg
  article: en:Unix time
  subject: Festa per il miliardo di secondi Unix
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-19T02:21:11.353Z
---

# Gli ID degli stream restano crescenti anche se l'orologio torna indietro

In uno stream di Redis ogni voce ha un ID composto da due numeri interi senza segno a 64 bit: un tempo in millisecondi (Unix time, contato dal 1° gennaio 1970) e un numero di sequenza, che distingue le voci aggiunte nello stesso millisecondo. La parte temporale è il maggiore tra l'ora locale del server e quella dell'ultima voce dello stream. Quindi ==gli ID restano crescenti== anche se l'orologio del computer salta indietro. Poiché l'ID è legato al tempo, si possono fare query per intervallo con precisione al millisecondo; nelle query si può omettere la parte di sequenza e indicare solo il tempo.
