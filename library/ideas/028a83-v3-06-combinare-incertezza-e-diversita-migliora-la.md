---
id: 028a83-v3-06-combinare-incertezza-e-diversita-migliora-la
lang: it
kind: concetto
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 028a8389cdec
  lang: en
  title: "Learning with not Enough Data Part 2: Active Learning"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2022-02-20-active-learning/
anchor: Often we want to select uncertain but also highly representative samples.
anchor_check: exact
quiz:
  q: Perché conviene combinare incertezza e rappresentatività nella scelta dei campioni?
  a: Perché scegliere solo i campioni più incerti può dare esempi molto simili tra loro, mentre la rappresentatività assicura diversità nel lotto.
warnings:
  - corpo di 55 parole (60-120)
image_subjects:
  - en:Active learning (machine learning)
  - it:Apprendimento automatico
  - it:Campionamento
image_miss: "voce senza immagine libera: en:Active learning (machine learning), e voce senza immagine libera: it:Apprendimento attivo · it:Apprendimento automatico: immagine già usata da 8 idee · pagina di disambiguazione: it:Campionamento"
deep: Puntare solo sugli esempi più incerti può far scegliere campioni quasi identici, che insegnano poco di nuovo al modello. Aggiungere la diversità serve a evitare questa ridondanza. Secondo gli autori di questi approcci ibridi, un lotto da etichettare rende di più quando unisce esempi informativi e rappresentativi. Il vantaggio sta nel non lasciare che un solo criterio domini la scelta.
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-10T10:33:53.412Z
---

# Combinare incertezza e diversità migliora la selezione

Molti criteri di selezione non si escludono a vicenda: scegliere solo gli esempi più incerti può produrre campioni molto simili tra loro. Per questo molti metodi combinano l'incertezza con la rappresentatività, selezionando esempi sia informativi sia diversi. Secondo gli autori di questi approcci ibridi, un lotto di etichettatura funziona meglio quando bilancia queste due proprietà.
