---
id: 17a127-v8-04-il-programmatore-eccellente-sceglie-dove-applicare
lang: it
kind: concetto
context: Jeff e Sanjay, produttività a Google
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 17a127087e4f
  lang: en
  title: HN comments are underrated
  site: danluu.com
  url: https://danluu.com/hn-comments/
anchor: They don't actually write more code than a junior developer (oftentimes, they write less)
anchor_check: exact
quiz:
  q: Secondo un dipendente Google, che cosa distingue ingegneri come Jeff e Sanjay da uno sviluppatore competente di livello medio?
  a: "Non scrivono molto più codice: scelgono le parti importanti del problema ed evitano il lavoro inutile."
deep: "Per il commentatore, l'ingegnere medio spreca tempo in unit test (test automatici su piccole parti di codice) per bug che non si sarebbero verificati, in migrazioni da un sistema all'altro senza vero miglioramento, in vicoli ciechi architetturali da riscrivere. Il mito dei 10x developer, sviluppatori dieci volte più produttivi, non aiuta: diventano 1x o peggio se non possono scegliere l'architettura."
image_subjects:
  - it:Google
  - it:Jeff Dean
  - it:Sanjay Ghemawat
image_miss: "it:Google: immagine già usata da un'idea della stessa fonte · voce inesistente: it:Jeff Dean · voce inesistente: it:Sanjay Ghemawat"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-31T02:20:36.717Z
---

# Il programmatore eccellente sceglie dove applicare lo sforzo

Secondo un commento di un dipendente Google, nella storia dei commit (le modifiche inviate al codice) Jeff e Sanjay, due ingegneri con fama da fuoriclasse, non scrivono molto più codice di un ingegnere competente di livello SWE3 che conosce la propria base di codice, e spesso ne scrivono meno. La differenza sta in dove lo applicano: verificano le API proposte con i clienti, misurano le prestazioni dei sottosistemi, simulano mentalmente il sistema prima di costruirlo. Il codice che scrivono produce così informazione. ==Sanno riconoscere il lavoro inutile e lo evitano==; se si impongono loro scelte architetturali altrui, diventano lenti quanto gli altri.
