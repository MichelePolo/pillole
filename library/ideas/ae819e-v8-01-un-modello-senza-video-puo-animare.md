---
id: ae819e-v8-01-un-modello-senza-video-puo-animare
lang: it
kind: metodo
context: Simon Willison, il video AI-slop di Astra
topics:
  - ai
  - tecnologia
subtopics:
  - modelli-linguistici
  - agenti
source:
  id: ae819e39d3f5
  lang: en
  title: GPT-6.3 Astra is a beast at video creation and 3D modeling
  author: Simon Willison
  site: Simon Willison’s Weblog
  url: https://simonwillison.net/2026/Dec/13/astra-is-a-beast/
anchor: I generated six images, then wrote a custom animation engine in C++ specifically for this 30-second video.
anchor_check: exact
quiz:
  q: Come ha prodotto un video animato GPT-6.3 Astra nell'esperimento di Simon Willison, pur senza un modello di generazione video?
  a: Ha generato alcune immagini statiche con lo strumento per le immagini e ha scritto un motore di animazione in C++ che le anima, insieme a codice per voce, musica e didascalie.
deep: "Il resto della catena è fatto di strumenti separati: la voce narrante usa il sintetizzatore vocale Flite della Carnegie Mellon, pilotato da Python; la colonna sonora è composta in Python con FluidSynth, un sintetizzatore software, e un banco di suoni strumentali; le didascalie sono generate da uno script Node (un ambiente per eseguire codice JavaScript). In tutto 1.635 righe di C++, 660 di Python e 158 di JavaScript."
image_subjects:
  - en:OpenAI
  - en:Simon Willison
image:
  key: 7f695eca21c4310cbd461eb2.webp
  w: 800
  h: 533
  credit: Coolcaesar
  license: CC BY 4.0
  page: https://commons.wikimedia.org/wiki/File:1515_Third_Street.jpg
  article: en:OpenAI
  subject: Sede di OpenAI a San Francisco
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-14T02:21:04.641Z
---

# Un modello senza video può animare con il codice

Simon Willison ha chiesto a GPT-6.3 Astra, il modello di OpenAI, di fare «il video più AI-slop possibile» (slop: contenuti di bassa qualità prodotti in serie dall'IA). Senza un modello di generazione video, Astra ha creato sei immagini statiche con lo strumento di generazione di immagini, ciascuna un trittico di tre pannelli, poi ha scritto in C++ (un linguaggio di programmazione) un motore di animazione su misura per un video di 30 secondi. Il codice simula le lacrime come un fluido, genera monete e banconote che ruotano e deforma le zampe di un pellicano per farlo pedalare. ==Il video nasce da codice che anima immagini statiche, non da un modello video.==
