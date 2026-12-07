---
id: 466144-v4-03-scale-diverse-di-mappa-vedono-oggetti
lang: it
kind: concetto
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
anchor: large fine-grained feature maps at earlier levels are good at capturing small objects
anchor_check: exact
quiz:
  q: Perché le mappe di caratteristiche dettagliate delle prime fasi aiutano a trovare gli oggetti piccoli?
  a: Perché hanno una risoluzione alta e conservano i dettagli fini, utili per catturare oggetti piccoli.
warnings:
  - corpo di 59 parole (60-120)
image_subjects:
  - en:Object detection
  - en:Convolutional neural network
image_miss: "en:Object detection: immagine già usata da un'idea della stessa fonte · voce senza immagine libera: en:Convolutional neural network, e voce senza immagine libera: it:Rete neurale convoluzionale"
deep: Il vantaggio di una piramide di mappe sta nel fatto che la risoluzione non è un compromesso unico per tutta l'immagine. Un rilevatore che lavorasse su una sola scala dovrebbe scegliere che cosa sacrificare, o piccoli oggetti o grandi. Con più livelli, ogni dimensione trova il suo livello naturale, e il costo di calcolo non cresce come quello di ripetere l'analisi su copie ridimensionate dell'immagine.
deep_from: idea
prompt_version: v4
model: claude-haiku-5-5
created: 2026-11-30T11:45:29.970Z
---

# Scale diverse di mappa vedono oggetti di dimensioni diverse

Il Single Shot Detector usa una piramide di mappe di caratteristiche di risoluzione decrescente. Le mappe grandi e dettagliate delle prime fasi catturano bene gli oggetti piccoli, mentre quelle piccole e grossolane riconoscono quelli grandi. ==Assegnare a ogni livello una scala specifica permette di rilevare oggetti di dimensioni molto diverse nella stessa immagine==, senza dover ridimensionare l'immagine più volte.
