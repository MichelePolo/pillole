---
id: 4b8028-v8-02-i-crash-report-permettono-di-ricostruire
lang: it
kind: metodo
context: I crash report di Redis, secondo antirez
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: 4b8028f2fbc1
  lang: en
  title: A short tale of a read overflow
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/117
anchor: They allow to reconstruct the state of bugs that you are not able to replicate, but happen very rarely on the wild.
anchor_check: exact
quiz:
  q: Perché i crash report che Redis produce sono preziosi per il software di sistema, secondo antirez?
  a: Perché permettono di ricostruire lo stato di bug rari che non si riescono a replicare, usando indirizzo, registri e call stack.
deep: Nel caso in questione i registri RDI, RSI e RDX, che su AMD64 trasportano i primi tre argomenti di una funzione, hanno rivelato i parametri esatti della chiamata a memmove, la funzione che copia blocchi di memoria. Da altri registri è stato possibile ricostruire anche l'intestazione del nodo e capire come fosse stato calcolato il numero di byte da spostare.
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - it:Redis
  - en:Redis
  - it:Crash (informatica)
image:
  key: 77ead55a45590946a35932ba.webp
  w: 800
  h: 600
  credit: Reuben Strayer from montreal, canada
  license: CC BY-SA 2.0
  page: https://commons.wikimedia.org/wiki/File:Crashed_computer.jpg
  article: en:Crash (computing)
  subject: iMac G5 bloccato
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T02:21:19.492Z
---

# I crash report permettono di ricostruire bug che non si riproducono

Secondo antirez, i resoconti di crash che Redis emette sono una risorsa fondamentale nel software di sistema, i programmi di base come Redis che non dovrebbero mai bloccarsi. Il motivo è che i bug rari, visti solo sul campo, spesso non si riescono a replicare in laboratorio. Il crash report contiene però indirizzo di accesso, backtrace (la catena delle funzioni attive al momento dell'errore), registri della CPU (piccole celle di memoria interne al processore) e mappa delle regioni di memoria. Con questi elementi si può ricostruire lo stato del programma al momento dell'errore. ==Anche con il bug già corretto nel codice più recente, antirez ha capito cosa succedeva guardando soltanto i report degli utenti.==
