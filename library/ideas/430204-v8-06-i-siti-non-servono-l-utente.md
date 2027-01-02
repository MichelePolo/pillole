---
id: 430204-v8-06-i-siti-non-servono-l-utente
lang: it
kind: storia
context: Dan Luu, l'errore dell'utente medio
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
anchor: sites don't operate on average, they operate in particular domains.
anchor_check: exact
quiz:
  q: Perché, secondo Dan Luu, ragionare sull'utente medio è fuorviante per un sito come Airbnb?
  a: "Perché un sito opera in un ambito specifico: per un sito di viaggi, chi viaggia con connessioni scadenti è proprio un cliente potenziale, non un caso trascurabile."
deep: Brandon fa notare che Airbnb non può nemmeno sostenere che servire chi ha connessioni scarse non porti guadagni, perché viaggiare è lo scopo stesso del sito. Alla fine, dopo vari tentativi falliti di accesso, gli è stato detto di scrivere a un indirizzo email di account disabilitati, da cui non ha ricevuto risposta.
image_subjects:
  - en:Airbnb
  - en:OAuth
  - en:Web browser
image:
  key: 448e9768ba00532b45faed54.webp
  w: 800
  h: 294
  credit: Dllu
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:888_Brannan,_San_Francisco,_2016.jpg
  article: en:Airbnb
  subject: 888 Brannan, San Francisco
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-30T03:34:58.047Z
---

# I siti non servono l'utente medio ma un dominio

Molti sviluppatori progettano pensando a una connessione media e a un utente tipo: clienti ricchi con connessioni veloci, e clienti con connessioni lente che non spendono. Secondo Dan Luu questo può valere in media, ma i siti non operano sulla media, operano in ambiti particolari. Per esempio, Jamie Brandon ha passato tre ore a provare a prenotare una stanza su Airbnb con una rete wifi sovraccarica e probabilmente satellitare. L'accesso con OAuth (login tramite un altro account) non si caricava o girava in un ciclo, e la verifica in due passaggi non funzionava. ==Per un sito di viaggi i viaggiatori con rete scadente sono clienti potenziali, non un caso marginale.==
