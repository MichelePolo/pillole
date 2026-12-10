---
id: 70a3ed-v6-03-una-transizione-lunga-protegge-gli-utenti
lang: it
kind: metodo
context: Antirez, sulla strategia di transizione a RESP3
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
anchor: Redis 5 will be fully supported for 2 years after the release of Redis 6
anchor_check: exact
quiz:
  q: Come propone Antirez di gestire la compatibilità per gli script Lua durante il passaggio a RESP3?
  a: Con una chiamata esplicita, redis.resp2_compat(), attivata script per script, senza configurazione globale.
deep: La scelta di far dipendere la compatibilità da una chiamata nello script, e non da una configurazione globale, serve a evitare che lo stesso server risponda in modi diversi a seconda di come è configurato. Il post è stato poi parzialmente rivisto dopo un suggerimento di Marc Gravell, che propone di cambiare protocollo per singola connessione.
image_subjects:
  - en:Redis
  - it:Redis
  - en:Lua (linguaggio di programmazione)
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · voce inesistente: en:Lua (linguaggio di programmazione)"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T16:58:09.361Z
---

# Una transizione lunga protegge gli utenti

Per attenuare la rottura, Antirez propone tre misure: Redis 5 riceverà supporto completo per due anni dopo l'uscita di Redis 6, con le correzioni critiche riportate all'indietro; la versione instabile passerà a RESP3 con un mese di anticipo, così molti utenti la proveranno per tempo; e gli script Lua potrebbero attivare una modalità di compatibilità per singolo script, tramite una chiamata esplicita. Il server si comporterebbe sempre allo stesso modo, indipendentemente dalla configurazione.
