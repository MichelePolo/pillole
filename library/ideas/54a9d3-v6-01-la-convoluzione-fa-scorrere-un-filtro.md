---
id: 54a9d3-v6-01-la-convoluzione-fa-scorrere-un-filtro
lang: it
kind: concetto
context: Lilian Weng, sulla convoluzione nelle CNN
topics:
  - ai
subtopics:
  - altro
source:
  id: 54a9d3380f68
  lang: en
  title: "Object Detection for Dummies Part 2: CNN, DPM and Overfeat"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-12-15-object-recognition-part-2/
anchor: convolution operation slides a predefined kernel
anchor_check: exact
quiz:
  q: Nella convoluzione applicata alle immagini, che cosa fa un kernel mentre scorre sulla matrice dei pixel?
  a: Moltiplica i propri valori per quelli dell'area sottostante, somma i risultati e produce un valore dell'output.
deep: "Il padding aggiunge zeri ai bordi dell'immagine, così il filtro può centrarsi anche sui pixel periferici senza ridurre troppo la dimensione dell'output. Lo stride è il passo con cui il filtro si sposta: uno stride di due dimezza circa ogni dimensione. Con filtri piccoli e riutilizzati, il numero di parametri da apprendere resta basso anche per immagini grandi."
image_subjects:
  - en:Convolution
  - it:Rete neurale convoluzionale
  - en:Convolutional neural network
image:
  key: 31fe95be66d3849c025b9141.webp
  w: 800
  h: 600
  credit: Cmglee
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Comparison_convolution_correlation.svg
  article: en:Convolution
  subject: Confronto tra convoluzione, correlazione e autocorrelazione
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T08:22:36.409Z
---

# La convoluzione fa scorrere un filtro sull'immagine

Una convoluzione fa scorrere un piccolo kernel, detto anche filtro, sopra la matrice dei pixel dell'immagine. In ogni posizione moltiplica i valori del kernel per quelli dell'area sottostante e somma i risultati, producendo una nuova matrice di output. Il kernel è molto più piccolo dell'immagine, e con il padding e lo stride si controlla la dimensione dell'output. ==Il filtro è lo stesso in tutte le posizioni, ed è questo che rende la rete efficiente.== Da qui nasce il nome della famiglia di reti, le reti convoluzionali.
