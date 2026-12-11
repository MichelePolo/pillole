---
id: 54a9d3-v6-04-il-map-misura-precisione-e-recall
lang: it
kind: metodo
context: La metrica mAP nella detection di oggetti
topics:
  - ai
  - matematica
subtopics:
  - probabilita-statistica
source:
  id: 54a9d3380f68
  lang: en
  title: "Object Detection for Dummies Part 2: CNN, DPM and Overfeat"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-12-15-object-recognition-part-2/
anchor: Combine all detections from all test images to draw a precision-recall curve
anchor_check: exact
quiz:
  q: Come si calcola il mAP a partire dalle detection di tutte le immagini di test?
  a: Si costruisce una curva precisione-richiamo per ogni classe, se ne calcola l'area (AP) e si fa la media tra le classi.
deep: Il valore a soglia 0,5 si indica come mAP@0.5 e premia box che individuano l'oggetto ma non sono perfettamente allineati. Due rilevatori con lo stesso mAP a una soglia possono quindi classificarsi in modo diverso se la soglia di IoU cambia. Calcolare prima l'AP per classe evita che le classi più frequenti dominino il punteggio finale.
image_subjects:
  - en:Evaluation measures (information retrieval)
  - en:Precision and recall
image:
  key: 7c5ac9d0125ca6c43cc69bbf.webp
  w: 800
  h: 1455
  credit: Walber
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Precisionrecall.svg
  article: en:Precision and recall
  subject: Schema di precisione e recupero
  bg: "#ffffff"
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T08:22:36.415Z
---

# Il mAP misura precisione e richiamo su più classi

Il mAP, mean average precision, è un numero da 0 a 100 usato per valutare il riconoscimento e la detection di oggetti. Per ogni classe si costruisce una curva precisione-richiamo unendo tutte le detection su tutte le immagini di test, e l'average precision è l'area sotto quella curva. Si calcola poi la media tra le classi. Una detection è considerata corretta se la sovrapposizione con il box reale, misurata come intersection over union, supera una soglia, di solito 0,5.
