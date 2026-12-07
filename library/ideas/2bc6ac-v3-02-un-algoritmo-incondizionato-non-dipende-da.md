---
id: 2bc6ac-v3-02-un-algoritmo-incondizionato-non-dipende-da
lang: it
kind: concetto
topics:
  - matematica
subtopics:
  - teoria-dei-numeri
  - logica-fondamenti
source:
  id: 2bc6ac828588
  lang: en
  title: Las Vegas, Monte Carlo, and Integer Factorization
  author: John D. Cook
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/11/26/las-vegas-monte-carlo/
anchor: The analysis of the new algorithm does not depend on any unproven assumptions.
anchor_check: exact
quiz:
  q: Che cosa significa che un algoritmo è incondizionato?
  a: Che la sua analisi di prestazione non dipende da alcuna ipotesi non dimostrata.
image_subjects:
  - it:Ipotesi di Riemann
  - it:Teoria dei numeri
image_miss: "tolta in revisione: illeggibile in una card"
deep: Un risultato incondizionato non lascia parti del ragionamento appese a ipotesi future. Se una dimostrazione poggia su una congettura, la sua validità resta sospesa finché quella non viene provata, come è accaduto con l'ipotesi di Riemann generalizzata. Chi usa un algoritmo condizionato accetta quindi un rischio logico che il risultato non mostra. Un algoritmo incondizionato, anche se più lento, offre una garanzia che non dipende da ciò che si crede vero.
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-27T10:59:27.068Z
---

# Un algoritmo incondizionato non dipende da congetture

Un risultato si dice incondizionato quando la sua analisi non si appoggia a ipotesi non dimostrate. Il caso storico è l'ipotesi di Riemann generalizzata, da cui molti teoremi di teoria dei numeri dipendevano prima che fosse dimostrata. Secondo la fonte, i fattorizzatori più veloci oggi restano condizionati ad altre congetture ampiamente credute ma non provate. Un risultato incondizionato garantisce quindi una prestazione dimostrata, anche se può essere più lento di quelli condizionati.
