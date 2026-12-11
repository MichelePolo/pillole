---
id: c39f45-v6-01-stessa-somma-pesi-diversi
lang: it
kind: concetto
context: Determinante e permanente di una matrice
topics:
  - matematica
subtopics:
  - altro
source:
  id: c39f45be46e8
  lang: en
  title: Determinant, Permanent, Immanant
  author: John D. Cook
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/09/determinant-permanent-immanant/
anchor: If you simply sum the elements of P without multiplying by anything, the result is the permanent of M.
anchor_check: exact
quiz:
  q: Nel determinante e nel permanente di una matrice, che cosa distingue i due calcoli, pur partendo dagli stessi prodotti?
  a: "Il peso di ciascun prodotto: il segno della permutazione per il determinante, nessun peso (costante 1) per il permanente."
deep: "John D. Cook esprime la differenza come scelta di una funzione χ(σ) che pesa ogni prodotto: per il determinante è la funzione che manda σ nel suo segno, per il permanente è la costante χ(σ) = 1. Questo mostra che entrambi sono casi particolari di una famiglia più ampia, gli immanenti, ottenuta cambiando soltanto quel peso."
image_subjects:
  - it:Determinante
  - en:Determinant
  - en:Permanent (mathematics)
image:
  key: e511e0a266fd265737700c69.webp
  w: 800
  h: 920
  credit: TheWanderingTraders
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Area_parallelogram_as_determinant_modified.svg
  article: en:Determinant
  subject: Area di un parallelogramma come determinante
  bg: "#ffffff"
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T08:22:36.542Z
---

# Stessa somma, pesi diversi

Data una matrice quadrata, si formano tutti i prodotti che scelgono un elemento per ogni riga e colonna, uno per ogni permutazione dei numeri da 1 a n. Il determinante somma questi prodotti moltiplicando ciascuno per il segno della permutazione. Il permanente li somma senza alcun peso. Due quantità nate dalla stessa costruzione, distinte da un solo dettaglio: ==il modo in cui ogni prodotto viene pesato==.
