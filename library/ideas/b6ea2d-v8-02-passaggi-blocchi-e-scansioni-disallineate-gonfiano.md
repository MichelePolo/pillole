---
id: b6ea2d-v8-02-passaggi-blocchi-e-scansioni-disallineate-gonfiano
lang: it
kind: concetto
context: Andy Matuschak, la pipeline di iOS
topics:
  - tecnologia
subtopics:
  - architettura-software
  - storia-informatica
source:
  id: b6ea2dc5180b
  lang: en
  title: "Computer latency: 1977-2017"
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/input-lag/
anchor: By comparison, on the Apple 2e, there basically aren’t handoffs, locks, or process boundaries.
anchor_check: exact
quiz:
  q: Secondo la ricostruzione di Andy Matuschak della pipeline di iOS, da che cosa nasce soprattutto la latenza, se il lavoro di calcolo è piccolo?
  a: Da scansioni periodiche non allineate, passaggi tra processi che permettono ad altri compiti di inserirsi e blocchi condivisi che richiedono di passare dal kernel.
deep: "Un evento attraversa il firmware del dispositivo, il kernel del sistema operativo, il processo backboardd che decide a chi consegnarlo, il flusso di esecuzione principale dell'app (il main thread) e il render server. Spesso i buffer video, le aree di memoria che contengono le immagini, sono tre: uno usato dalla GPU (il processore grafico), uno in coda e uno su cui disegnare, con altri blocchi. Sull'Apple 2e, invece, un codice semplicissimo scrive nella memoria video e il display si aggiorna alla scansione successiva."
image_subjects:
  - en:IOS
  - en:Scheduling (computing)
image:
  key: c9344c0627a49d495d009164.webp
  w: 800
  h: 398
  credit: "Original: Apple Inc. Vectorization: Totie"
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:IOS_wordmark_(2017).svg
  article: en:IOS
  subject: Logo di iOS
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-19T02:21:11.359Z
---

# Passaggi, blocchi e scansioni disallineate gonfiano la latenza

Secondo la ricostruzione di Andy Matuschak, ex ingegnere di iOS, il lavoro vero tra un tocco e l'immagine sullo schermo è piccolo, qualche millisecondo di CPU. Il ritardo viene da altro. Le scansioni periodiche (dispositivo di input, render server, cioè il processo che compone lo schermo, e display) non sono allineate tra loro. Poi ci sono i molti passaggi di consegne tra processi, e a ciascuno può subentrare un altro compito nello scheduling (l'assegnazione del processore ai programmi). Infine i blocchi (lock) condivisi tra processi, che costringono a tornare nel kernel (il nucleo del sistema operativo). ==Sull'Apple 2e, computer del 1983, non ci sono passaggi, blocchi né confini tra processi.==
