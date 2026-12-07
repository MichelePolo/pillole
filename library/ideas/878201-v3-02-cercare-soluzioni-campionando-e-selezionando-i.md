---
id: 878201-v3-02-cercare-soluzioni-campionando-e-selezionando-i
lang: it
kind: metodo
topics:
  - ai
  - biologia
subtopics:
  - agenti
  - evoluzione
source:
  id: "878201399682"
  lang: en
  title: Evolution Strategies
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2019-09-05-evolution-strategies/
anchor: Select the best subset of individuals and use them to update
anchor_check: exact
quiz:
  q: Come fa una strategia evolutiva a migliorare le sue soluzioni nel tempo?
  a: Campiona candidati da una distribuzione, seleziona i migliori e aggiorna i parametri della distribuzione verso di essi, ripetendo il ciclo.
image_subjects:
  - it:Strategia evolutiva
  - en:Evolution strategy
deep: "Il metodo rovescia l'approccio abituale: invece di seguire il gradiente, tiene una distribuzione di possibili soluzioni e la ritocca a ogni generazione. Dai candidati migliori del gruppo si ricavano nuovi parametri, così la distribuzione si stringe verso le zone più promettenti. Il vantaggio sta nel non dover calcolare derivate, cosa che rende il procedimento utilizzabile anche quando la funzione da ottimizzare non è derivabile."
deep_from: idea
image:
  key: 4ead6d4a1ae524ebb92200f5.webp
  w: 640
  h: 480
  credit: Pasimi
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Estimation_of_Distribution_Algorithm_animation.gif
  article: en:Evolution strategy
  bg: "#fdfdfd"
  subject: Algoritmo di stima della distribuzione
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-25T11:25:56.907Z
---

# Cercare soluzioni campionando e selezionando i migliori

Le strategie evolutive partono da una distribuzione di probabilità sulle possibili soluzioni, di solito gaussiana, controllata da alcuni parametri. Ad ogni generazione si campionano molti candidati, si valutano e si tengono i migliori, poi i parametri della distribuzione vengono aggiornati in base a quelli selezionati. Ripetendo il ciclo, la distribuzione si concentra progressivamente su regioni di soluzioni migliori, senza bisogno di calcolare gradienti.
