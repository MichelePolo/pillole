---
id: 1cef28-v8-02-le-soluzioni-di-pell-si-ottengono
lang: it
kind: concetto
context: John D. Cook, le soluzioni di Pell e Chebyshev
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
anchor: xk = Tk(x1) yk = y1 Uk − 1(x1)
anchor_check: exact
quiz:
  q: Che legame c'è tra le soluzioni dell'equazione di Pell e i polinomi di Chebyshev?
  a: Ogni x delle soluzioni è il polinomio T_k valutato nella x della soluzione fondamentale, ogni y è y1 per U_(k−1) valutato nella stessa x.
deep: "In alternativa si usa la ricorrenza x(k+1) = x1·xk + n·y1·yk, y(k+1) = x1·yk + y1·xk. Per x² − 41 y² = 1, con (2049, 320), si ottiene (8396801, 1311360) e poi (34410088449, 5373952960). Gli stessi numeri escono dai polinomi: T2(2049) = 8396801 e 320·U1(2049) = 1311360, verificati in Python."
warnings:
  - occhiello di 9 parole (avviso oltre 8)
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

# Le soluzioni di Pell si ottengono dai polinomi di Chebyshev

Dalla soluzione fondamentale (quella positiva minima) (x1, y1) dell'equazione di Pell si ricavano tutte le altre soluzioni positive, e il legame con i polinomi di Chebyshev (famiglie di polinomi indicizzate da k) lo mostra in forma chiusa. Il k-esimo valore di x è il polinomio di Chebyshev di prima specie T_k calcolato in x1; il k-esimo valore di y è y1 moltiplicato per il polinomio di seconda specie U_(k−1) calcolato in x1. ==Le soluzioni successive sono dunque valori di polinomi nella soluzione fondamentale.== Il risultato compare in un articolo di Alan Wayne del 1949 sull'American Mathematical Monthly.
