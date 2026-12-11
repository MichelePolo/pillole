---
id: 6d3d9d-v6-01-il-gradiente-misura-come-cambiano-i
lang: it
kind: concetto
context: Lilian Weng, sul gradiente delle immagini
topics:
  - tecnologia
  - matematica
subtopics:
  - ai-e-lavoro
  - altro
source:
  id: 6d3d9dca0d80
  lang: en
  title: "Object Detection for Dummies Part 1: Gradient Vector, HOG, and SS"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-10-29-object-recognition-part-1/
anchor: the direction of colors changing from one extreme to the other
anchor_check: exact
quiz:
  q: Nell'elaborazione delle immagini, che cosa misura il gradiente di un pixel?
  a: La direzione e l'intensità con cui i colori cambiano intorno a quel pixel, confrontando i vicini su x e y.
deep: Il calcolo non si fa pixel per pixel ma come convoluzione dell'intera immagine con un piccolo kernel. I kernel Sobel e Prewitt danno più peso o usano più vicini, rendendo il risultato più liscio. Il gradiente è la base di molti metodi di riconoscimento degli oggetti, perché i contorni degli oggetti sono proprio le zone in cui i colori cambiano bruscamente.
image_subjects:
  - en:Image gradient
  - en:Gradient
image:
  key: 2a5af0478205a502894198a9.webp
  w: 800
  h: 399
  credit: Finallymadeanaccount
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Gradient3.svg
  article: en:Image gradient
  subject: Gradiente di un'immagine
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T18:19:23.767Z
---

# Il gradiente misura come cambiano i colori

Nelle immagini il gradiente indica in quale direzione i colori passano da un estremo all'altro, per esempio dal nero al bianco. Per ogni pixel si confrontano i vicini a sinistra e a destra e quelli sopra e sotto, ottenendo due differenze: una sull'asse x e una sull'asse y. Dalle due componenti si ricavano due proprietà: la magnitudo, cioè quanto è forte il cambiamento, e la direzione, cioè verso dove avviene. ==Un bordo netto è dove il gradiente è grande==, mentre le zone di colore uniforme hanno gradiente vicino a zero.
