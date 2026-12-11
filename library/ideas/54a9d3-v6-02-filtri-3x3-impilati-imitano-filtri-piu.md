---
id: 54a9d3-v6-02-filtri-3x3-impilati-imitano-filtri-piu
lang: it
kind: metodo
context: Le reti VGG del 2014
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
anchor: The stacking of small filters simulates a larger filter with fewer parameters.
anchor_check: exact
quiz:
  q: Perché la rete VGG impila più filtri 3x3 invece di usarne uno più grande?
  a: Perché lo stesso campo visivo si ottiene con meno parametri, mantenendo la rete più semplice.
deep: Due filtri 3x3 impilati coprono un'area di 5x5 pixel dell'immagine originale, con 18 parametri invece di 25. Ogni strato aggiuntivo introduce anche una non linearità, quindi la rete può apprendere funzioni più complesse a parità di campo visivo. Il limite è che una profondità maggiore aumenta il costo di calcolo e rende più difficile l'addestramento senza accorgimenti.
warnings:
  - corpo di 53 parole (60-120)
image_subjects:
  - en:VGGNet
  - it:Rete neurale convoluzionale
  - en:Convolutional neural network
image:
  key: 19f21a7469d569c5eb855eed.webp
  w: 800
  h: 694
  credit: Zhang, Aston and Lipton, Zachary C. and Li, Mu and Smola, Alexander J.
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:VGG_module_architecture.svg
  article: en:VGGNet
  subject: Architettura del modulo VGG
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T08:22:36.413Z
---

# Filtri 3x3 impilati imitano filtri più grandi

La rete VGG usa quasi solo convoluzioni 3x3 e pooling 2x2, con un'architettura molto semplice. Impilare più filtri piccoli produce lo stesso campo visivo di un filtro più grande, ma con meno parametri. È una scelta semplice che ha reso la profondità di 19 strati gestibile e che ha influenzato molte architetture successive.
