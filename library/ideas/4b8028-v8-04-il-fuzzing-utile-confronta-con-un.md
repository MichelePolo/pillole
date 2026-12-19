---
id: 4b8028-v8-04-il-fuzzing-utile-confronta-con-un
lang: it
kind: metodo
context: Il fuzz tester del radix tree di Redis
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
anchor: Fuzzing for system software should perform random operations according to a sane operation model, and compare the outcome with a reference implementation.
anchor_check: exact
quiz:
  q: In che cosa il fuzzing descritto da antirez per il software di sistema differisce dal fuzzing che cerca solo crash?
  a: Esegue operazioni casuali secondo un modello sensato e ne confronta il risultato con un'implementazione di riferimento semplice, invece di limitarsi a provocare crash.
deep: "Nella versione corretta il fuzz tester non è riuscito a riprodurre i crash, nonostante giorni di esecuzione con e senza Valgrind (uno strumento che controlla gli accessi alla memoria), modelli di dati aggiuntivi e test con 100 milioni di chiavi. Era un risultato coerente: il bug non esisteva nel codice testato, ma solo nella versione 4.0 che antirez non stava esaminando, dove la correzione non era stata riportata."
image_subjects:
  - it:Redis
  - en:Fuzzing
  - it:Hash table
image:
  key: 6146736fbef52e00c7a10716.webp
  w: 800
  h: 431
  credit: Autore sconosciuto
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:HASHTB08.svg
  article: it:Hash table
  subject: Schema di una tabella hash
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T02:21:19.493Z
---

# Il fuzzing utile confronta con un'implementazione di riferimento

Per antirez il fuzzing (test automatico con dati o operazioni casuali) non va usato solo per provocare crash, come fanno i ricercatori di sicurezza a caccia di vulnerabilità zero-day (falle ancora sconosciute). Nel software di sistema il fuzz tester dovrebbe eseguire operazioni casuali secondo un modello sensato e confrontare il risultato con quello di un'implementazione di riferimento. Il tester del radix tree (albero di prefissi compresso, struttura per memorizzare chiavi) di Redis lo fa con una versione semplice basata su hash table (tabella hash, struttura che associa chiavi a valori) e qsort (la funzione di ordinamento della libreria C), con la stessa semantica ma facile da verificare. Ha subito trovato il bug nella versione difettosa, e in quella corretta non è emerso alcun altro crash.
