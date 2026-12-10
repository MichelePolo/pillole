---
id: b94680-v6-02-condividere-il-calcolo-accelera-il-riconoscimento
lang: it
kind: concetto
context: Girshick, Fast R-CNN
topics:
  - ai
  - tecnologia
subtopics:
  - architettura-software
source:
  id: b9468080b799
  lang: en
  title: "Object Detection for Dummies Part 3: R-CNN Family"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-12-31-object-recognition-part-3/
anchor: aggregates them into one CNN forward pass over the entire image
anchor_check: exact
quiz:
  q: Che cosa cambia in Fast R-CNN rispetto a R-CNN per quanto riguarda il calcolo delle caratteristiche?
  a: Una sola passata della rete sull'intera immagine, con la mappa di caratteristiche condivisa tra tutte le regioni candidate.
deep: "Il guadagno è grande ma non radicale: la selective search continua a girare fuori dalla rete, e in Fast R-CNN il tempo di generazione delle proposte domina spesso il totale. Il successivo Faster R-CNN nasce proprio per eliminare questo passaggio esterno."
image_subjects:
  - en:Fast R-CNN
  - en:R-CNN
  - en:Object detection
image_miss: "voce inesistente: en:Fast R-CNN · voce senza immagine libera: en:Region-based convolutional neural network · en:Object detection: immagine già usata da un'idea della stessa fonte"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T16:58:09.387Z
---

# Condividere il calcolo accelera il riconoscimento

Fast R-CNN elabora l'intera immagine con una sola passata della rete convoluzionale. Tutte le regioni candidate condividono la stessa mappa di caratteristiche, che poi alimenta sia il classificatore sia il regressore delle coordinate. Unificando in un unico modello addestrato insieme ciò che prima era separato, il metodo riduce molto il lavoro ripetuto. Il collo di bottiglia che resta è la generazione delle regioni, eseguita da un altro algoritmo.
