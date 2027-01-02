---
id: b6ea2d-v8-05-cio-che-non-si-misura-tende
lang: it
kind: concetto
context: Dan Luu, terminali e telefoni Android
topics:
  - tecnologia
  - economia
subtopics:
  - architettura-software
  - storia-informatica
source:
  id: b6ea2dc5180b
  lang: en
  title: "Computer latency: 1977-2017"
  site: danluu.com
  url: https://danluu.com/input-lag/
anchor: You get what you measure.
anchor_check: exact
quiz:
  q: Nell'analisi di Dan Luu sulla latenza dei terminali e dei telefoni, che cosa succede alle prestazioni che nessun benchmark misura?
  a: Restano trascurate e tendono a essere scarse, perché chi produce ottimizza solo ciò che viene misurato.
deep: Secondo Luu, un telefono Android con un processore dieci volte più potente di un vecchio iPhone non risponde per forza più in fretta, anche se esegue meglio pagine ricche di JavaScript (il linguaggio dei siti interattivi), perché la potenza non risolve i passaggi tra processi. Modifiche che attraversano chip e sistema operativo sono improbabili senza Google, che solo di recente se ne è occupata sul serio.
image_subjects:
  - en:Benchmark (computing)
  - en:Android (operating system)
image_miss: "licenza non ammessa (LGPL): OGRE_screenshot_08.png · voce senza immagine libera: en:Android (operating system), e licenza non ammessa (Apache License 2.0): Android_17_Beta_3_Screenshot_en-us.png"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-19T02:21:11.360Z
---

# Ciò che non si misura tende a peggiorare

Dan Luu osserva che i produttori ottimizzano ciò che i benchmark misurano. Prima delle misure di latenza dei terminali, i test pubblici riguardavano solo la velocità di trasferimento (throughput), e gli autori puntavano su quella, benché poco utile. Dopo la pubblicazione, alcuni hanno trovato buffer da eliminare. Nei telefoni è simile: chi produce processori Android usa test come dhrystone (test sintetico del 1984) e SPEC2006 (test per workstation), poco correlati all'esperienza dell'utente. Apple, invece, per Luu punta da tempo all'esperienza completa, dall'hardware al sistema operativo. ==Si ottiene ciò che si misura.==
