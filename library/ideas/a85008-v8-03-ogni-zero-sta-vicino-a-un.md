---
id: a85008-v8-03-ogni-zero-sta-vicino-a-un
lang: it
kind: dato
context: "Teng Zhang, la congettura di Borcea"
topics:
  - matematica
subtopics:
  - teoria-dei-numeri
  - probabilita-statistica
source:
  id: a85008435eff
  lang: en
  title: Connecting statistics and complex analysis
  author: "John D. Cook"
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/19/r-variance/
anchor: Then for every zero a of p, there exists a critical point ζ of p such that |a − ζ| ≤ σr(p).
anchor_check: exact
quiz:
  q: "Che cosa garantisce il teorema di Zhang per ogni zero di un polinomio complesso?"
  a: "Che esiste un punto critico a distanza non superiore alla r-varianza."
deep: "Zhang ha dimostrato il caso r = 1. Gli altri ne seguono, perché la r-varianza non diminuisce al crescere di r: se la distanza è limitata dalla 1-varianza, lo è a maggior ragione da tutte le altre."
image_subjects:
  - en:Gauss–Lucas theorem
  - it:Punto critico
image_miss: "formato non gestito (video/webm): Gauss_Lucas_Theorem_animation.webm · pagina di disambiguazione: it:Punto critico"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-26T02:20:16.048Z
---

# La dispersione degli zeri limita la distanza dai punti critici di un polinomio

Gli zeri di un polinomio sono i valori in cui si annulla; i punti critici sono gli zeri della sua derivata. La r-varianza misura quanto gli zeri sono sparpagliati: per r = 2 è proporzionale alla deviazione standard. Teng Zhang ha dimostrato la congettura di Borcea, che riguarda i polinomi complessi di grado almeno 2. ==Per ogni zero esiste un punto critico a distanza non superiore alla r-varianza del polinomio, per qualunque r tra 1 e infinito.==
