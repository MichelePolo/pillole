---
id: 4775bb-v4-03-un-ipotesi-equivale-a-una-regione
lang: it
kind: concetto
topics:
  - matematica
subtopics:
  - teoria-dei-numeri
source:
  id: 4775bbb02789
  lang: en
  title: Chipping away at the Extended Riemann Hypothesis
  author: John D. Cook
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/01/quasi-erh/
anchor: is equivalent to saying ζK(s) ≠ 0 if Re(s) > ½
anchor_check: exact
quiz:
  q: Perché basta dimostrare che non ci sono zeri a destra della retta centrale?
  a: Perché, per simmetria nella striscia critica, se non ci sono zeri a destra non ce ne sono nemmeno a sinistra.
image_subjects:
  - en:Riemann zeta function
  - en:Complex plane
  - en:Riemann hypothesis
deep: Spostare la domanda dalla retta a una regione del piano sembra un semplice cambio di formulazione, ma cambia il tipo di prova richiesta. Per escludere zeri a destra della retta basta mostrare che la funzione non si annulla in un'area aperta, senza elencare i punti uno per uno. La simmetria tra le due metà della striscia critica estende poi lo stesso argomento all'altra parte.
deep_from: idea
image:
  key: b0e3375638bb638a8b2309b1.webp
  w: 800
  h: 754
  credit: Nschloe
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Domain_coloring_of_the_Riemann_zeta_function.png
  article: en:Riemann zeta function
  bg: "#ffffff"
  subject: Colorazione di dominio della funzione zeta
  subject_by: model
prompt_version: v4
model: claude-haiku-5-5
created: 2026-12-01T19:28:32.445Z
---

# Un'ipotesi equivale a una regione priva di zeri

Dire che tutti gli zeri non banali di una funzione zeta stanno sulla retta Re(s) = ½ equivale a dire che la funzione non si annulla per nessun valore con parte reale maggiore di ½. Una volta fissata questa equivalenza, dimostrare l'ipotesi significa escludere zeri in tutta la regione a destra di quella retta. Lo stesso ragionamento vale per la parte sinistra della striscia critica, grazie a una relazione di simmetria tra le due metà.
