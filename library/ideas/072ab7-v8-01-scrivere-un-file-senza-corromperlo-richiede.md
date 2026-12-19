---
id: 072ab7-v8-01-scrivere-un-file-senza-corromperlo-richiede
lang: it
kind: metodo
context: Dan Luu, scrivere un file in modo sicuro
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
anchor: To prevent this re-ordering, we can use another syscall, fsync. fsync is a barrier (prevents re-ordering) and it flushes caches
anchor_check: exact
quiz:
  q: Nell'esempio di Dan Luu sulla scrittura sicura di un file, perché non basta creare un undo log e poi modificare il file?
  a: "Perché le operazioni possono essere riordinate o interrotte: servono fsync su registro, file e cartella, un checksum per riconoscere un registro incompleto e la gestione degli errori."
deep: Il comportamento cambia con la modalità di ext3 ed ext4, filesystem (sistemi che organizzano i file sul disco) molto usati su Linux. Con data=journal (tutti i dati passano prima dal journal, il registro del filesystem) l'ordine delle operazioni regge. Con data=ordered le scritture possono essere riordinate, e senza fsync si può modificare il file prima di aver scritto il registro. Con data=writeback il registro può contenere byte casuali, per questo serve il checksum.
image_subjects:
  - en:File system
  - en:Fsync
  - en:Atomicity (database systems)
image:
  key: 2a707747e8602b9de9fab83f.webp
  w: 800
  h: 1184
  credit: Golftheman
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Operating_system_placement.svg
  article: en:File system
  subject: Schema della collocazione del sistema operativo
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T02:21:19.525Z
---

# Scrivere un file senza corromperlo richiede molti passaggi

Secondo Dan Luu, una scrittura su file non è atomica, cioè può fermarsi a metà: se il sistema si blocca o manca la corrente, si può ottenere un contenuto parziale, come «boo» invece di «bar». Una soluzione è un registro di annullamento (undo log), una copia dei dati che stanno per essere sovrascritti. Ma non basta scriverlo: serve ==fsync, una chiamata di sistema che impone l'ordine delle operazioni e svuota le cache (le memorie temporanee dove i dati attendono di essere scritti)==, sia sul registro sia sul file, e anche sulla cartella che contiene il registro. Serve poi un checksum, un controllo che attesta la validità del registro, e bisogna gestire gli errori restituiti dalle chiamate.
