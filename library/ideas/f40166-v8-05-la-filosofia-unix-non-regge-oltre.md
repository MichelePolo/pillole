---
id: f40166-v8-05-la-filosofia-unix-non-regge-oltre
lang: it
kind: concetto
context: Dan Luu, la filosofia Unix e la scala
topics:
  - tecnologia
subtopics:
  - architettura-software
  - storia-informatica
source:
  id: f40166e31d07
  lang: en
  title: The growth of command line options, 1979-Present
  site: danluu.com
  url: https://danluu.com/cli-complexity/
anchor: the philosophy made the mess we're in inevitable
anchor_check: exact
quiz:
  q: Perché, secondo Dan Luu, la filosofia Unix porta inevitabilmente a strumenti incoerenti?
  a: Perché funziona solo con una squadra piccola e una cultura condivisa; con molti autori ognuno interpreta in modo diverso «semplicità» e «fare una cosa sola».
deep: "Luu porta l'esempio dei terminali: chi ha scritto una nuova shell e un nuovo terminale, come Jesse Luehrs, nota che il modello Unix non separa bene interfaccia e implementazione, e questo ostacola un terminale moderno. Aggiunge che cambiare distribuzione Linux, o passare a BSD, Solaris o AIX, impone di tenere a mente ancora più incoerenze."
image_subjects:
  - en:Unix philosophy
  - en:Douglas McIlroy
  - en:Unix
image:
  key: 284c73e7e4af6b034135c0ff.webp
  w: 407
  h: 564
  credit: Denise Panyik-Dale
  license: CC BY 2.0
  page: https://commons.wikimedia.org/wiki/File:Douglas_McIlroy.jpeg
  article: en:Douglas McIlroy
  subject: Douglas McIlroy
  focus:
    x: 0.52
    y: 0.42
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-13T02:20:19.323Z
---

# La filosofia Unix non regge oltre una piccola squadra

Secondo Dan Luu, McIlroy attribuisce il problema a una mancanza di riflessione: i vecchi esperti, riuniti nella stessa stanza, avrebbero pensato più a lungo fino a trovare strumenti coerenti. Ma quella filosofia non poteva scalare: funziona solo con una squadra piccola, con una cultura condivisa, che può sedersi nella stessa stanza. Se chiunque può scrivere uno strumento e l'unica guida è la «filosofia Unix», ciascuno darà un senso diverso a «semplicità» e a «fare una cosa sola», e l'incoerenza prolifera. ==Secondo Luu il disordine era inevitabile==, e l'insieme di shell e strumenti *nix produce più complessità accidentale di linguaggi derisi come PHP o JavaScript.
