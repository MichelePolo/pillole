---
id: bd1d1d-v8-02-il-2026-non-e-un-numero
lang: it
kind: dato
context: John D. Cook, n = 2026 e l'equazione di Pell
topics:
  - matematica
subtopics:
  - teoria-dei-numeri
source:
  id: bd1d1d51af79
  lang: en
  title: Stumbling into an interesting problem
  author: "John D. Cook"
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/18/stumbling-into-an-interesting-problem/
anchor: It’s a number of the form k² + 1, and T(n) = 1 if and only if n has this form.
anchor_check: exact
quiz:
  q: "Perché il 2026 non è un buon esempio per risolvere l'equazione di Pell?"
  a: "Perché è della forma k² + 1 (45² + 1), e allora il periodo della frazione continua di √2026 vale 1, troppo corto."
deep: "Cook ha poi scelto n = 41, il cui periodo vale 3. In genere T(n) si aggira intorno a √n, ma varia molto da un numero all'altro: è la successione A003285 dell'OEIS, l'enciclopedia online delle successioni di interi."
image_subjects:
  - en:Pell's equation
  - en:Continued fraction
image:
  key: 07097cd26d159dbde1bc6e46.webp
  w: 800
  h: 536
  credit: David Eppstein
  license: CC0
  page: https://commons.wikimedia.org/wiki/File:Pell%27s_equation.svg
  article: en:Pell's equation
  subject: Equazione di Pell
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-19T02:21:11.374Z
---

# Il 2026, scelto come numero qualunque, è speciale per l'equazione di Pell

Nella scrittura matematica informale c'è una vecchia abitudine: per un esempio si usa come parametro l'anno in corso, per far capire che il valore non è stato scelto ad arte. Così John D. Cook ha pensato a n = 2026 per l'equazione di Pell, x² − n y² = 1, da risolvere in numeri interi. Il primo passo è scrivere √n come frazione continua, una catena di interi e frazioni annidate, e trovarne il periodo T(n), cioè la lunghezza del blocco di termini che si ripete. ==T(n) vale 1 se e solo se n ha la forma k² + 1, e 2026 è proprio 45² + 1.== Il numero «qualunque» dava così il periodo più corto possibile, troppo corto per un buon esempio.
