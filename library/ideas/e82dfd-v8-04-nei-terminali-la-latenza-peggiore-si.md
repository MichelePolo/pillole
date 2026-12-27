---
id: e82dfd-v8-04-nei-terminali-la-latenza-peggiore-si
lang: it
kind: dato
context: Dan Luu, la latenza di coda dei terminali
topics:
  - tecnologia
subtopics:
  - infrastrutture
  - architettura-software
source:
  id: e82dfd989ec5
  lang: en
  title: Terminal latency
  site: danluu.com
  url: https://danluu.com/term-latency/
anchor: Say I type at 120wpm and that results in 600 characters per minute, or 10 characters per second of input. Then I’d expect to see the 99.9% tail (1 in 1000) every 100 seconds!
anchor_check: exact
quiz:
  q: Nell'analisi di Dan Luu sui terminali, perché la latenza di coda conta anche se la mediana è bassa?
  a: Perché si digitano molti caratteri al secondo, quindi un caso raro come l'1 per mille si presenta ogni pochi minuti e rende il ritardo percepibile.
deep: "Le misure non sono nemmeno il caso peggiore: con la batteria quasi scarica e la limitazione termica del processore (il rallentamento per evitare il surriscaldamento) esasperata si arriva a molte centinaia di millisecondi. Inoltre la misura copre solo una frazione della latenza totale, che include tastiera e schermo. Per confronto, in alcuni terminali il solo percorso dalla pressione alla memoria della GPU (il processore grafico) supera il tempo di un pacchetto da Boston a Seattle e ritorno, circa 70 ms."
image_subjects:
  - en:Terminal emulator
  - en:Rust (programming language)
image:
  key: f134961f5186632995c462fe.webp
  w: 800
  h: 800
  credit: Rust Foundation
  license: CC BY 4.0
  page: https://commons.wikimedia.org/wiki/File:Rust_programming_language_black_logo.svg
  article: en:Rust (programming language)
  subject: Logo del linguaggio Rust
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-27T02:20:21.232Z
---

# Nei terminali la latenza peggiore si nota comunque

Dan Luu ha misurato la latenza dalla pressione del tasto alla cattura interna dello schermo, su 10.000 pressioni per terminale. Le mediane a riposo sono basse per alcuni: terminal.app ed emacs-eshell sono intorno ai 5 ms. Ma al 99,9° percentile, cioè nell'1 per mille dei casi peggiori, ogni terminale entra nell'intervallo in cui il ritardo dovrebbe essere percepibile, e sotto carico (durante la compilazione di Rust (un linguaggio di programmazione)) tutti peggiorano molto nelle code. Un dettaglio rende la cosa concreta: chi scrive 120 parole al minuto digita circa 10 caratteri al secondo, e incontra quel caso peggiore ogni 100 secondi.
