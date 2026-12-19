---
id: 4b8028-v8-01-un-overflow-in-lettura-si-vede
lang: it
kind: concetto
context: Redis, un overflow nel radix tree
topics:
  - tecnologia
subtopics:
  - architettura-software
  - privacy-sicurezza
source:
  id: 4b8028f2fbc1
  lang: en
  title: A short tale of a read overflow
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/117
anchor: "You can never detect a read overflow otherwise: it will just access data outside your structure, but inside mapped memory"
anchor_check: exact
quiz:
  q: Perché un overflow in lettura in un programma C come Redis di solito non provoca alcun crash?
  a: Perché legge dati fuori dalla struttura ma ancora dentro memoria mappata, quindi è innocuo e silenzioso; il crash avviene solo se l'accesso cade subito oltre la fine dell'area mappata.
warnings:
  - titolo di 11 parole (avviso oltre 10)
  - occhiello di 10 parole (avviso oltre 8)
deep: "Nei crash analizzati gli indirizzi a cui si accedeva erano tutti \"azzerati\" in fondo, per esempio 0x7f0e9b800000. Sommando la dimensione di una regione mappata, riportata nel crash report di Redis (255852544 byte), al suo indirizzo iniziale, antirez ha ottenuto proprio l'indirizzo che aveva causato il crash. Così ha capito che l'indirizzo non era corrotto: stava subito dopo la fine dell'heap (l'area di memoria per le allocazioni dinamiche)."
image_subjects:
  - it:Redis
  - en:Redis
  - it:Linguaggio C
image:
  key: be87bec814289803f0e6d7af.webp
  w: 800
  h: 836
  credit: Cobaiahackers
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:C1stEdition.svg
  article: it:C (linguaggio di programmazione)
  subject: Copertina del libro sul linguaggio C
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T02:21:19.491Z
---

# Un overflow in lettura si vede solo ai bordi della memoria

Un overflow in lettura (read overflow, cioè la lettura di byte oltre la fine dell'area di memoria riservata a un dato) di norma è silenzioso: il programma legge dati fuori dalla propria struttura, ma ancora dentro memoria mappata (cioè assegnata al processo), e non succede nulla. Secondo antirez, il creatore di Redis, l'unico caso in cui il difetto emerge è quando l'operazione avviene sul bordo estremo dell'area mappata. Lì il primo indirizzo non mappato funziona come una guardia: l'accesso provoca un crash (segnale 11, la violazione di memoria). Alcuni strumenti di controllo della memoria in C sfruttavano proprio questa tecnica, fornendo un sostituto di malloc() (la funzione che alloca memoria) che colloca i blocchi al margine di una zona di memoria inaccessibile. ==Nel bug studiato da antirez, Redis andava in crash solo eliminando un elemento che stava in fondo alla memoria allocata.==
