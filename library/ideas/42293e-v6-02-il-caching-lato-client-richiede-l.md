---
id: 42293e-v6-02-il-caching-lato-client-richiede-l
lang: it
kind: concetto
context: Antirez, il caching lato client in Redis
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 42293ef11717
  lang: en
  title: An update about Redis developments in 2019
  site: antirez.com
  url: http://antirez.com/news/126
anchor: without server assistance client side cache invalidation is a nightmare
anchor_check: exact
quiz:
  q: Perché, secondo l'autore, la cache lato client ha bisogno di un supporto dal server?
  a: Perché senza il server è molto difficile invalidare la cache lato client quando i dati cambiano.
deep: Il problema è che il client, senza sapere quando un dato è cambiato sul server, può servire valori vecchi indefinitamente. Gli attributi permetterebbero al server di segnalare le modifiche insieme alle risposte. Per evitare traffico non necessario, la connessione dovrà entrare in una modalità speciale, quindi gli attributi non arriveranno di default.
warnings:
  - corpo di 57 parole (60-120)
image_subjects:
  - en:Redis
  - en:Cache (informatica)
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · voce inesistente: en:Cache (informatica)"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T14:47:25.626Z
---

# Il caching lato client richiede l'aiuto del server

Secondo Salvatore Sanfilippo, il caching lato client diventerà una pratica importante nei sistemi scalabili. Senza un supporto del server, però, invalidare la cache lato client è molto difficile. Per questo RESP3 prevede gli attributi nelle risposte, che servono proprio a comunicare fuori banda queste informazioni. Nella versione 6 di Redis, però, gli attributi non saranno ancora implementati.
