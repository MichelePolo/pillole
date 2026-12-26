---
id: 45a6ab-v8-03-l-ipotesi-del-tempo-esponenziale-sosteneva
lang: it
kind: concetto
context: L'ipotesi del tempo esponenziale (ETH)
topics:
  - matematica
subtopics:
  - logica-fondamenti
source:
  id: 45a6ab484b57
  lang: en
  title: Disproof of a Flagship Hypothesis Leaves Computer Scientists Reeling
  author: Erica Klarreich
  site: Quanta Magazine
  url: https://www.quantamagazine.org/disproof-of-a-flagship-hypothesis-leaves-computer-scientists-reeling-20261221/
anchor: ETH states that no 3SAT algorithm runs in less than exponential time.
anchor_check: exact
quiz:
  q: Che cosa afferma l'ipotesi del tempo esponenziale (ETH) a proposito di 3SAT?
  a: Che nessun algoritmo per 3SAT è subesponenziale, cioè più veloce di un tempo esponenziale.
deep: "La strategia più semplice è provare ogni configurazione: con n interruttori sono 2 elevato a n casi, e già con 300 interruttori il numero supera quello stimato degli atomi nell'universo osservabile. I miglioramenti ottenuti nel tempo hanno portato a un algoritmo generale di circa 1,307 elevato a n, ancora esponenziale. Un tempo subesponenziale starebbe invece tra esponenziale e polinomiale (tempo che cresce come una potenza fissa della dimensione), per esempio 2 elevato alla radice di n."
image_subjects:
  - en:Exponential time hypothesis
  - en:Boolean satisfiability problem
  - en:P versus NP problem
image:
  key: 9d5c7cb7bdd7d605290ede5a.webp
  w: 800
  h: 493
  credit: Booyabazooka
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Complexity_classes.svg
  article: it:Classi di complessità P e NP
  subject: Diagramma delle classi P e NP
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-22T02:20:24.657Z
---

# L'ipotesi del tempo esponenziale sosteneva centinaia di risultati

Alla fine degli anni Novanta Russell Impagliazzo, Ramamohan Paturi e Francis Zane formularono l'ipotesi del tempo esponenziale (ETH): nessun algoritmo per 3SAT, il problema di soddisfare un insieme di regole logiche, gira in meno di un tempo esponenziale, cioè uno in cui la dimensione del problema sta all'esponente. Nessuno sapeva dimostrarla, ma nessuno trovava algoritmi subesponenziali. Poiché 3SAT si collega a moltissimi problemi, ==ETH è diventata un pilastro==: in un quarto di secolo sono stati dimostrati centinaia, forse migliaia di risultati del tipo «se 3SAT è difficile quanto dice ETH, lo è anche quest'altro problema».
