---
id: f9ea67-v5-04-un-connettore-separato-puo-ricevere-le
lang: it
kind: concetto
context: Antirez, il reindirizzamento delle invalidazioni in Redis 6
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: f9ea670eb762
  lang: en
  title: Client side caching in Redis 6
  author: Salvatore Sanfilippo (antirez)
  site: antirez.com
  url: http://antirez.com/news/130
anchor: It is perhaps, in that case, much better to use another application thread, and a different client connection
anchor_check: exact
quiz:
  q: Perché, nel tracking di Redis 6, può convenire ricevere le invalidazioni su una connessione diversa da quella dei comandi?
  a: Perché un client bloccante non può leggere in modo continuo i messaggi di invalidazione sulla stessa connessione, mentre un thread dedicato li riceve senza complicare la logica applicativa.
image_subjects:
  - it:Redis
image_miss: "voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis"
deep: Un client che non legge gli eventi in modo continuo, perché bloccante, non riceverebbe in tempo le invalidazioni se condividesse il collegamento usato per i comandi. Separare la ricezione su una connessione dedicata toglie questo conflitto e lascia il lavoro di invalidazione in un canale a sé. Il beneficio pratico riguarda anche i pool di connessioni, dove il codice di gestione resta più semplice perché ogni parte ha un compito preciso.
deep_from: idea
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-06T10:31:02.466Z
---

# Una connessione separata può ricevere le invalidazioni

Un client bloccante, che non legge gli eventi in modo continuo, avrebbe difficoltà a ricevere messaggi di invalidazione sulla stessa connessione usata per i comandi. Per questo Redis permette di reindirizzare le invalidazioni verso un'altra connessione, dedicata a riceverle, magari un thread separato. Così il lavoro di invalidazione resta isolato e più semplice da gestire, anche con pool di connessioni.
