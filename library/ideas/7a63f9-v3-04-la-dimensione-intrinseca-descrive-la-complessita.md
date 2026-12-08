---
id: 7a63f9-v3-04-la-dimensione-intrinseca-descrive-la-complessita
lang: it
kind: concetto
topics:
  - ai
  - matematica
subtopics:
  - modelli-linguistici
  - geometria-topologia
source:
  id: 7a63f933bcd6
  lang: en
  title: "Shape, Symmetries, and Structure: The Changing Role of Mathematics in Machine Learning Research"
  author: Henry Kvinge
  site: The Gradient
  url: https://thegradient.pub/shape-symmetry-structure/
anchor: many types of data (at least approximately) live on a low-dimensional manifold
anchor_check: exact
quiz:
  q: Che cosa misura la dimensione intrinseca di un dataset?
  a: Il numero di modi indipendenti in cui i dati variano, cioè la dimensione della varietà su cui vivono.
image_subjects:
  - en:Manifold
  - en:Intrinsic dimension
  - en:Dimension
deep: Se i dati occupano una superficie più piccola dello spazio in cui sono rappresentati, il numero che conta è quello della superficie, non quello dello spazio. Questo numero indica quanti gradi di libertà indipendenti hanno i dati, quindi misura la complessità reale del problema. Il legame con la capacità di generalizzare, e con le differenze tra domini come le immagini mediche, suggerisce che la stessa quantità di dati può valere molto diversamente a seconda di questa dimensione.
deep_from: idea
image:
  key: cfce21643ffba41581b13c56.webp
  w: 800
  h: 400
  credit: RokerHRO
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Polar_stereographic_projections.jpg
  article: en:Manifold
  subject: Proiezioni stereografiche polari della Terra
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-05T07:14:27.387Z
---

# La dimensione intrinseca descrive la complessità dei dati

L'ipotesi della varietà sostiene che molti tipi di dati vivano, almeno approssimativamente, su una superficie a bassa dimensione immersa in uno spazio molto più grande. La dimensione di questa superficie, detta dimensione intrinseca, misura quanti gradi di libertà indipendenti hanno i dati. Secondo le ricerche citate dall'autore, essa è correlata alla facilità con cui un modello generalizza dal training al test, e aiuta a spiegare differenze di prestazioni tra domini diversi, come le immagini mediche.
