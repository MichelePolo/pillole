---
id: 1f6345-v6-01-strassen-riduce-le-moltiplicazioni-da-otto
lang: it
kind: metodo
context: Strassen, prodotto di matrici 2x2 (1969)
topics:
  - matematica
subtopics:
  - altro
source:
  id: 1f63452b9038
  lang: it
  title: Come moltiplicare matrici (con l'aiuto dell'IA) - Maddmaths!
  author: Alberto Saracco
  site: maddmaths.simai.eu
  url: https://maddmaths.simai.eu/ricerca/mathai/come-moltiplicare-matrici-con-laiuto-dellia/
anchor: Il metodo classico di moltiplicazione di matrici due per due coinvolge 8 moltiplicazioni
anchor_check: exact
quiz:
  q: Nel metodo di Strassen per matrici due per due, che cosa cambia rispetto al calcolo classico?
  a: Le moltiplicazioni scendono da otto a sette, mentre le addizioni e sottrazioni aumentano molto.
deep: Il guadagno si vede solo nel caso asintotico, cioè per matrici abbastanza grandi da compensare le addizioni in più. Per due matrici due per due le operazioni totali salgono da 12 a 25, quindi il trucco, da solo, non rende più veloce il calcolo di una matrice piccola. Il passaggio ricorsivo ai blocchi è ciò che porta l'esponente a log in base 2 di 7, valore che la fonte indica come circa 2,807.
image_subjects:
  - en:Strassen algorithm
  - it:Volker Strassen
  - en:Volker Strassen
image:
  key: 14b0655c706748fca4cb9c76.webp
  w: 800
  h: 1200
  credit: David Eppstein
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Strassen_Knuth_Prize_lecture.jpg
  article: en:Volker Strassen
  subject: Volker Strassen
  focus:
    x: 0.56
    y: 0.22
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-08T13:22:50.967Z
---

# Strassen riduce le moltiplicazioni da otto a sette

Il metodo classico per moltiplicare due matrici due per due richiede otto moltiplicazioni. Nel 1969 Volker Strassen mostrò che bastano sette, al prezzo di molte più addizioni e sottrazioni: diciotto invece delle quattro del metodo classico. Applicando la stessa idea ricorsivamente ai blocchi di matrici più grandi, il costo cresce con un esponente di circa 2,807 invece di 3. Il risparmio di moltiplicazioni si paga quindi con più somme, e nel conto finale contano entrambe.
