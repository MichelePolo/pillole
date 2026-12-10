---
id: 42293e-v6-01-resp3-deve-semplificare-i-client-non
lang: it
kind: concetto
context: Antirez, il design dei client Redis con RESP3
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 42293ef11717
  lang: en
  title: An update about Redis developments in 2019
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/126
anchor: The goal of RESP3, as I already blogged in these pages, is to actually simplify the clients landscape.
anchor_check: exact
quiz:
  q: Nel protocollo RESP3 di Redis, perché i client possono rinunciare a conoscere in anticipo la struttura dei comandi?
  a: Perché il protocollo è abbastanza semantico da indicare al client la forma della risposta, senza bisogno di conversioni manuali.
deep: Oggi ogni libreria client per Redis tende a reinventare un'interfaccia di alto livello, con conversioni e firme di comando scritte a mano. Il risultato è che passare da un client all'altro in linguaggi diversi significa imparare un'API nuova. Con RESP3 la risposta porta con sé il tipo, quindi la conversione non serve più.
image_subjects:
  - en:Redis
  - en:Salvatore Sanfilippo
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · en:Salvatore Sanfilippo: immagine già usata da 3 idee"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T14:47:25.625Z
---

# RESP3 deve semplificare i client, non complicarli

Lo scopo di RESP3, secondo Salvatore Sanfilippo (antirez), creatore di Redis, è semplificare l'ecosistema dei client. Un client dovrebbe poter inviare comandi senza conoscerne in anticipo la struttura, perché il protocollo stesso dice al client com'è fatta una risposta. L'obiettivo è un'API che sia quella di Redis e non l'invenzione del singolo autore del client, con la possibilità di aggiungere in futuro livelli di astrazione più alti, purché sia presente una base comune condivisa.
