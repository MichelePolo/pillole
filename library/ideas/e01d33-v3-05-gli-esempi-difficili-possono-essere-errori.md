---
id: e01d33-v3-05-gli-esempi-difficili-possono-essere-errori
lang: it
kind: concetto
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: e01d339bfba6
  lang: en
  title: Thinking about High-Quality Human Data
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2024-02-05-human-data-quality/
anchor: we should not consider all hard-to-learn samples to be incorrect
anchor_check: exact
quiz:
  q: Perché un esempio difficile da apprendere non va sempre eliminato?
  a: Perché gli esempi difficili possono essere ambigui o informativi, e aiutare il modello a generalizzare, invece di essere solo etichette errate.
warnings:
  - corpo di 54 parole (60-120)
image_subjects:
  - en:Overfitting
  - it:Apprendimento automatico
  - en:Out-of-distribution generalization
deep: "Un esempio che il modello impara con fatica e con poca sicurezza può nascondere un'etichetta sbagliata, ma anche un caso raro e ambiguo, che la rete non riesce a incasellare subito. Il criterio della difficoltà non basta quindi da solo a separare il rumore dall'informazione: serve capire se il dato resta isolato o se rientra in una regolarità più ampia che il modello deve imparare."
deep_from: idea
image:
  key: aacc4ec89db228f5e59b59fe.webp
  w: 800
  h: 800
  credit: Chabacano
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Overfitting.svg
  article: en:Overfitting
  bg: "#ffffff"
  subject: Schema di overfitting
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-05T09:37:00.785Z
---

# Gli esempi difficili possono essere errori o informazioni utili

Monitorare come cambia la predizione di un modello durante l'addestramento aiuta a individuare dati sospetti. Gli esempi appresi con difficoltà e con bassa confidenza hanno più probabilità di avere etichette sbagliate, ma non vanno scartati automaticamente. Secondo l'autore, anche gli esempi ambigui e difficili possono essere molto informativi e aiutare la generalizzazione fuori distribuzione.
