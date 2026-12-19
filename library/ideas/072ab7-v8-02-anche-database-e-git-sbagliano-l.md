---
id: 072ab7-v8-02-anche-database-e-git-sbagliano-l
lang: it
kind: dato
context: Pillai e colleghi, i bug nell'uso dei file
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
anchor: every single piece of software they tested except for SQLite in one particular mode had at least one bug
anchor_check: exact
quiz:
  q: Che cosa ha mostrato lo studio di Pillai e colleghi (OSDI 2014) sul software che scrive file, come database e sistemi di controllo di versione?
  a: Che quasi tutti i programmi analizzati, tranne SQLite in una modalità, avevano almeno un bug nell'uso dell'API dei file, anche se scritti da esperti.
warnings:
  - occhiello di 9 parole (avviso oltre 8)
deep: "Questi errori sono gli stessi che rendono difficile la programmazione concorrente, in cui più processi lavorano in parallelo. Come lì, i guasti sono rari e non deterministici, quindi è difficile capire se il codice sia davvero corretto. Inoltre il comportamento varia tra filesystem e tra modalità: gli append (scritture in fondo al file) sono atomici tranne che con ext3 o ext4 in data=writeback, e chi programma tende a seguire ciò che fa il proprio filesystem, non lo standard POSIX (le specifiche dei sistemi Unix)."
image_subjects:
  - en:Git
  - en:SQLite
  - en:PostgreSQL
image:
  key: 9c2800dc8178dc1c563ebe72.webp
  w: 800
  h: 334
  credit: Jason Long
  license: CC BY 3.0
  page: https://commons.wikimedia.org/wiki/File:Git-logo.svg
  article: en:Git
  subject: Logo di Git
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T02:21:19.526Z
---

# Anche database e Git sbagliano l'uso dei file

Pillai e colleghi, in uno studio presentato a OSDI 2014 (un convegno sui sistemi operativi), hanno scritto uno strumento di analisi statica, che esamina il codice senza eseguirlo, per trovare usi scorretti dell'API (interfaccia di programmazione) dei file. L'hanno applicato a software come LevelDB, LMDB, PostgreSQL, Git, Mercurial e ZooKeeper. ==Ogni programma testato, tranne SQLite in una modalità particolare, aveva almeno un bug==, per esempio supporre atomica (cioè indivisibile) un'operazione che non lo è o credere che le operazioni seguano l'ordine del programma. Secondo Dan Luu non è colpa degli sviluppatori, che conoscono i filesystem (i sistemi che organizzano i file sul disco) meglio della media: è l'API a essere troppo difficile da usare.
