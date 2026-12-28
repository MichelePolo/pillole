---
id: 1cef28-v8-02-le-soluzioni-di-pell-si-ottengono
lang: it
kind: concetto
context: "L'equazione di Pell e i polinomi di Chebyshev"
topics:
  - matematica
subtopics:
  - teoria-dei-numeri
source:
  id: 1cef2892b407
  lang: en
  title: Pell’s equation and Chebyshev’s polynomials
  author: "John D. Cook"
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/17/pell-chebyshev/
anchor: xk = Tk(x1) yk = y1 Uk − 1(x1)
anchor_check: exact
quiz:
  q: "Da quale soluzione dell'equazione di Pell si ricavano tutte le altre con i polinomi di Chebyshev?"
  a: "Dalla soluzione fondamentale, la più piccola positiva."
deep: "Si chiama equazione di Pell, ma ha una storia lunga: se ne occuparono Fermat, Brahmagupta nel VII secolo, Diofanto nel III e matematici greci intorno al 400 a.C. Per n = 41, T_2(2049) = 8.396.801 e 320 × U_1(2049) = 1.311.360: è la seconda soluzione, la stessa che si ottiene con la formula ricorsiva usata di solito."
image_subjects:
  - en:Chebyshev polynomials
  - en:Pell's equation
  - en:Chebyshev polynomials of the first kind
image:
  key: 29b9d5fac63637b609783019.webp
  w: 800
  h: 537
  credit: Glosser.ca
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Chebyshev_Polynomials_of_the_First_Kind.svg
  article: en:Chebyshev polynomials
  subject: Primi cinque polinomi di Čebyšëv di prima specie
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-18T02:21:06.682Z
---

# Le soluzioni dell'equazione di Pell sono valori dei polinomi di Chebyshev

L'equazione di Pell chiede gli interi x e y per cui x² − n y² = 1, con n intero positivo che non sia un quadrato. La soluzione positiva più piccola, detta fondamentale, si trova con le frazioni continue, frazioni annidate una dentro l'altra: per n = 41 è x = 2049, y = 320. Da questa si ricavano tutte le altre usando i polinomi di Chebyshev, due famiglie classiche di polinomi indicate con T e U. ==Il k-esimo valore di x è il polinomio T_k calcolato nella x fondamentale, e il k-esimo valore di y è la y fondamentale moltiplicata per U_(k−1) calcolato nello stesso punto.== Il legame fu pubblicato da Alan Wayne nel 1949 sull'American Mathematical Monthly.
