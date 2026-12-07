---
id: 3b5ce8-v3-02-piccole-differenze-numeriche-possono-rompere-una
lang: it
kind: storia
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 3b5ce86c8c40
  lang: en
  title: Battle Drones—a vibe coded RTS with audio-based multiplayer
  author: Simon Willison
  site: Simon Willison’s Weblog
  url: https://simonwillison.net/2026/Oct/20/battledrones/
anchor: different browsers (Chrome vs. Safari, for example) returned very slightly different numbers
anchor_check: exact
quiz:
  q: Perché le funzioni seno e coseno del browser possono creare problemi in un gioco con replay?
  a: Perché browser diversi possono restituire valori leggermente diversi, facendo divergere la simulazione dal replay originale.
image_subjects:
  - en:Floating-point arithmetic
  - en:Sine
deep: Il problema non nasce da un errore grave, ma da differenze che in una pagina statica sarebbero invisibili. Le funzioni seno e coseno, diverse tra browser, bastano a far divergere due partite che dovrebbero coincidere. La conseguenza è che la riproducibilità di una simulazione dipende dai dettagli dell'implementazione matematica, non solo dal codice del gioco. Sostituire quelle funzioni con versioni proprie elimina la variabile e rende il calcolo uguale ovunque.
deep_from: idea
image:
  key: 3a4529d4debcd04f7c4d9f43.webp
  w: 800
  h: 600
  credit: Venusianer
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Z3_Deutsches_Museum.JPG
  article: en:Floating-point arithmetic
  subject: Replica dello Zuse Z3
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-05T07:14:27.459Z
---

# Piccole differenze numeriche possono rompere una simulazione

Nello sviluppo di Battle Drones il replay doveva riprodurre le partite in modo identico su browser diversi. Il problema è emerso tra Chrome e Safari: le funzioni matematiche seno e coseno restituivano risultati leggermente diversi, quanto bastava a far divergere il replay dalla partita originale. La soluzione è stata sostituire quelle funzioni con implementazioni proprie, uguali su ogni piattaforma. Questo episodio mostra come piccole differenze numeriche, irrilevanti in una pagina statica, diventino critiche appena una simulazione deve riprodursi esattamente.
