---
id: 404c85-v8-03-il-comportamento-in-overflow-si-sceglie
lang: it
kind: concetto
context: Redis BITFIELD, le modalità di overflow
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
anchor: OVERFLOW FAIL — In this mode the operation is not performed at all if the value would overflow.
anchor_check: exact
quiz:
  q: Quali politiche di overflow offre il comando BITFIELD di Redis e che cosa fa ciascuna?
  a: WRAP fa ripartire il valore dall'estremo opposto, SAT lo blocca al massimo o al minimo del tipo, FAIL non esegue l'operazione se il valore andrebbe in overflow.
deep: "Un contatore u1, cioè senza segno a un bit, con WRAP alterna 0 e 1 a ogni incremento: diventa un interruttore. Con SAT su un i4, intero con segno a 4 bit, sottrarre 3 alla volta porta a -3, -6, poi -8, e resta a -8, il minimo del tipo."
image_subjects:
  - en:Redis
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-30T03:34:58.077Z
---

# Il comportamento in overflow si sceglie per ogni operazione

Un intero di pochi bit supera facilmente il proprio intervallo. BITFIELD, il comando di Redis (un database in memoria) per gli interi a bit arbitrari, offre tre politiche di overflow (superamento dei limiti del tipo), impostabili con OVERFLOW e valide per i comandi successivi. Con WRAP il valore riparte dall'altro estremo, anche per gli interi con segno. Con SAT (saturazione) si ferma al massimo o al minimo del tipo. Con FAIL l'operazione non viene eseguita affatto. ==La politica può cambiare più volte nello stesso comando==, perché OVERFLOW si può specificare più volte. Il comportamento predefinito è WRAP.
