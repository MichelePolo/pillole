---
id: e27cae-v8-03-unlink-libera-la-memoria-senza-bloccare
lang: it
kind: concetto
context: Redis 4.0, UNLINK e la liberazione pigra
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: e27cae6f7e6d
  lang: en
  title: The first release candidate of Redis 4.0 is out
  site: antirez.com
  url: http://antirez.com/news/110
anchor: There is a new command called UNLINK that just deletes a key reference in the database
anchor_check: exact
quiz:
  q: In Redis 4.0, che cosa fa il comando UNLINK per non bloccare il server quando si cancella una chiave enorme?
  a: Rimuove subito il riferimento alla chiave dal database e lascia la liberazione della memoria a un thread separato.
deep: Il comando SWAPDB scambia il contenuto di due database. Si popola il DB 1 con la nuova versione dei dati, si esegue SWAPDB 0 1 e si svuota con FLUSHDB ASYNC il database che ora contiene i dati vecchi, poi si ripete con una versione ancora più recente. Il procedimento è possibile solo perché lo svuotamento non blocca più. UNLINK non è il comportamento predefinito di DEL, per ragioni che l'articolo non espone.
image_subjects:
  - it:Redis
  - en:Redis
image_miss: "voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-23T02:20:45.634Z
---

# UNLINK libera la memoria senza bloccare il server

Il comando UNLINK, introdotto in Redis 4.0, toglie subito dal database il riferimento alla chiave e lascia a un thread (flusso di esecuzione indipendente) separato la liberazione della memoria allocata. Se si cancella una chiave enorme con UNLINK invece che con DEL, il server non si blocca. Le opzioni ASYNC dei comandi FLUSHALL e FLUSHDB, che svuotano tutti i database o uno solo, applicano lo stesso principio a interi database. Il nome in codice della funzione è lazy freeing of objects, cioè liberazione pigra degli oggetti. ==Svuotare un intero database non è più un'operazione bloccante.==
