---
id: 6eefa5-v8-03-la-storia-dei-salti-permette-di
lang: it
kind: concetto
context: Dan Luu, i predittori a due livelli
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 6eefa59cd00d
  lang: en
  title: Branch prediction
  site: danluu.com
  url: https://danluu.com/branch-prediction/
anchor: we’ll store the history of the most recent branches as well as a table of predictions.
anchor_check: exact
quiz:
  q: Che cosa permette ai predittori a due livelli di riconoscere i cicli brevi, che un semplice contatore per salto non coglie?
  a: "La cronologia degli ultimi esiti, usata per indicizzare la tabella delle previsioni: a ogni schema ripetuto corrisponde una previsione specifica."
deep: "La cronologia globale serve anche per salti correlati: se il primo controllo (x > 0) o il secondo (y > 0) non è preso, il terzo (x * y > 0) non può esserlo. Un contatore per singolo salto non vede questo legame. Tenere cronologie locali costa però una tabella di storie separate, e il guadagno è piccolo."
image_subjects:
  - en:Branch predictor
  - it:Pipeline (informatica)
  - en:Central processing unit
image:
  key: 00602703c8471284057dfedf.webp
  w: 800
  h: 896
  credit: Pstrahl
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Intel_i9-14900KF_CPU.jpg
  article: en:Central processing unit
  subject: Intel Core i9 14900KF
  bg: "#e2e3e3"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-25T02:20:03.888Z
---

# La storia dei salti permette di riconoscere schemi ripetuti

Un ciclo che gira tre volte produce la sequenza di esiti TTTNTTTN (T preso, N non preso). Un contatore legato soltanto all'indirizzo del salto vede solo una tendenza, non il ritmo. I predittori a due livelli aggiungono una cronologia degli ultimi salti e la usano, insieme all'indirizzo, per scegliere la voce della tabella: a ogni cronologia corrisponde così una previsione, e i cicli brevi diventano prevedibili. Se la cronologia è globale, cioè condivisa da tutti i salti, è economica e coglie le correlazioni fra salti diversi, ma viene contaminata dagli altri. Se è locale, ogni salto ha la sua, e la precisione sale appena (94% contro 93%).
