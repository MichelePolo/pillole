---
id: d23285-v8-03-senza-fsync-a-ogni-scrittura-il
lang: it
kind: concetto
context: Antirez, fsync e persistenza in Redis
topics:
  - tecnologia
subtopics:
  - infrastrutture
  - architettura-software
source:
  id: d23285c82b46
  lang: en
  title: The binary search of distributed programming
  site: antirez.com
  url: http://antirez.com/news/102
anchor: if nodes go down and restart, they MUST have the latest value of the “current” key.
anchor_check: exact
quiz:
  q: Perché nell'algoritmo di antirez per gli ID crescenti ogni nodo deve fare fsync prima di rispondere?
  a: "Perché, se un nodo riparte, deve ritrovare l'ultimo valore di «current»: se tornasse indietro, si potrebbero generare ID minori di quelli già emessi."
deep: "Antirez osserva che anche chi ottenesse lo stesso risultato con una macchina a stati replicata (più copie dello stesso programma che eseguono le stesse operazioni in ordine) completa avrebbe comunque bisogno di fsync. La differenza è che non avrebbe il problema degli accessi concorrenti: con Raft (un algoritmo di consenso tra più server), in condizioni normali, esiste un solo leader a cui mandare le richieste."
image_subjects:
  - en:Redis
  - en:Fsync
  - en:Durability (database systems)
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · voce senza immagine libera: en:Sync (Unix) · voce senza immagine libera: en:Durability (database systems)"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-31T02:20:36.544Z
---

# Senza fsync a ogni scrittura il contatore può tornare indietro

Nell'algoritmo di antirez per gli ID crescenti, ogni nodo deve forzare la scrittura su disco con fsync (la chiamata che garantisce che i dati siano davvero salvati) prima di rispondere al client. Se un nodo si spegne e riparte, deve ritrovare l'ultimo valore di «current»: se il valore tornasse indietro, verrebbe violata la proprietà di sicurezza secondo cui ogni nuovo ID supera tutti quelli generati in passato. ==La persistenza prima della risposta è una condizione di correttezza, non un'ottimizzazione.== Con Redis significa attivare l'AOF (il registro delle scritture) e impostarne la politica di fsync su «always».
