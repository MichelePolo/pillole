---
id: 79eed7-v3-04-un-problema-np-completo-racchiude-tutti
lang: it
kind: concetto
topics:
  - matematica
  - tecnologia
subtopics:
  - teoria-dei-numeri
  - architettura-software
source:
  id: 79eed7982051
  lang: it
  title: L'Exponential Time Hypothesis è falsa - Maddmaths!
  author: AILAxMaddMaths!
  site: maddmaths.simai.eu
  url: https://maddmaths.simai.eu/ailaxmaddmaths/lexponential-time-hypothesis-e-falsa/
anchor: Se 3-SAT o un qualunque problema NP-completo ha un algoritmo efficiente, allora tutti i problemi NP hanno algoritmi efficienti.
anchor_check: near
quiz:
  q: Perché trovare un algoritmo efficiente per un solo problema NP-completo avrebbe conseguenze su tutta la classe NP?
  a: Perché ogni problema di NP può essere tradotto efficientemente in un problema NP-completo, quindi un algoritmo veloce per uno di essi vale per tutti.
image_subjects:
  - it:NP-completo
  - en:NP-completeness
deep: "Un problema NP-completo funziona come una porta d'accesso a tutta la classe: ogni problema di NP si traduce in lui in modo efficiente. Da questo segue che un solo algoritmo veloce per uno di essi darebbe un metodo veloce per tutti gli altri. Il peso attribuito a 3-SAT deriva proprio da questo, non da una sua particolarità interna. La forza del legame sta nelle traduzioni, che conservano la struttura del problema e permettono di trasferire un risultato da un caso all'altro."
deep_from: idea
image:
  key: 92e8a579d36a4ab2944485e2.webp
  w: 800
  h: 500
  credit: Behnam Esfahbod
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:P_np_np-complete_np-hard.svg
  article: it:NP-completo
  bg: "#ffffff"
  subject: Classi P, NP, NP-completi e NP-difficili
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-24T12:37:02.263Z
---

# Un problema NP-completo racchiude tutti quelli di NP

I problemi NP-completi sono i più difficili della classe NP: ogni problema di NP può essere tradotto efficientemente in essi. Se uno solo di questi avesse un algoritmo efficiente, ne avrebbero uno tutti i problemi di NP. Per questo motivo la ricerca di un algoritmo veloce per 3-SAT è così centrale: un successo su un solo problema si estenderebbe a tutta la classe. Il legame tra un problema e l'altro passa attraverso traduzioni che preservano la struttura del problema.
