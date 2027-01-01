---
id: e12c6d-v8-01-un-lock-distribuito-deve-potersi-rilasciare
lang: it
kind: concetto
context: Antirez, il lock distribuito con scadenza
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: e12c6d262055
  lang: en
  title: Is Redlock safe?
  author: "Salvatore Sanfilippo (antirez)"
  site: antirez.com
  url: http://antirez.com/news/101
anchor: A distributed lock without an auto release mechanism, where the lock owner will hold it indefinitely, is basically useless.
anchor_check: exact
quiz:
  q: "Perché un lock distribuito senza scadenza è quasi inutile?"
  a: "Perché se il client che lo detiene si blocca, la risorsa resta inaccessibile per sempre."
deep: "Resta un caso difficile: un primo client, rallentato per esempio da una pausa del programma, può tornare a lavorare sulla risorsa quando il lock è già scaduto e passato a un secondo client. Il ricercatore Martin Kleppmann propone di rimediare con un numero che cresce a ogni acquisizione del lock, così che solo il client con il numero più alto possa scrivere; antirez, che ha progettato l'algoritmo Redlock, contesta che questa soluzione sia necessaria."
image_subjects:
  - en:Distributed lock manager
  - en:Redis
image_miss: "voce senza immagine libera: en:Distributed lock manager · voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2027-01-01T02:19:54.051Z
---

# Un lock distribuito deve scadere, ma così perde la sua garanzia

Un lock distribuito permette a processi su macchine diverse di escludersi a vicenda dall'uso di una risorsa condivisa. Secondo antirez (Salvatore Sanfilippo), un lock che il proprietario può tenere a tempo indefinito è quasi inutile: se il client che lo detiene si blocca e non si riprende in fretta, la risorsa resta inaccessibile per sempre. Per questo i lock usati in pratica hanno una durata massima. ==Dopo la scadenza, però, la mutua esclusione, che è la proprietà principale del lock, non è più garantita: un altro client può averlo già ottenuto.==
