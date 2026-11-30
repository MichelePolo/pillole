---
id: 466144-v4-05-piu-scale-di-predizione-migliorano-la
lang: it
kind: dato
topics:
  - ai
  - tecnologia
subtopics:
  - modelli-linguistici
  - architettura-software
source:
  id: 466144a71db1
  lang: en
  title: "Object Detection Part 4: Fast Detection Models"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-12-27-object-recognition-part-4/
anchor: Overall YOLOv3 performs better and faster than SSD, and worse than RetinaNet but 3.8x faster.
anchor_check: exact
quiz:
  q: Perché YOLOv3 combina i livelli grossolani con quelli più fini?
  a: Per portare informazioni dettagliate nelle previsioni e migliorare il rilevamento di oggetti piccoli.
prompt_version: v4
model: claude-haiku-5-5
created: 2026-11-30T11:45:29.971Z
---

# Più scale di predizione migliorano la rilevazione degli oggetti piccoli

YOLOv3 effettua previsioni a tre scale diverse e collega i livelli grossolani con quelli più fini tramite concatenazione, dopo averli portati alla stessa dimensione. Le informazioni dettagliate dei livelli precedenti aiutano il modello a riconoscere gli oggetti piccoli. Il risultato è un modello più preciso di SSD e più veloce di RetinaNet, anche se meno preciso di quest'ultimo, pur essendo circa 3,8 volte più rapido.
