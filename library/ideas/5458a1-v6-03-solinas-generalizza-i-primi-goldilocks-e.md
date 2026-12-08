---
id: 5458a1-v6-03-solinas-generalizza-i-primi-goldilocks-e
lang: it
kind: concetto
context: I primi di Solinas, in generalizzazione
topics:
  - matematica
  - tecnologia
subtopics:
  - teoria-dei-numeri
  - privacy-sicurezza
source:
  id: 5458a1574deb
  lang: en
  title: Goldilocks and Solinas Primes
  author: John
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/07/goldilocks-solinas/
anchor: Goldilocks primes are a special case of Solinas primes
anchor_check: exact
quiz:
  q: Nella famiglia dei primi di Solinas, che cosa rende un primo adatto ad accelerare l'aritmetica modulare?
  a: Essere della forma f(2^m) con f polinomio di grado basso e coefficienti piccoli, tipicamente −1, 0 o 1.
deep: "Che cosa significhi «grado basso» o «coefficiente piccolo» dipende più dalla pratica informatica che dalla matematica pura: basso è abbastanza basso da rendere accettabile l'efficienza dell'aritmetica su quel primo. Il polinomio può anche non essere di grado basso ma essere rado, cioè con pochi termini non nulli: è il caso del campo di base di P-384, un polinomio di dodicesimo grado valutato in 2^32."
image_subjects:
  - en:Solinas prime
  - en:Mersenne prime
image_miss: "voce senza immagine libera: en:Solinas prime · voce senza immagine libera: en:Mersenne prime, e voce senza immagine libera: it:Numero primo di Mersenne"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-08T13:22:50.973Z
---

# Solinas generalizza i primi Goldilocks e Mersenne

I primi Goldilocks sono un caso particolare dei primi di Solinas, cioè primi della forma f(2^m), dove f è un polinomio di grado basso con coefficienti piccoli. Anche i primi di Mersenne rientrano in questa famiglia. Anche questi primi permettono trucchi per accelerare l'aritmetica modulare. I coefficienti, di solito compresi tra −1, 0 e 1, sono scelti perché rendono le implementazioni più efficienti.
