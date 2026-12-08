---
id: e626e5-v5-01-un-primo-scelto-per-la-sua
lang: it
kind: concetto
context: Mike Hamburg, il numero primo di Ed448
topics:
  - matematica
  - tecnologia
subtopics:
  - teoria-dei-numeri
  - privacy-sicurezza
source:
  id: e626e5749b1c
  lang: en
  title: Goldilocks and Elliptic Curve Cryptography
  author: John D. Cook
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/06/ed448/
anchor: because its form defines the golden ratio
anchor_check: exact
quiz:
  q: Nel primo Goldilocks usato dalla curva Ed448, che cosa lega la forma del numero al rapporto aureo?
  a: Il primo vale 2 alla 448 meno 2 alla 224 meno 1, cioè il polinomio φ² − φ − 1 del rapporto aureo con 2 alla 224 al posto di φ.
image_subjects:
  - en:Curve448
  - en:Elliptic-curve cryptography
deep: "La struttura del numero segue quella del polinomio: al posto di φ compare 2 alla 224, e così la forma del primo richiama direttamente la proporzione aurea. Non serve risolvere l'equazione per trovarlo, basta riconoscere la sostituzione. Il riferimento alla fiaba di Riccioli d'oro sta nell'idea che la dimensione sia né troppo grande né troppo piccola, secondo Hamburg."
deep_from: idea
image:
  key: b91bacd9308617eacb3f579c.webp
  w: 800
  h: 889
  credit: "derivative work: Pbroks13 Elliptic_curve_simple.png: Created by Sean κ. + 23:33, 27 May 2005 (UTC)"
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Elliptic_curve_simple.svg
  article: en:Elliptic-curve cryptography
  bg: "#ffffff"
  subject: Curva ellittica non singolare
  subject_by: model
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-07T11:10:12.333Z
---

# Un primo scelto per la sua forma aurea

Mike Hamburg, il progettista di Ed448, ha chiamato questo numero primo Goldilocks perché la sua forma contiene il rapporto aureo. Il primo è 2 alla 448 meno 2 alla 224 meno 1, e 2 alla 224 prende il posto di φ, la soluzione positiva di φ² − φ − 1 = 0. Invece di risolvere l'equazione, basta sostituire φ con 2 alla 224: la struttura del numero riflette quella del polinomio. Il nome è anche un gioco sulla fiaba, perché Hamburg sostiene che Ed448 ha una dimensione né troppo grande né troppo piccola.
