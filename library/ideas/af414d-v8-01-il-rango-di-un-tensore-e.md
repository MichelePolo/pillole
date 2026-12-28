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
  author: "John D. Cook"
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/20/tensor-rank/
anchor: There is no analog of Gaussian elimination for tensors, and tensor rank is very hard to calculate.
anchor_check: exact
quiz:
  q: "Perché è difficile stabilire il rango di un tensore?"
  a: "Una scomposizione dice solo che il rango non supera un valore; dimostrare che non ne esiste una più corta è difficile."
deep: "Nel dicembre 2026 è stato pubblicato su Hexagon un articolo che afferma di dimostrare che un tensore 4 × 4 × 4, su campi come quello dei numeri complessi, ha rango massimo 8, uno in più del rango tipico, 7, cioè quello che ha con probabilità 1 un tensore preso a caso. Per John D. Cook il fatto che sia un risultato nuovo mostra quanto sia stato difficile fare anche piccoli passi verso il problema generale."
image_subjects:
  - en:Tensor rank
  - en:Tensor
  - en:Gaussian elimination
image_miss: Copertina esclusa in revisione editoriale.
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-24T02:20:42.743Z
---

# Il rango di un tensore è molto difficile da calcolare

Il rango di una matrice si calcola facilmente con l'eliminazione di Gauss, ma per i tensori, qui cubi di numeri n × n × n, non esiste un metodo analogo. Il rango di un tensore è il numero minimo di tensori di rango 1 che, sommati, lo riproducono. Un tensore di rango 1 si ottiene da tre vettori non nulli: ogni numero del cubo è il prodotto di una componente di ciascuno. ==Mostrare una scomposizione basta a dire che il rango non supera un certo valore, ma dimostrare che non ne esiste una più corta è difficile.==
