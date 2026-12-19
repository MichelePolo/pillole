---
id: 1cef28-v8-01-la-soluzione-fondamentale-di-pell-viene
lang: it
kind: metodo
context: John D. Cook, la soluzione fondamentale di Pell
topics:
  - matematica
subtopics:
  - teoria-dei-numeri
source:
  id: 1cef2892b407
  lang: en
  title: Pell’s equation and Chebyshev’s polynomials
  author: John
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/17/pell-chebyshev/
anchor: To find the fundamental (i.e. smallest positive) solution of Pell’s equation, write √n as a regular[1] continued fraction.
anchor_check: exact
quiz:
  q: Come si ricava la soluzione fondamentale dell'equazione di Pell x² − n y² = 1 a partire dalla radice di n?
  a: Si scrive la radice di n come frazione continua regolare, si trova il periodo r e si prende il convergente di indice r − 1 se r è pari, 2r − 1 se è dispari.
deep: "Per x² − 41 y² = 1 la frazione continua di √41 ha periodo 3, dispari, quindi j = 5. I convergenti dal numero 0 sono 6/1, 13/2, 32/5, 397/62, 826/129, 2049/320: il quinto dà la soluzione fondamentale (2049, 320). Le soluzioni più piccole, come 6/1 o 13/2, non soddisfano l'equazione."
image_subjects:
  - en:Pell's equation
  - en:Continued fraction
  - en:Fundamental unit (number theory)
image:
  key: 07097cd26d159dbde1bc6e46.webp
  w: 800
  h: 536
  credit: David Eppstein
  license: CC0
  page: https://commons.wikimedia.org/wiki/File:Pell%27s_equation.svg
  article: en:Pell's equation
  subject: Equazione di Pell e le sue soluzioni
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-18T02:21:06.681Z
---

# La soluzione fondamentale di Pell viene dalle frazioni continue

L'equazione di Pell, x² − n y² = 1 con n intero positivo non quadrato e x, y interi, ha una soluzione positiva minima, detta fondamentale. Per trovarla si scrive la radice di n come frazione continua (scrittura di un numero a frazioni annidate) regolare, cioè con tutti i numeratori uguali a 1, e si osserva che i suoi coefficienti si ripetono con un certo periodo r. Detti h/k i convergenti (le frazioni troncate della frazione continua, contati da 0), la soluzione fondamentale è la coppia (h_j, k_j), con j = r − 1 se r è pari e j = 2r − 1 se r è dispari. ==La periodicità della frazione continua decide dove cercare la soluzione.==
