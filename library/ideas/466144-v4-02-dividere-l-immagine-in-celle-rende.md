---
id: 466144-v4-02-dividere-l-immagine-in-celle-rende
lang: it
kind: metodo
topics:
  - ai
subtopics:
  - agenti
  - sicurezza-allineamento
source:
  id: 466144a71db1
  lang: en
  title: "Object Detection Part 4: Fast Detection Models"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-12-27-object-recognition-part-4/
anchor: Split an image into $S \times S$ cells. If an object’s center falls into a cell, that cell is “responsible” for detecting the existence of that object.
anchor_check: exact
quiz:
  q: Quale limite di YOLO deriva dal numero ridotto di riquadri candidati?
  a: Fatica a riconoscere oggetti di forma irregolare o gruppi di oggetti piccoli.
image_subjects:
  - en:You Only Look Once
  - en:Object detection
deep: "Ogni cella della griglia prevede posizione, confidenza e classi degli oggetti il cui centro cade al suo interno, e non serve una fase separata di proposta: tutto esce da un'unica passata della rete. Questo rende la rilevazione abbastanza veloce per il tempo reale, ma i riquadri proposti sono pochi, e così forme irregolari o gruppi di oggetti piccoli diventano più difficili da individuare."
deep_from: idea
image:
  key: 574d7abc567431d0abe0bca0.webp
  w: 800
  h: 514
  credit: (MTheiler)
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Detected-with-YOLO--Schreibtisch-mit-Objekten.jpg
  article: en:You Only Look Once
  subject: Oggetti rilevati su una scrivania
  subject_by: model
prompt_version: v4
model: claude-haiku-5-5
created: 2026-11-30T11:45:29.970Z
---

# Dividere l'immagine in celle rende la rilevazione immediata

YOLO divide l'immagine in una griglia di celle e lascia che ogni cella preveda posizione, confidenza e classi degli oggetti il cui centro cade al suo interno. Non serve una fase separata di proposta: l'intera previsione esce da un'unica passata della rete. ==Per questo YOLO riesce a fare inferenza in tempo reale==, ma fatica con oggetti di forma irregolare o con gruppi di oggetti piccoli, perché propone un numero limitato di riquadri.
