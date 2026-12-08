---
id: 1f6345-v6-03-il-prodotto-di-matrici-e-composizione
lang: it
kind: concetto
context: Matrici come applicazioni lineari
topics:
  - matematica
subtopics:
  - geometria-topologia
source:
  id: 1f63452b9038
  lang: it
  title: Come moltiplicare matrici (con l'aiuto dell'IA) - Maddmaths!
  author: Alberto Saracco
  site: maddmaths.simai.eu
  url: https://maddmaths.simai.eu/ricerca/mathai/come-moltiplicare-matrici-con-laiuto-dellia/
anchor: la composizione di funzioni corrisponde al prodotto di matrici
anchor_check: exact
quiz:
  q: Nel prodotto righe per colonne, che cosa rappresenta la matrice risultante rispetto alle due di partenza?
  a: È la trasformazione lineare ottenuta applicando in successione le due trasformazioni, cioè la loro composizione.
deep: "Il confronto con il prodotto elemento per elemento chiarisce la questione: anche quello si può fare, ma non descrive la composizione di trasformazioni. Un esempio concreto: ruotare un piano e poi allungarlo equivale a un'unica trasformazione, la cui matrice è il prodotto delle due matrici. Il costo del calcolo, di cui si occupa il resto dell'articolo, nasce da una regola che ha un senso preciso."
image_subjects:
  - it:Matrice (matematica)
  - en:Matrix (mathematics)
  - it:Applicazione lineare
image:
  key: 8bf7ff1e7ba2e019549b39f6.webp
  w: 800
  h: 560
  credit: "Matrix.svg: Lakeworks Matrica.svg: Marozols derivative work: Dom De Felice"
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Matrix_-_it.svg
  article: it:Matrice
  subject: Nomenclatura delle matrici
  bg: "#ffffff"
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-08T13:22:50.969Z
---

# Il prodotto di matrici è composizione di funzioni

Le matrici si moltiplicano riga per colonna, e questa regola non è arbitraria. Una matrice m per n si può leggere come un'applicazione lineare da R^n a R^m, cioè come un modo di trasformare vettori. In questa lettura, eseguire una trasformazione e poi un'altra corrisponde esattamente a moltiplicare le due matrici. Per questo il prodotto righe per colonne è detto naturale: è la conseguenza del significato geometrico delle matrici.
