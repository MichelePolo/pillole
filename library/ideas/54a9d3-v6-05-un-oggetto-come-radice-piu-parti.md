---
id: 54a9d3-v6-05-un-oggetto-come-radice-piu-parti
lang: it
kind: concetto
context: Il Deformable Parts Model del 2010
topics:
  - ai
  - tecnologia
subtopics:
  - altro
source:
  id: 54a9d3380f68
  lang: en
  title: "Object Detection for Dummies Part 2: CNN, DPM and Overfeat"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-12-15-object-recognition-part-2/
anchor: The Deformable Parts Model (DPM) (Felzenszwalb et al., 2010) recognizes objects
anchor_check: exact
quiz:
  q: Nel Deformable Parts Model, che ruolo hanno il filtro radice e i costi di deformazione nel punteggio di un oggetto?
  a: Il filtro radice individua l'area dell'oggetto, e i costi di deformazione penalizzano le parti che si spostano dalla posizione ideale.
deep: Il modello usa HOG o caratteristiche simili come base per i punteggi, e l'addestramento sfrutta una SVM latente (macchina a vettori di supporto), perché la posizione delle parti non è annotata. Il punto debole è il costo della ricerca delle parti in ogni posizione e scala. Nel 2015 Girshick e colleghi hanno poi mostrato che il modello si può riscrivere come una rete convoluzionale.
image_subjects:
  - en:Deformable part model
  - en:Object detection
image:
  key: 574d7abc567431d0abe0bca0.webp
  w: 800
  h: 514
  credit: (MTheiler)
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Detected-with-YOLO--Schreibtisch-mit-Objekten.jpg
  article: en:Object detection
  subject: Scrivania con oggetti rilevati
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T08:22:36.416Z
---

# Un oggetto come radice più parti collegate

Il Deformable Parts Model riconosce un oggetto combinando un filtro radice grossolano, che copre quasi tutto l'oggetto, con diversi filtri per le parti, più piccoli e a risoluzione doppia. Un modello spaziale penalizza le parti che si allontanano dalla posizione ideale rispetto alla radice. Il punteggio finale è la somma dei punteggi dei filtri meno i costi di deformazione, e questo permette di riconoscere oggetti anche quando le parti sono disposte in modo diverso.
