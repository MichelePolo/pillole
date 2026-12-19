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
  author: John
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/18/stumbling-into-an-interesting-problem/
anchor: It’s a number of the form k² + 1, and T(n) = 1 if and only if n has this form.
anchor_check: exact
quiz:
  q: Nello sviluppo in frazione continua di √n, per quali numeri n il periodo T(n) vale 1?
  a: Solo per i numeri della forma k² + 1.
warnings:
  - occhiello di 10 parole (avviso oltre 8)
deep: "Cook osserva che un periodo uguale a 1 è perfettamente legittimo, ma per un esempio espositivo è meglio una successione con un periodo un po' più lungo. Per questo ha scartato 2026: T(2026) = 1 gli sembrava troppo corto."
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

# Il 2026 non è un numero neutro per Pell

Il primo passo per risolvere l'equazione di Pell (un'equazione da risolvere in numeri interi), x² − n y² = 1, è sviluppare √n in frazione continua regolare, una scrittura che approssima il numero con interi e frazioni annidate, e trovare il periodo T(n), la lunghezza del blocco di termini che si ripete. Si ha T(n) = 1 se e solo se n è della forma k² + 1. Il 2026 ha proprio questa forma, quindi ==il valore scelto per la sua apparente banalità dà il periodo più corto possibile==, e non è affatto indifferente per questo problema.
