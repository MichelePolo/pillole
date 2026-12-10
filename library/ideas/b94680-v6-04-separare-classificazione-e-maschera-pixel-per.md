---
id: b94680-v6-04-separare-classificazione-e-maschera-pixel-per
lang: it
kind: concetto
context: He et al., Mask R-CNN
topics:
  - ai
subtopics:
  - altro
source:
  id: b9468080b799
  lang: en
  title: "Object Detection for Dummies Part 3: R-CNN Family"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-12-31-object-recognition-part-3/
anchor: The key point is to decouple the classification and the pixel-level mask prediction tasks.
anchor_check: exact
quiz:
  q: In Mask R-CNN, perché la previsione della maschera è tenuta separata dalla classificazione?
  a: Perché ogni classe ha la propria maschera e le classi non competono tra loro nella generazione delle maschere.
deep: "La soluzione al problema dell'allineamento è il RoIAlign: invece di arrotondare le coordinate agli interi, usa l'interpolazione bilineare sui valori in virgola mobile. Il vecchio arrotondamento sposta leggermente le regioni rispetto ai pixel originali, errore trascurabile per un riquadro ma non per una maschera."
image_subjects:
  - en:Mask R-CNN
  - en:Image segmentation
  - en:Object detection
image:
  key: d9972d3179d496f15b567f81.webp
  w: 800
  h: 1393
  credit: Newe A, Ganslandt T
  license: CC BY 3.0
  page: https://commons.wikimedia.org/wiki/File:Model_of_a_segmented_femur_-_journal.pone.0079004.g005.png
  article: en:Image segmentation
  subject: Modello di femore umano segmentato
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T16:58:09.389Z
---

# Separare classificazione e maschera pixel per pixel

Mask R-CNN estende Faster R-CNN con un terzo ramo che, in parallelo a classificazione e localizzazione, prevede una maschera di segmentazione per ogni regione. Separare il compito della maschera dal compito di classificazione permette al modello di generare una maschera per ogni classe senza che le classi competano tra loro. Per ottenere contorni precisi serve però un allineamento più fine tra regione e immagine.
