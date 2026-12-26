---
id: af414d-v8-03-sui-complessi-quasi-ogni-tensore-ha
lang: it
kind: concetto
context: La formula di Lickteig sul rango tipico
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
anchor: It’s also the typical rank of a tensor, meaning that a random tensor has this rank with probability 1.
anchor_check: exact
quiz:
  q: Secondo la formula di Lickteig, che cosa significa che ⌈n³ / (3n − 2)⌉ è il rango tipico dei tensori complessi?
  a: Significa che un tensore complesso scelto a caso ha quel rango con probabilità 1, e che la formula non vale per elementi reali.
deep: "La formula ha un'eccezione, per n = 3. In quel caso il rango tipico è 5 e non ⌈27/7⌉ = 4. Anche con una formula così generale, dimostrare che un singolo tensore complesso preciso abbia il rango tipico può essere difficile o impossibile: è un problema di tipo «trovare il fieno in un pagliaio»."
image_subjects:
  - en:Tensor rank
  - en:Complex number
  - en:Algebraically closed field
image:
  key: 75bb3ecfd5149adf547b810e.webp
  w: 800
  h: 537
  credit: IkamusumeFan
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:A_plus_bi.svg
  article: en:Complex number
  subject: Numero complesso a+bi
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-24T02:20:42.745Z
---

# Sui complessi, quasi ogni tensore ha il rango tipico

Sui campi algebricamente chiusi, come i numeri complessi (dove ogni polinomio ha radici), la formula di Lickteig afferma che ⌈n³ / (3n − 2)⌉ non è solo un limite inferiore al rango massimo dei tensori. È anche il rango tipico: un tensore scelto a caso ha questo rango con probabilità 1. ==Quasi tutti i tensori complessi hanno quindi lo stesso rango==, dato dalla formula. Lo stesso risultato non vale se gli elementi del tensore sono numeri reali: la natura dei numeri che riempiono il cubo cambia la risposta.
