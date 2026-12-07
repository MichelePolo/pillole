---
id: f9ea67-v5-05-perdere-il-canale-di-invalidazione-richiede
lang: it
kind: metodo
context: Antirez, il rischio di perdere il canale di invalidazione
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: f9ea670eb762
  lang: en
  title: Client side caching in Redis 6
  author: Salvatore Sanfilippo (antirez)
  site: antirez.com
  url: http://antirez.com/news/130
anchor: Normally the application will detect the link is severed, and will reconnect again, flushing the current cache
anchor_check: exact
quiz:
  q: Nel tracking di Redis 6, che cosa deve fare il client se perde la connessione che riceve le invalidazioni?
  a: Deve riconnettersi e svuotare la cache locale, oppure accettare per un po' dati possibilmente non aggiornati mentre la cache si ricostruisce.
warnings:
  - occhiello di 9 parole (avviso oltre 8)
image_subjects:
  - it:Redis
image_miss: "voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis"
deep: "Quando il collegamento delle invalidazioni cade, la cache perde il modo di sapere quali dati siano cambiati nel frattempo, e ogni lettura diventa un rischio. Le due strade indicate sono alternative: ricollegarsi e svuotare tutto, oppure tollerare per poco tempo dati un po' vecchi. I messaggi push che il server invia ai client che avevano reindirizzato le invalidazioni permettono di accorgersi del problema alla query successiva."
deep_from: idea
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-06T10:31:02.467Z
---

# Perdere il canale di invalidazione richiede di svuotare la cache

Se la connessione che riceve le invalidazioni cade, il client non sa più quali dati sono cambiati e rischia di servire dati obsoleti. Antirez suggerisce di rilevare la caduta e riconnettersi, svuotando la cache, oppure di accettare per un breve tempo dati leggermente vecchi. Antirez aggiunge che il server avvisa con messaggi push i client che avevano reindirizzato le invalidazioni, così se ne accorgono alla query successiva.
