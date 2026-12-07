---
id: c5f2c4-v3-01-p-e-np-distinguono-problemi-facili
lang: it
kind: concetto
topics:
  - matematica
  - tecnologia
subtopics:
  - logica-fondamenti
  - architettura-software
source:
  id: c5f2c46b813c
  lang: it
  title: Super Mario è (computazionalmente) difficile - Maddmaths!
  author: Massimo Martone
  site: maddmaths.simai.eu
  url: https://maddmaths.simai.eu/comunicare/radice-pop/super-mario-e-computazionalmente-difficile/
anchor: "Nota bene: P è contenuto in NP"
anchor_check: exact
quiz:
  q: Perché ogni problema in P appartiene anche a NP?
  a: Perché chi sa trovare una soluzione in tempi rapidi sa anche verificarla altrettanto rapidamente.
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - en:P versus NP problem
  - en:Computational complexity theory
deep: La differenza tra cercare e controllare è ciò che rende la distinzione concreta. Chi riceve una soluzione già pronta può verificarla in poco tempo, anche quando trovarla richiederebbe un lavoro enorme. Se ogni problema facile da controllare fosse anche facile da risolvere, le due classi coinciderebbero e il confine che oggi organizza la ricerca cadrebbe, cambiando il modo in cui si misura la difficoltà.
deep_from: idea
image:
  key: 9d5c7cb7bdd7d605290ede5a.webp
  w: 800
  h: 493
  credit: Booyabazooka
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Complexity_classes.svg
  article: it:Classi di complessità P e NP
  bg: "#ffffff"
  subject: Diagramma delle classi P e NP
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-23T10:53:54.644Z
---

# P e NP distinguono problemi facili da risolvere e da verificare

La classe P raccoglie i problemi risolvibili in tempi ragionevoli, mentre la classe NP raccoglie quelli che, pur difficili da risolvere da zero, diventano semplici da controllare quando qualcuno fornisce una soluzione. Ogni problema in P è anche in NP, perché chi sa trovare una soluzione in fretta sa anche verificarla. ==Il grande interrogativo è se esistano problemi in NP molto più difficili da risolvere che da verificare==, ed è questa domanda a rendere la distinzione il centro della ricerca in informatica teorica.
