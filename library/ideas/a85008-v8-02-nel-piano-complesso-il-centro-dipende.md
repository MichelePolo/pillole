---
id: a85008-v8-02-nel-piano-complesso-il-centro-dipende
lang: it
kind: concetto
context: La r-varianza con zeri complessi
topics:
  - matematica
subtopics:
  - probabilita-statistica
  - geometria-topologia
source:
  id: a85008435eff
  lang: en
  title: Connecting statistics and complex analysis
  author: John
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/19/r-variance/
anchor: The c minimizing the ∞-variance is the center of the smallest disk containing all the z‘s.
anchor_check: exact
quiz:
  q: Per gli zeri complessi di un polinomio, a che cosa corrisponde il centro che minimizza la ∞-varianza?
  a: Al centro del disco più piccolo che contiene tutti gli zeri.
deep: Nel caso reale la mediana e il punto medio tra massimo e minimo sono i centri associati a r = 1 e r = ∞. Passando al piano complesso il ruolo del punto medio tra gli estremi lo prende il centro del disco minimo, mentre la mediana viene sostituita dalla sua generalizzazione geometrica. La media resta invariata.
image_subjects:
  - it:Piano complesso
  - en:Geometric median
  - it:Numero complesso
image:
  key: c65c8071ed3c14027ab9dc48.webp
  w: 800
  h: 1126
  credit: Oleg Alexandrov
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Complex_conjugate_picture.svg
  article: it:Piano complesso
  subject: Il coniugato di un numero complesso
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-26T02:20:16.048Z
---

# Nel piano complesso il centro dipende dalla norma scelta

Se gli zeri di un polinomio (i valori che annullano il polinomio) sono numeri complessi, quindi punti del piano, il costante c che minimizza la r-varianza (la dispersione degli zeri misurata con la norma r) si cerca in ℂ. Per r = 2 resta la media degli zeri. Per r = 1 diventa la mediana geometrica, il punto che rende minima la somma delle distanze da tutti gli zeri. Per r = ∞ è il centro del disco più piccolo che contiene tutti gli zeri. Le tre nozioni reali di centro (media, mediana, punto medio tra gli estremi) si trasformano così in tre costruzioni geometriche. ==Ogni scelta di r corrisponde a un modo diverso di definire il centro di una nuvola di punti.==
