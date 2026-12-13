---
id: f40166-v8-04-piu-opzioni-sono-un-costo-ragionevole
lang: it
kind: concetto
context: Dan Luu, il costo delle opzioni
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: f40166e31d07
  lang: en
  title: The growth of command line options, 1979-Present
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/cli-complexity/
anchor: adding these options doesn't clutter up the interface
anchor_check: exact
quiz:
  q: Perché Dan Luu ritiene che il costo di aggiungere opzioni ai comandi sia ragionevole?
  a: Perché non ingombrano l'interfaccia di chi non le usa e il costo di manutenzione lo pagano i manutentori a beneficio di molti utenti.
deep: Luu ammette che la pagina di manuale può diventare ingombra. Aggiunge che il rapporto tra manutentori e utenti è ancora più sbilanciato per gli strumenti da riga di comando più usati. Nota anche che un programma da un megabyte era un problema con i 4 KB di un Apple II del 1979, mentre oggi non lo è più.
warnings:
  - occhiello di 9 parole (avviso oltre 8)
image_subjects:
  - en:Command-line interface
  - en:Man page
  - en:Unix
image:
  key: 96f5471357c8438f56610918.webp
  w: 540
  h: 844
  credit: NairobiPapel
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Sed_stream_editor_(cropped).jpg
  article: en:Man page
  subject: Pagina di manuale di sed
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-13T02:20:19.322Z
---

# Più opzioni sono un costo ragionevole, non un fallimento

Contro la tesi di Doug McIlroy, tra i padri di Unix, che «non stiamo meglio» con tante opzioni, Dan Luu risponde che lui sta meglio. A differenza di un'interfaccia grafica, aggiungere opzioni da riga di comando (le lettere o parole, come `-l`, scritte dopo il nome di un comando) non ingombra l'interfaccia: chi non le usa non le vede, e molti oggi cercano la soluzione online invece di leggere il manuale. Il costo esiste, perché più opzioni significano più manutenzione, ma lo pagano i manutentori a vantaggio di molti utenti. Luu lo paragona a un commento del programmatore Gary Bernhardt: provare un intervento cinquanta volte è sensato se il pubblico è di trecento persone, perché il rapporto tra tempo di preparazione e tempo di ascolto resta di 1 a 6.
