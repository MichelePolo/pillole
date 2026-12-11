---
id: e2745d-v6-04-il-braille-permette-grafica-nel-terminale
lang: it
kind: metodo
context: Antirez, la rappresentazione di immagini nel terminale
topics:
  - tecnologia
  - arte
subtopics:
  - infrastrutture
  - arte-contemporanea
source:
  id: e2745d62c778
  lang: en
  title: "LOLWUT: a piece of art inside a database command"
  site: antirez.com
  url: http://antirez.com/news/123
anchor: It involves using the Braille unicode charset in order to create a pixel matrix
anchor_check: exact
quiz:
  q: Come si può ottenere una matrice di pixel più fitta nel terminale usando i caratteri Braille di Unicode?
  a: Ogni carattere Braille può rappresentare una griglia di 2x8 pixel, più densa dei singoli caratteri della console.
deep: "Il limite resta forte: a risoluzione così bassa l'immagine è solo un'impressione dell'opera originale. Il vantaggio sta nel fatto che il calcolo avviene in tempo reale, quindi l'immagine può cambiare a ogni esecuzione, cosa che una stampa non può fare."
image_subjects:
  - it:Braille
  - it:Unicode
image:
  key: 74bc570f08142642bc3dd577.webp
  w: 800
  h: 960
  credit: Unicode Consortium
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:New_Unicode_logo.svg
  article: it:Unicode
  subject: Nuovo logo di Unicode
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T18:19:23.850Z
---

# Il Braille permette grafica nel terminale

Il terminale è difficile da usare per la grafica, ma il set di caratteri Braille di Unicode offre un trucco: ogni carattere può contenere una griglia di 2x8 pixel, più fitta dei singoli caratteri della console. Antirez ha usato questa tecnica per ricostruire in bassa risoluzione l'opera Schotter dentro un comando di Redis. ==Un carattere diventa così un piccolo pixel matrix, e il terminale può mostrare immagini riconoscibili.==
