---
id: 6d3d9d-v6-04-selective-search-raggruppa-regioni-fino-all
lang: it
kind: metodo
context: Selective Search, la proposta di regioni
topics:
  - ai
  - tecnologia
subtopics:
  - agenti
  - architettura-software
source:
  id: 6d3d9dca0d80
  lang: en
  title: "Object Detection for Dummies Part 1: Gradient Vector, HOG, and SS"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-10-29-object-recognition-part-1/
anchor: Selective search is a common algorithm to provide region proposals that potentially contain objects
anchor_check: exact
quiz:
  q: Perché Selective Search fonde prima le regioni piccole?
  a: Perché la misura di somiglianza include la dimensione, che incoraggia le regioni piccole a unirsi presto.
deep: "Il metodo bilancia qualità e velocità: la configurazione migliore usa più segmentazioni iniziali, più spazi colore e tutte le misure di somiglianza, ma costa di più. Il vantaggio è che non serve sapere in anticipo quali oggetti cercare; il limite è che la lista di regioni candidate può essere lunga e va poi filtrata da un classificatore."
image_subjects:
  - en:Image segmentation
  - en:Object detection
image_miss: "en:Image segmentation: immagine già usata da un'idea della stessa fonte · en:Object detection: immagine già usata da 3 idee"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T18:19:23.781Z
---

# Selective Search raggruppa regioni fino all'intera immagine

Selective Search propone regioni che potrebbero contenere oggetti. Parte da una segmentazione iniziale e, a ogni passo, unisce le due regioni più simili tra quelle vicine, poi ricalcola le somiglianze tra la nuova regione e i suoi vicini. Il processo si ripete finché l'intera immagine diventa un'unica regione, e ogni passo produce una candidata. La somiglianza combina colore, tessitura, dimensione e forma, quindi le regioni piccole tendono a fondersi presto.
