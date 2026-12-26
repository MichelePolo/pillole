---
id: 58bce0-v8-01-anche-i-programmatori-usano-interfacce-e
lang: it
kind: concetto
context: Antirez, sulle interfacce per programmatori
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 58bce0b0bc92
  lang: en
  title: Programmers are not different, they need simple UIs.
  site: antirez.com
  url: http://antirez.com/news/107
anchor: Database query languages, libraries calls, programming languages, Unix command line tools, they all have an User Interface part.
anchor_check: exact
quiz:
  q: Perché secondo antirez la semplicità conta anche per strumenti come le librerie o i linguaggi di interrogazione dei database?
  a: Perché anche questi strumenti sono interfacce utente per chi li usa ogni giorno, e la loro forma cambia la percezione dell'intero sistema.
deep: "Antirez racconta di dedicare giorni interi solo alle API (interfacce con cui altri programmi usano le funzioni di un sistema): scrive bozze, comincia a modellare strutture dati e chiamate, poi riparte da zero per migliorare la parte rivolta all'utente. Per questo ritarda di settimane altre funzionalità. Aggiunge che oggi non serve più rispondere alla domanda retorica se tutto ciò sia importante: l'idea è ormai data per scontata."
image_subjects:
  - it:Redis
  - it:Interfaccia a riga di comando
image_miss: "voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · licenza non ammessa (GPL): Bash_screenshot.png"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-26T02:20:16.120Z
---

# Anche i programmatori usano interfacce, e devono essere semplici

Salvatore Sanfilippo (antirez), creatore di Redis (un database in memoria), sostiene che linguaggi di interrogazione dei database, chiamate di libreria, linguaggi di programmazione e strumenti da riga di comando di Unix sono tutti interfacce utente, anche se non grafiche. Per chi li usa ogni giorno sono interfacce prima di ogni altra cosa, e possono cambiare del tutto la percezione di un sistema. La semplicità vale quindi anche per chi scrive codice: i programmatori non sono una categoria diversa, che debba adattarsi a qualunque API sia più comoda per il sistema che la espone.
