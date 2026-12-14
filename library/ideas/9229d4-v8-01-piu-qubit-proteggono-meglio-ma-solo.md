---
id: 9229d4-v8-01-piu-qubit-proteggono-meglio-ma-solo
lang: it
kind: concetto
context: La soglia di correzione degli errori quantistici
topics:
  - fisica
  - tecnologia
subtopics:
  - meccanica-quantistica
  - altro
source:
  id: 9229d482da2e
  lang: en
  title: When more qubits mean fewer errors
  author: Mira Varma
  site: Physics World
  url: https://physicsworld.com/a/when-more-qubits-mean-fewer-errors/
anchor: Below this ”error-correction threshold”, the benefits of extra protection outweigh the additional opportunities for errors.
anchor_check: exact
quiz:
  q: Perché nella correzione degli errori quantistici aggiungere qubit fisici non migliora sempre l'affidabilità?
  a: "Perché le operazioni di rilevazione e correzione introducono errori a loro volta: l'aggiunta conviene solo sotto la soglia, cioè se hardware e controllo sono già abbastanza affidabili."
deep: "Nell'esperimento di Quantinuum sul processore Helios-1, i cui qubit sono ioni di bario tenuti sospesi da campi elettrici, si sono confrontate disposizioni con 13, 37 e 73 qubit fisici, compresi quelli usati per controllare gli errori. Ciascuna proteggeva un solo qubit logico: lo scopo non era immagazzinare più informazione, ma proteggere meglio la stessa quantità. Al crescere dei qubit gli errori nell'informazione conservata sono scesi di circa un fattore cento, secondo un preprint (un articolo non ancora sottoposto a revisione) pubblicato su arXiv."
image_subjects:
  - en:Quantum error correction
  - en:Qubit
  - en:Quantum computing
image:
  key: b5a04e7622ccc2994a03255f.webp
  w: 800
  h: 500
  credit: Clemens Adolphs
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Simple_qubits.svg
  article: en:Qubit
  subject: Definizione grafica del qubit
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-14T02:21:04.613Z
---

# Più qubit proteggono meglio, ma solo sotto la soglia

La correzione degli errori quantistici usa più qubit fisici (unità di informazione quantistica realizzate negli elementi reali del processore) per conservare una sola unità di informazione, detta qubit logico, che può essere recuperata anche quando alcune delle sue componenti sbagliano. Il problema è che le operazioni necessarie a rilevare e correggere gli errori ne introducono a loro volta. Aggiungere qubit conviene perciò solo se l'hardware e il controllo degli errori sono già abbastanza affidabili. ==Sotto la cosiddetta soglia di correzione degli errori, i vantaggi della protezione supplementare superano le nuove occasioni di sbagliare.==
