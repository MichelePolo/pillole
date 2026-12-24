---
id: af414d-v8-01-il-rango-di-un-tensore-e
lang: it
kind: concetto
context: John D. Cook, il rango dei tensori
topics:
  - matematica
subtopics:
  - altro
source:
  id: af414deb2ee2
  lang: en
  title: Tensor rank
  author: John
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/20/tensor-rank/
anchor: There is no analog of Gaussian elimination for tensors, and tensor rank is very hard to calculate.
anchor_check: exact
quiz:
  q: Perché per il rango di un tensore non basta una decomposizione in tensori di rango 1 per conoscerlo?
  a: Una decomposizione dà solo un limite superiore al rango; dimostrare che sia la più corta possibile è difficile, perché non esiste un analogo dell'eliminazione di Gauss.
deep: Un tensore di rango 1 ha come entrata ijk il prodotto a_i b_j c_k delle componenti di tre vettori di lunghezza n, ed è l'analogo tridimensionale di una matrice di rango 1. Secondo l'articolo, il fatto che un risultato sul rango massimo dei tensori 4 × 4 × 4 sia ancora considerato nuovo mostra quanto sia stato difficile avanzare verso il problema generale.
image_subjects:
  - en:Tensor rank
  - en:Tensor
  - en:Gaussian elimination
image:
  key: 8e9136636dde7a3b2e365cfc.webp
  w: 800
  h: 730
  credit: "Components stress tensor cartesian.svg: Sanpaz / derivative work: TimothyRias"
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Components_stress_tensor.svg
  article: en:Tensor
  subject: Componenti del tensore degli sforzi di Cauchy
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-24T02:20:42.743Z
---

# Il rango di un tensore è molto difficile da calcolare

Il rango di una matrice si calcola facilmente con l'eliminazione di Gauss. Per i tensori, cioè tabelle di numeri a più indici (qui un cubo n × n × n), non esiste un analogo, e calcolarne il rango è molto difficile. Il rango di un tensore è il numero minimo di tensori di rango 1, ciascuno prodotto tensoriale (le cui entrate sono i prodotti delle componenti dei tre vettori) di tre vettori non nulli, la cui somma riproduce il tensore. ==Per limitare il rango dall'alto basta esibire una decomposizione==, ma dimostrare che nessuna decomposizione più corta esiste è difficile.
