---
id: cc0fd3-v8-01-un-editor-di-testo-utile-puo
lang: it
kind: storia
context: Salvatore Sanfilippo (antirez), l'editor Kilo
topics:
  - tecnologia
subtopics:
  - storia-informatica
  - architettura-software
source:
  id: cc0fd30396dc
  lang: en
  title: Writing an editor in less than 1000 lines of code, just for fun
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/108
anchor: It’s called Kilo because it has less than 1024 lines of code.
anchor_check: exact
quiz:
  q: "A chi delega Kilo lo spostamento del cursore sullo schermo?"
  a: "Al terminale, al quale invia sequenze di controllo."
deep: "Sanfilippo riutilizzò parti di due progetti precedenti, l’ambiente di programmazione LOAD81 e la libreria linenoise. Il nome di Kilo ricorda il limite di righe scelto per l’esperimento."
image_subjects:
  - en:Kilo (text editor)
  - it:Editor di testo
  - en:Text editor
image_miss: Copertina esclusa in revisione editoriale.
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-25T02:20:03.686Z
---

# Come un editor di testo è entrato in 1.024 righe

Salvatore Sanfilippo chiamò Kilo un editor che aveva scritto in meno di 1.024 righe di codice. Il programma cerca testo e colora le parole in base alla sintassi. Per aggiornare lo schermo invia al terminale i comandi che spostano il cursore e cambiano colore. ==Parte del risparmio viene da una capacità che il terminale possiede già: interpretare quei comandi e disegnare il risultato.==
