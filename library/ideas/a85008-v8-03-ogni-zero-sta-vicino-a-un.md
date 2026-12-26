---
id: a85008-v8-03-ogni-zero-sta-vicino-a-un
lang: it
kind: dato
context: Borcea, la congettura sulla r-varianza
topics:
  - matematica
subtopics:
  - teoria-dei-numeri
  - probabilita-statistica
source:
  id: a85008435eff
  lang: en
  title: Connecting statistics and complex analysis
  author: John
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/19/r-variance/
anchor: Then for every zero a of p, there exists a critical point ζ of p such that |a − ζ| ≤ σr(p).
anchor_check: exact
quiz:
  q: Che cosa afferma il teorema di Zhang sulla r-varianza di un polinomio complesso rispetto ai suoi punti critici?
  a: Per ogni zero del polinomio esiste un punto critico a distanza non superiore alla r-varianza del polinomio.
deep: Basta il caso r = 1 perché la r-varianza non diminuisce all'aumentare di r. Se la disuguaglianza vale con la 1-varianza, che è la più piccola, vale a maggior ragione con tutte le altre, fino a r = ∞.
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - en:Gauss–Lucas theorem
  - it:Punto critico
image_miss: "formato non gestito (video/webm): Gauss_Lucas_Theorem_animation.webm · pagina di disambiguazione: it:Punto critico"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-26T02:20:16.048Z
---

# Ogni zero sta vicino a un punto critico, entro la varianza

Zhang ha dimostrato la congettura di Borcea sulla r-varianza. Dato un polinomio complesso p di grado n ≥ 2 e un r tra 1 e ∞, per ogni zero a di p esiste un punto critico ζ, cioè uno zero della derivata, tale che la distanza |a − ζ| non supera la r-varianza di p (la dispersione degli zeri misurata con la norma r). In altre parole, i punti critici non possono stare lontani dagli zeri più della dispersione degli zeri stessa. ==La dispersione statistica degli zeri limita la distanza tra zeri e punti critici.== La dimostrazione tratta il caso r = 1, poi le altre ne seguono.
