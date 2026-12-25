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
  site: antirez.com
  url: http://antirez.com/news/108
anchor: It’s called Kilo because it has less than 1024 lines of code.
anchor_check: exact
quiz:
  q: Come ha fatto Sanfilippo a scrivere l'editor Kilo senza ncurses e in pochissimo tempo?
  a: Ha inviato direttamente al terminale le sequenze di escape VT100 e ha riusato codice già scritto per altri suoi progetti, LOAD81 e linenoise.
deep: "Il tempo era poco, quindi Sanfilippo ha riusato codice già scritto: un editor del progetto LOAD81, un ambiente di programmazione in Lua (un linguaggio di programmazione) per bambini, e le routine VT100 di linenoise, una piccola libreria. LOAD81 era abbastanza modulare da staccarne l'editor in poche ore. Il nome Kilo viene dal limite di 1024 righe, misurato con lo strumento cloc, che conta le righe di codice."
image_subjects:
  - en:Kilo (text editor)
  - it:Editor di testo
  - en:Text editor
image:
  key: 8b5a9fdcd6879233f8c196db.webp
  w: 658
  h: 525
  credit: Screenshot made by me
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Gedit-italiano.png
  article: it:Editor di testo
  subject: Schermata di Gedit
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-25T02:20:03.686Z
---

# Un editor di testo utile può stare in mille righe

Salvatore Sanfilippo, noto come antirez, ha scritto in poche ore, nell'arco di due fine settimana, un editor di testo chiamato Kilo, con meno di 1024 righe di codice. Non usa ncurses, la libreria che gestisce lo schermo del terminale, e offre comunque l'evidenziazione della sintassi e la ricerca. Il risultato è usabile, non una dimostrazione. Per riuscirci ha inviato direttamente al terminale le sequenze di escape VT100, cioè codici che spostano il cursore e colorano il testo, senza passare da librerie intermedie. ====
