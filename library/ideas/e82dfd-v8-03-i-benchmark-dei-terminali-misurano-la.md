---
id: e82dfd-v8-03-i-benchmark-dei-terminali-misurano-la
lang: it
kind: concetto
context: Dan Luu, i benchmark dei terminali
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: e82dfd989ec5
  lang: en
  title: Terminal latency
  site: danluu.com
  url: https://danluu.com/term-latency/
anchor: This is pretty much as useless a benchmark as I can think of.
anchor_check: exact
quiz:
  q: Perché, secondo Dan Luu, misurare la velocità di un terminale con cat su un file grande è poco utile?
  a: Perché misura una capacità che in pratica non limita quasi nessun compito e dice poco su ciò che conta davvero, cioè la latenza e la reattività a ^C.
deep: Nelle misure di Luu, emacs-eshell scorre velocemente ma smaltisce stdout in modo estremamente lento. Dopo un comando che stampa milioni di righe, hyper ed emacs-eshell non rispondevano a ^C nemmeno dopo dieci minuti, quando Luu ha terminato i processi; gli altri terminali provati andavano bene. Sapere che un terminale ha alta velocità su stdout dice poco o niente sulla sua latenza.
image_subjects:
  - en:Terminal emulator
  - en:Computer terminal
image:
  key: 4ded72a73e1911b562042288.webp
  w: 796
  h: 448
  credit: Vidarlo at the English-language Wikipedia
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Xterm.png
  article: en:Terminal emulator
  subject: Terminale Xterm con shell Bash
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-27T02:20:21.231Z
---

# I benchmark dei terminali misurano la cosa sbagliata

Dan Luu osserva che i benchmark più citati per i terminali sono la velocità con cui mostrano l'output su stdout (lo standard output, il flusso di testo che un programma scrive a schermo, per esempio con cat (comando che stampa il contenuto di un file) su un file grande) e la memoria usata all'avvio. Secondo lui contano poco: i terminali considerati lenti smaltiscono già l'output ordini di grandezza più in fretta di quanto un umano possa leggere, e 40 MB all'avvio non pesano su un portatile con 16 GB di RAM. Meglio misurare la latenza dalla pressione del tasto alla comparsa del carattere e la prontezza di reazione a ^C, il comando che interrompe un processo. La velocità su stdout è solo debolmente collegata a entrambe.
