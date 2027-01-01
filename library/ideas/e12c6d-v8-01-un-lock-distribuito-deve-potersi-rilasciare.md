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
  site: antirez.com
  url: http://antirez.com/news/101
anchor: A distributed lock without an auto release mechanism, where the lock owner will hold it indefinitely, is basically useless.
anchor_check: exact
quiz:
  q: Perché un lock distribuito come Redlock deve avere un rilascio automatico dopo un certo tempo?
  a: Perché se il client che lo detiene si blocca, senza scadenza la risorsa protetta resterebbe inaccessibile per sempre; in cambio, dopo la scadenza la mutua esclusione non è più garantita.
deep: "Il costo della scadenza è un caso difficile: un primo client, rallentato da una pausa del garbage collector (la fase in cui il runtime libera la memoria fermando il programma) o da problemi di scheduling, può provare a lavorare sulla risorsa quando il lock è già scaduto e ceduto a un secondo client. Due client agiscono allora insieme sulla stessa risorsa."
image_subjects:
  - en:Distributed lock manager
  - en:Redis
image_miss: "voce senza immagine libera: en:Distributed lock manager · voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2027-01-01T02:19:54.051Z
---

# Un lock distribuito deve potersi rilasciare da solo

Secondo Salvatore Sanfilippo (antirez), un lock distribuito, cioè un meccanismo con cui più processi su macchine diverse si escludono a vicenda dall'accesso a una risorsa condivisa, senza rilascio automatico è praticamente inutile. Se il client che lo detiene si blocca e non riprende in breve tempo con il suo stato completo, la risorsa protetta resta inaccessibile per sempre: è un deadlock, cioè un blocco reciproco, e un problema di liveness, la capacità del sistema di continuare a fare progressi. Per questo i lock pratici hanno un tempo di vita massimo. ==Dopo la scadenza la mutua esclusione, proprietà principale del lock, non è più garantita==: un altro client può già averlo ottenuto.
