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
  site: danluu.com
  url: https://danluu.com/web-bloat/
anchor: The flaw in the “page weight doesn’t matter because average speed is fast” is that if you average the connection of someone in my apartment building
anchor_check: exact
quiz:
  q: Perché, secondo Dan Luu, la velocità media globale di connessione non dimostra che il peso delle pagine web sia irrilevante?
  a: "Perché la media mescola connessioni velocissime e lentissime: chi ha una connessione molto lenta non riesce a caricare pagine pesanti, qualunque sia il valore medio."
deep: "Luu ammette che il peso della pagina non è l'unico fattore: si può costruire una pagina minuscola che si carica lentamente, o una pagina enorme che si carica bene perché il contenuto pesante non blocca il resto. Resta però il fatto che il peso totale è abbastanza correlato al tempo di caricamento."
image_subjects:
  - en:Dan Luu
  - en:Web page
  - en:Akamai Technologies
image:
  key: fa64490773c43f3743cbaf67.webp
  w: 800
  h: 513
  credit: Screenshot by AHollender (WMF)
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Platypus_article_on_Vector_2022.png
  article: en:Web page
  subject: Articolo di Wikipedia su Vector 2022
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-30T03:34:58.043Z
---

# La velocità media non dice chi resta escluso

Si sente dire che il peso delle pagine web non conta, perché la velocità media di connessione nel mondo è alta: un rapporto di Akamai (azienda che distribuisce contenuti web) del 2014 indicava 3,9 megabit al secondo. Secondo Dan Luu il ragionamento è sbagliato, perché una media nasconde gli estremi. Se si fa la media tra chi abita in un edificio cablato a 1 Gbps (un gigabit al secondo) e chi usa un modem a 56k (connessione telefonica a 56 kilobit al secondo), si ottengono circa 500 Mbps, ma chi ha il modem non riuscirà comunque a caricare un sito da 5 MB. ==Un valore medio non descrive nessun utente reale.== Nel rapporto Akamai del 2016 ci sono interi paesi in cui più del 90% degli indirizzi IP è più lento di quella media.
