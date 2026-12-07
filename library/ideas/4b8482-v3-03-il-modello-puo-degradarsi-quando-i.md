---
id: 4b8482-v3-03-il-modello-puo-degradarsi-quando-i
lang: it
kind: concetto
topics:
  - ai
subtopics:
  - modelli-linguistici
  - sicurezza-allineamento
source:
  id: 4b8482e1914a
  lang: en
  title: Salmon in the Loop
  author: Kevin McCraney
  site: The Gradient
  url: https://thegradient.pub/salmon-in-the-loop/
anchor: the risk of model drift, in which the model's performance degrades over time as the underlying data distribution changes
anchor_check: exact
quiz:
  q: Che cos'è il model drift e perché è rilevante in un sistema di conteggio automatico?
  a: È il degrado delle prestazioni del modello nel tempo, causato dal cambiamento della distribuzione dei dati, e nei settori regolamentati può avere conseguenze significative.
image_subjects:
  - en:Concept drift
  - en:Machine learning
  - en:Statistical classification
deep: "Un modello non invecchia da solo: resta uguale mentre il mondo che misura cambia, come la chiarezza dell'acqua o la composizione delle migrazioni. Dove le soglie sono fissate per legge, uno scarto piccolo nelle prestazioni può produrre effetti concreti. Per questo il controllo non si esaurisce con la consegna del sistema, ma accompagna ogni fase del suo uso."
deep_from: idea
image:
  key: 4b8c67fa76dbc2341d0e9713.webp
  w: 800
  h: 800
  credit: Thetawave di Wikipedia in tedesco
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Klassierung.svg
  article: it:Classificazione statistica
  bg: "#ffffff"
  subject: Schema di classificazione statistica
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-07T08:54:21.305Z
---

# Il modello può degradarsi quando i dati cambiano

Un classificatore addestrato su dati raccolti in una sola stagione può perdere accuratezza quando cambiano le condizioni, come la chiarezza dell'acqua o la composizione delle migrazioni. Questo fenomeno, detto model drift, è particolarmente pericoloso in ambiti regolamentati, dove anche piccole variazioni di prestazione possono avere conseguenze rilevanti. Secondo l'autore, il monitoraggio continuo è quindi parte integrante del ciclo di vita del sistema e non un passaggio finale.
