---
id: b94680-v6-01-proporre-regioni-prima-di-classificarle
lang: it
kind: metodo
context: Girshick et al., le R-CNN
topics:
  - ai
  - tecnologia
subtopics:
  - altro
source:
  id: b9468080b799
  lang: en
  title: "Object Detection for Dummies Part 3: R-CNN Family"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-12-31-object-recognition-part-3/
anchor: it identifies a manageable number of bounding-box object region candidates
anchor_check: exact
quiz:
  q: Nelle R-CNN, perché si individuano prima le regioni candidate e solo dopo si classificano?
  a: Perché la ricerca delle zone che potrebbero contenere un oggetto viene separata dal giudizio sul loro contenuto, così la rete analizza solo regioni promettenti.
deep: "Il limite emerge proprio da questa separazione: ogni regione viene elaborata dalla rete in modo indipendente, quindi per un'immagine si fanno duemila passaggi completi. Le regioni si sovrappongono molto tra loro, e questo lavoro ripetuto è la ragione per cui il metodo risulta lento sia in addestramento sia in uso."
image_subjects:
  - en:Region-based convolutional neural networks
  - it:Rete neurale convoluzionale
  - en:Object detection
image:
  key: 574d7abc567431d0abe0bca0.webp
  w: 800
  h: 514
  credit: (MTheiler)
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Detected-with-YOLO--Schreibtisch-mit-Objekten.jpg
  article: en:Object detection
  subject: Rilevamento di oggetti su una scrivania
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T16:58:09.386Z
---

# Proporre regioni prima di classificarle

R-CNN divide il problema del riconoscimento in due passi. Prima un algoritmo di selective search individua circa duemila regioni candidate per immagine, di dimensioni diverse, che potrebbero contenere un oggetto. Poi una rete convoluzionale estrae le caratteristiche di ciascuna regione, deformata a una dimensione fissa, e su queste caratteristiche dei classificatori SVM, uno per classe, decidono che cosa contiene. Il principio è separare la ricerca delle zone promettenti dal giudizio su ciò che contengono, così la rete lavora solo dove serve.
