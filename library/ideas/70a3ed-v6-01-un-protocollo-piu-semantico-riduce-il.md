---
id: 70a3ed-v6-01-un-protocollo-piu-semantico-riduce-il
lang: it
kind: concetto
context: Antirez, sul protocollo RESP3 di Redis 6
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 70a3ed18feb4
  lang: en
  title: Why RESP3 will be the only protocol supported by Redis 6
  site: antirez.com
  url: http://antirez.com/news/125
anchor: the returned reply should not require any filtering that is ad-hoc for specific commands
anchor_check: exact
quiz:
  q: Nel protocollo RESP3 di Redis, che cosa dovrebbe permettere al client di fare la regola di conversione dei tipi di risposta?
  a: Tradurre ogni risposta nel tipo corrispondente del linguaggio senza filtri specifici per ogni comando.
deep: Con RESP2, un comando poteva funzionare grazie a meccanismi come il "method missing" e poi cambiare tipo di risposta quando veniva implementato davvero nella libreria, creando un'incompatibilità sottile. Nella visione di Antirez, HGETALL restituisce una mappa, LRANGE un array ed EXISTS un booleano, e il client dovrebbe solo tradurre questi tipi.
image_subjects:
  - en:Redis
  - it:Redis
  - en:Protocol Buffers
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · voce senza immagine libera: en:Protocol Buffers"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T16:58:09.359Z
---

# Un protocollo più semantico riduce il lavoro dei client

RESP3 introduce tipi di risposta più ricchi di RESP2, come mappe, insiemi e booleani, così che ogni risposta porti con sé il tipo di dato appropriato. L'obiettivo è ==un client che non debba filtrare le risposte comando per comando==: basta una regola fissa per convertire ogni tipo RESP3 nel tipo corrispondente del linguaggio. In questo modo anche i comandi nuovi funzionano senza che la libreria li conosca in modo specifico, cosa che con RESP2 spesso non accadeva.
