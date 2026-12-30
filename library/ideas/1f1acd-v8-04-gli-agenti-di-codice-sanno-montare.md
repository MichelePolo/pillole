---
id: 1f1acd-v8-04-gli-agenti-di-codice-sanno-montare
lang: it
kind: dato
context: Simon Willison, montaggio video con GPT-6.3 Astra e Claude Opus 5.6
topics:
  - ai
subtopics:
  - agenti
source:
  id: 1f1acd691f07
  lang: en
  title: Datasette video advent calendar retrospective
  author: Simon Willison
  site: Simon Willison’s Weblog
  url: https://simonwillison.net/2026/Dec/29/advent-calendar-retrospective/
anchor: They make frequent use of contact sheets, creating a grid of frames as a single image to efficiently understand the layout of the videos.
anchor_check: exact
quiz:
  q: Come fanno GPT-6.3 Astra e Claude Opus 5.6 a capire la struttura di un video che devono montare?
  a: Usano ffmpeg e costruiscono contact sheet, cioè griglie di fotogrammi in un'unica immagine; Claude usa anche immagini della forma d'onda e analisi di codice sull'audio, GPT-6.3 Astra anche il video in ingresso.
warnings:
  - occhiello di 11 parole (avviso oltre 8)
deep: "Willison non ha usato un prompt (istruzione scritta data al modello) unico, ma una conversazione lunga durata un mese: i suoi commenti sui montaggi precedenti restavano nel contesto, così per i video successivi bastava scrivere «edit day 23» e il modello sapeva dove trovare i file MP4 e SRT e quali preferenze applicare. Willison precisa di non avere esperienza di montaggio video."
image_subjects:
  - en:FFmpeg
  - en:Claude (language model)
  - en:Simon Willison
image:
  key: 8aed26d0b99e1b7ff617476e.webp
  w: 800
  h: 379
  credit: "Software: Anthropic PBC Screenshot: VulcanSphere"
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Claude_Opus_4.1_output_example_screenshot.webp
  article: it:Claude (intelligenza artificiale)
  subject: Schermata di Claude Opus 4.1
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-30T03:34:58.154Z
---

# Gli agenti di codice sanno montare video con ffmpeg

Gli ultimi video del calendario di Simon Willison sono stati montati interamente da modelli di intelligenza artificiale, con risultati paragonabili o poco migliori del suo montaggio a mano. GPT-6.3 Astra accetta audio in ingresso e ha una capacità di comprensione video basata sull'invio di fotogrammi. Claude Opus 5.6 non accetta audio, ma genera immagini della forma d'onda (il grafico dell'andamento del suono) da usare come input visivo ed esegue frammenti di codice per analizzarlo. Entrambi usano bene ffmpeg, un programma da riga di comando per elaborare video, e producono contact sheet, cioè griglie di fotogrammi in una sola immagine, per capire rapidamente la struttura del video.
