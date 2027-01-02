---
id: 0dea81-v8-03-un-microbenchmark-artificiale-non-dice-nulla
lang: it
kind: concetto
context: Dan Luu, i microbenchmark e il compito e → |
topics:
  - tecnologia
subtopics:
  - altro
source:
  id: 0dea81117fa7
  lang: en
  title: The widely cited studies on mouse vs. keyboard efficiency are completely bogus
  site: danluu.com
  url: https://danluu.com/keyboard-v-mouse/
anchor: The e -> | replacement task described is not only a microbenchmark, it's a bizarrely artificial microbenchmark.
anchor_check: exact
quiz:
  q: Perché, secondo Dan Luu, i risultati di un microbenchmark come la sostituzione di una singola lettera dicono poco sul lavoro reale?
  a: "Perché il compito è isolato e artificiale: la sua velocità conta poco se nel lavoro vero non lo si svolge quasi mai, e legare il risultato all'uso reale richiede una profonda conoscenza del settore."
warnings:
  - occhiello di 10 parole (avviso oltre 8)
deep: "Luu ammette che la sua misura del mouse è probabilmente penalizzata: usava un editor e un mouse non familiari, con l'accelerazione del puntatore (il puntatore va più lontano quanto più veloce è il movimento) attiva (lui di solito la disattiva) e un programma di registrazione che rallentava il computer. Il compito è stato eseguito una volta sola, per evitare di allenarsi sulla sequenza esatta di tasti."
image_subjects:
  - it:Emacs
  - en:Emacs
  - en:Benchmark (computing)
image:
  key: c686347067f5171d619b6261.webp
  w: 672
  h: 637
  credit: QT-1
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Emacs_GTK_XFT.png
  article: it:Emacs
  subject: Schermata di Emacs
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-28T02:19:26.607Z
---

# Un microbenchmark artificiale non dice nulla sul lavoro reale

Dan Luu, per esperienza di benchmarking, diffida dei microbenchmark, cioè delle misure su compiti minuscoli e isolati: sono difficili da impostare bene e, anche quando lo sono, capire come si legano ai risultati nel lavoro vero richiede una conoscenza profonda del settore. Lo mostra con il compito di sostituire «e» con «|». Lo ha rifatto in Emacs (un editor di testo): 1,26 secondi con una scorciatoia da tastiera, 2,8 scrivendo il nome del comando, 5,39 con il mouse tra i menu. Ma il risultato è quasi privo di senso, perché in pratica non passa il tempo a sostituire singoli caratteri.
