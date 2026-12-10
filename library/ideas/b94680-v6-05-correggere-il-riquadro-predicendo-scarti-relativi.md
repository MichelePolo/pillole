---
id: b94680-v6-05-correggere-il-riquadro-predicendo-scarti-relativi
lang: it
kind: metodo
context: Girshick et al., R-CNN, la regressione dei riquadri
topics:
  - ai
  - matematica
subtopics:
  - probabilita-statistica
source:
  id: b9468080b799
  lang: en
  title: "Object Detection for Dummies Part 3: R-CNN Family"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-12-31-object-recognition-part-3/
anchor: the regressor is configured to learn scale-invariant transformation between two centers and log-scale transformation between widths and heights
anchor_check: exact
quiz:
  q: Perché il regressore dei riquadri in R-CNN predice correzioni in scala logaritmica per larghezza e altezza?
  a: Perché le correzioni risultano non limitate, cioè possono assumere qualunque valore reale, e la stessa formula vale per oggetti di dimensioni diverse.
deep: "Il regolarizzatore è cruciale, e il valore migliore viene scelto con la convalida incrociata. Inoltre la correzione si addestra solo sui riquadri che hanno un riferimento vicino con almeno 0,6 di IoU: senza sovrapposizione la correzione non avrebbe senso."
warnings:
  - corpo di 58 parole (60-120)
image_subjects:
  - en:R-CNN
  - en:Object detection
image_miss: "voce senza immagine libera: en:Region-based convolutional neural network · en:Object detection: immagine già usata da un'idea della stessa fonte"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T16:58:09.390Z
---

# Correggere il riquadro predicendo scarti relativi

Invece di predire direttamente le coordinate del riquadro, il regressore impara correzioni relative al riquadro previsto. Lo spostamento del centro è misurato in proporzione alla larghezza e all'altezza, mentre larghezza e altezza sono confrontate in scala logaritmica. In questo modo le correzioni possono assumere qualunque valore reale, e la stessa correzione funziona su oggetti di dimensioni molto diverse.
