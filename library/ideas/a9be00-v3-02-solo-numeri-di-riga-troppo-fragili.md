---
id: a9be00-v3-02-solo-numeri-di-riga-troppo-fragili
lang: it
kind: concetto
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: a9be0014ddbc
  lang: en
  title: Alternatives for the EDIT tool of LLM agents
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/166
anchor: This means, basically, that just using line numbers is very fragile
anchor_check: exact
quiz:
  q: Perché un numero di riga da solo non basta per modificare in sicurezza un file?
  a: Perché le righe possono spostarsi per modifiche fatte altrove, quindi il numero potrebbe indicare un contenuto diverso da quello atteso.
image_subjects:
  - en:Checksum
  - en:Cyclic redundancy check
deep: "Numeri di riga e checksum vanno letti come due chiavi che si controllano a vicenda: il numero dice dove cercare, l'etichetta dice se lì c'è ancora la riga giusta. Se qualcuno inserisce una riga sopra, il numero cambia ma il contenuto no, e l'agente deve sapere che il riferimento non è più valido. Il costo di quattro caratteri per riga è poca cosa rispetto a una modifica applicata alla riga sbagliata, che è il danno che il controllo evita."
deep_from: idea
image:
  key: 707607a7e3ed85b842f8d82d.webp
  w: 800
  h: 795
  credit: Original by Helix84, adapted by Jorge Stolfi
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Checksum.svg
  article: en:Checksum
  subject: Esempio di funzione di checksum
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-05T07:14:27.468Z
---

# Solo numeri di riga: troppo fragili

Indicare una modifica con il solo numero di riga è fragile, perché le righe si spostano quando qualcuno inserisce o cancella testo sopra di esse. Un approccio più solido associa a ogni riga una piccola etichetta, un checksum di quattro caratteri calcolato sul suo contenuto. Leggendo il file, l'agente riceve coppie fatte di numero di riga ed etichetta, e quando modifica le cita entrambe. Se la riga è cambiata, l'etichetta non corrisponde più e la modifica fallisce senza danni. ==Numero di riga più checksum rende la modifica precisa e compatta.== Secondo l'autore, il costo in token di queste etichette è basso.
