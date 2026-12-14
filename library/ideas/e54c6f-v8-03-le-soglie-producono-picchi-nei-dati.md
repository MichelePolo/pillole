---
id: e54c6f-v8-03-le-soglie-producono-picchi-nei-dati
lang: it
kind: concetto
context: I p-value nelle riviste di psicologia
topics:
  - psicologia
  - matematica
subtopics:
  - probabilita-statistica
  - bias-cognitivi
source:
  id: e54c6f146e81
  lang: en
  title: Suspicious discontinuities
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/discontinuities/
anchor: Authors of psychology papers are incentivized to produce papers with p values below some threshold, usually 0.05, but sometimes 0.1 or 0.01.
anchor_check: exact
quiz:
  q: Che cosa ha mostrato l'analisi dei p-value di tre riviste di psicologia fatta da Masicampo e colleghi?
  a: Un numero insolitamente alto di articoli con p appena sotto 0,05, compatibile con ritocchi dei risultati o con selezione di ciò che viene inviato o accettato.
deep: L'ingegnere informatico Dan Luu segnala che Head e colleghi (2015) hanno raccolto le prove in diversi campi. Secondo Luu abolire la soglia, come chiede Gelman, ridurrebbe l'incentivo a barare sui p-value, ma ci sono anche altre ragioni per non volere una regola netta che stabilisce se qualcosa è significativo oppure no.
image_subjects:
  - en:P-value
  - en:Statistical significance
  - en:Data dredging
image:
  key: 48deb9af0a6a292b397dddc9.webp
  w: 800
  h: 316
  credit: Tyler Vigen
  license: CC BY 4.0
  page: https://commons.wikimedia.org/wiki/File:Spurious_correlations_-_spelling_bee_spiders.svg
  article: en:Data dredging
  subject: Grafico di una correlazione spuria
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-14T02:21:04.620Z
---

# Le soglie producono picchi nei dati proprio sul limite

Masicampo e colleghi hanno tracciato i p-value (la probabilità di un risultato almeno così estremo se non ci fosse alcun effetto) dei lavori pubblicati in tre riviste di psicologia. Hanno trovato un numero curiosamente alto di articoli con p appena sotto 0,05, la soglia sotto la quale di solito un risultato è detto statisticamente significativo. Le spiegazioni compatibili sono diverse: gli autori ritoccano i risultati per arrivare a 0,05, le riviste accettano più volentieri un lavoro con 0,05 che con 0,055, oppure gli autori non inviano i risultati con 0,055. Andrew Gelman e altri chiedono da anni di abbandonare la significatività statistica e le soglie sui p-value. ==Una regola con un limite netto induce comportamenti che deformano i dati proprio in quel punto.==
