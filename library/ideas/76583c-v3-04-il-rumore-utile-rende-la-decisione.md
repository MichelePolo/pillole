---
id: 76583c-v3-04-il-rumore-utile-rende-la-decisione
lang: it
kind: metodo
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 76583c4985bd
  lang: en
  title: "Learning with not Enough Data Part 1: Semi-Supervised Learning"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2021-12-05-semi-supervised/
anchor: One critical element in their setup is to have noise during student model training but have no noise for the teacher to produce pseudo labels.
anchor_check: exact
quiz:
  q: Perché lo studente nel Noisy Student viene addestrato con rumore mentre l'insegnante no?
  a: Perché il rumore durante l'addestramento dello studente rende il suo confine decisionale più liscio e gli permette di superare l'insegnante.
warnings:
  - corpo di 59 parole (60-120)
image_subjects:
  - en:Decision boundary
  - en:Dropout (neural networks)
  - en:Semi-supervised learning
deep: "Il rumore, qui, non è un difetto da eliminare ma un vincolo che costringe lo studente a generalizzare. Se il confine decisionale deve restare stabile anche con dropout e augmentation pesanti, non può appoggiarsi ai dettagli casuali dei singoli esempi. Lo stesso vale per i dati senza etichetta, dove la regolarità conta più della precisione puntuale. Da qui la regola che lo studente sia più grande: deve avere capacità sufficiente per reggere la complicazione imposta."
deep_from: idea
image:
  key: 0929e70ae6c2faa7f9dd5292.webp
  w: 565
  h: 455
  credit: Afsharprs
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Linear_Decision_Boundary.png
  article: en:Decision boundary
  subject: Confine di decisione lineare
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-11T10:12:51.186Z
---

# Il rumore utile rende la decisione più liscia

Nel self-training con Noisy Student, il modello insegnante produce le etichette senza rumore, mentre lo studente viene addestrato con rumore come dropout, stochastic depth e RandAugment. Secondo l'autrice, questo rumore spinge il confine decisionale a essere più regolare sia sui dati etichettati sia su quelli non etichettati. Lo studente, inoltre, deve essere più grande dell'insegnante per imparare di più.
