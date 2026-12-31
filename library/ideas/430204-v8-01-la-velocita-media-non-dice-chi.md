---
id: 430204-v8-01-la-velocita-media-non-dice-chi
lang: it
kind: concetto
context: Dan Luu, il peso delle pagine web
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: 430204aba550
  lang: en
  title: How web bloat impacts users with slow connections
  author: "Dan Luu"
  site: danluu.com
  url: https://danluu.com/web-bloat/
anchor: The flaw in the “page weight doesn’t matter because average speed is fast” is that if you average the connection of someone in my apartment building
anchor_check: exact
quiz:
  q: "Perché la velocità media di connessione non dimostra che il peso delle pagine sia irrilevante?"
  a: "Perché chi ha una connessione lentissima non carica comunque le pagine pesanti."
deep: "Quando Luu lavorava a Google, gli raccontarono di un'ottimizzazione dopo la quale i tempi di caricamento misurati erano saliti invece di scendere. Il prodotto era diventato usabile con connessioni lente, e così era arrivato molto più traffico dall'Africa."
image_subjects:
  - en:Dan Luu
  - en:Web page
  - en:Akamai Technologies
image_miss: Copertina esclusa in revisione editoriale.
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-30T03:34:58.043Z
---

# La velocità media di internet nasconde chi resta escluso

Si sente dire che il peso delle pagine web non conta, perché la velocità media di connessione nel mondo è alta: un rapporto dell'azienda Akamai del 2014 la indicava in 3,9 megabit al secondo. Per Dan Luu il ragionamento non regge. Facendo la media tra una connessione da 1 gigabit al secondo, come quella del suo palazzo, e un modem telefonico da 56 kilobit, si ottengono circa 500 megabit al secondo. ==Ma chi ha il modem non riuscirà comunque a caricare un sito da 5 megabyte.== Nel rapporto Akamai del 2016 ci sono interi paesi in cui oltre il 90% degli indirizzi IP è più lento di quella media.
