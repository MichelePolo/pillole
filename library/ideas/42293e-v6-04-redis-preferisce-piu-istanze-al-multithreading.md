---
id: 42293e-v6-04-redis-preferisce-piu-istanze-al-multithreading
lang: it
kind: concetto
context: Antirez, il multithreading di Redis
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: 42293ef11717
  lang: en
  title: An update about Redis developments in 2019
  site: antirez.com
  url: http://antirez.com/news/126
anchor: I believe the user is referring to "memcached alike" multithreading
anchor_check: exact
quiz:
  q: Perché Redis, secondo l'autore, non adotterà il multithreading di I/O per scalare, e quale alternativa preferisce?
  a: Perché aggiunge molta complessità senza vantaggi chiari, e Redis preferisce scalare con più istanze sulla stessa macchina tramite Redis Cluster.
deep: In un sistema in memoria con strutture dati complesse, più thread che leggono e scrivono gli stessi dati, come un LPUSH e un LPOP sulla stessa lista, richiedono sincronizzazione e aggiungono molta complessità. Per un archivio con un modello dati semplice, invece, il multithreading ha più senso. Il multithreading delle operazioni lente è già possibile tramite i moduli, ma l'accesso ai dati condivisi richiede ancora un lock globale.
image_subjects:
  - en:Redis
  - en:Memcached
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · voce senza immagine libera: en:Memcached, e voce senza immagine libera: it:Memcached"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T14:47:25.627Z
---

# Redis preferisce più istanze al multithreading di I/O

Salvatore Sanfilippo spiega che il multithreading di I/O, come quello di memcached, non sarà realizzato in Redis perché porterebbe molta complessità senza un vantaggio chiaro, dato che molte installazioni sono limitate dalla rete o dalla memoria. Il modello preferito è quello share-nothing, dove si scala con più istanze Redis sulla stessa macchina, con Redis Cluster. Più facile è invece il multithreading per le operazioni lente, che non bloccano gli altri client.
