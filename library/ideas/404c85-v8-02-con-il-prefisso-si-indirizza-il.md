---
id: 404c85-v8-02-con-il-prefisso-si-indirizza-il
lang: it
kind: metodo
context: "Redis BITFIELD, l'offset con il prefisso #"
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
anchor: handle the string as an array of counters of the specified size, and set the N-th counter
anchor_check: exact
quiz:
  q: Nel comando BITFIELD di Redis, a che cosa serve anteporre «#» all'offset?
  a: "A indicare l'indice del contatore invece della posizione in bit: l'offset viene calcolato moltiplicando l'indice per la dimensione del tipo."
deep: "Nell'esempio della fonte, due incrementi di u8 #0 portano il primo contatore da 1 a 2; poi due incrementi di u8 #1 portano il secondo contatore da 1 a 2, senza che il primo cambi. Il calcolo dell'offset, cioè indice per numero di bit del tipo, lo fa Redis al posto del programmatore."
image_subjects:
  - en:Redis
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-30T03:34:58.077Z
---

# Con il prefisso # si indirizza il contatore N-esimo

Nel comando BITFIELD di Redis (un database in memoria) l'offset normalmente è una posizione in bit: con u8 e offset 100 si lavora su un intero di 8 bit che parte dal 101° bit della stringa. Se però l'offset è preceduto da «#», la stringa viene trattata come un array di contatori della dimensione del tipo indicato, e il numero è l'indice del contatore. Con un tipo a 8 bit, #10 equivale all'offset 8×10. ==Ogni contatore si indirizza in modo indipendente senza calcolare gli offset a mano.== Nell'esempio di Sanfilippo, incrementare u8 #0 e u8 #1 più volte produce due contatori separati, che crescono ciascuno per conto proprio.
