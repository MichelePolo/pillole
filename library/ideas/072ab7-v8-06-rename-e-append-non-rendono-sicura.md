---
id: 072ab7-v8-06-rename-e-append-non-rendono-sicura
lang: it
kind: concetto
context: Dan Luu, i trucchi per scrivere file
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: 072ab75b9a9a
  lang: en
  title: Files are fraught with peril
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/deconstruct-files/
anchor: People seem to think that this is safe becaus the POSIX spec says that rename is atomic, but that only means rename is atomic with respect to normal operation
anchor_check: exact
quiz:
  q: Perché secondo Dan Luu rinominare una copia sopra il file originale non è un modo sicuro di aggiornare un file?
  a: Perché l'atomicità di rename secondo POSIX vale solo nel funzionamento normale, non in caso di crash, e su molti filesystem Linux non è garantita.
deep: Il caso migliore è btrfs, un filesystem di Linux, dove rename è atomico dopo un crash solo se sostituisce un file esistente, non se ne crea uno nuovo. Mohan e colleghi (OSDI 2018) vi hanno anche trovato molti bug sull'atomicità di rename, alcuni introdotti lo stesso anno. Inoltre, anche se funzionasse, copiare l'intero file avrebbe prestazioni scarse.
image_subjects:
  - en:Atomic commit
  - en:POSIX
  - en:Unix file system
image:
  key: e3943c56b9a6f0a70ab6d602.webp
  w: 652
  h: 416
  credit: Huihermit
  license: CC0
  page: https://commons.wikimedia.org/wiki/File:Version_7_UNIX_SIMH_PDP11_Filesystem_Layout.png
  article: en:Unix filesystem
  subject: Struttura del filesystem di Unix Version 7
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T02:21:19.528Z
---

# Rename e append non rendono sicura la scrittura

Nelle discussioni online i due trucchi più citati per scrivere file senza rischi sono rinominare invece di sovrascrivere e usare solo append, cioè aggiunte in coda. Dan Luu mostra che nessuno dei due funziona. Si pensa che rename sia sicuro perché lo standard POSIX (le specifiche dei sistemi Unix) lo dice atomico (cioè eseguito per intero o per niente), ma lo è solo durante il funzionamento normale, non in caso di crash, e la maggior parte dei filesystem (i sistemi che organizzano i file sul disco) di Linux ha almeno una modalità in cui non lo è. ==Nemmeno gli append garantiscono ordine e atomicità==, come mostrano Pillai e colleghi e Bornholt e colleghi.
