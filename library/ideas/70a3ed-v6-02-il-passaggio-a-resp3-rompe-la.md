---
id: 70a3ed-v6-02-il-passaggio-a-resp3-rompe-la
lang: it
kind: concetto
context: Antirez, sulla rottura di compatibilità di Redis 6
topics:
  - tecnologia
subtopics:
  - infrastrutture
source:
  id: 70a3ed18feb4
  lang: en
  title: Why RESP3 will be the only protocol supported by Redis 6
  site: antirez.com
  url: http://antirez.com/news/125
anchor: there will be no compatibility mode to switch a Redis 6 server to RESP2
anchor_check: exact
quiz:
  q: Perché Antirez rifiuta di offrire una modalità RESP2 lato server in Redis 6?
  a: Perché un server che risponde in due formati rende il comportamento imprevedibile e aggiunge lavoro e complessità inutili.
deep: Il ragionamento è che un server che può rispondere in entrambi i formati costringe a controllare il protocollo in molti comandi e lascia gli utenti nel passato, in attesa di Redis 7. Con un solo protocollo, chi vuole Redis 6 per le nuove funzioni deve anche aggiornare client e applicazioni, e la diffusione delle nuove librerie viene così spinta in avanti.
image_subjects:
  - en:Redis
  - it:Redis
  - en:Lua (linguaggio di programmazione)
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · voce inesistente: en:Lua (linguaggio di programmazione)"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T16:58:09.360Z
---

# Il passaggio a RESP3 rompe la compatibilità, e va accettato

Secondo Antirez, RESP3 è un miglioramento incrementale, ma introduce incompatibilità reali: ZSCORE restituirà un double invece di una stringa, e gli script Lua vedranno tipi semantici diversi. Le applicazioni andranno aggiornate, oppure le librerie potranno offrire una modalità di compatibilità che riporta le risposte al formato RESP2. Antirez sceglie di non offrire una modalità RESP2 lato server, perché una modalità doppia rende il comportamento del server imprevedibile.
