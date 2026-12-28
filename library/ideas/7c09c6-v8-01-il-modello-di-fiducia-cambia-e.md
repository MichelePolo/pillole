---
id: 7c09c6-v8-01-il-modello-di-fiducia-cambia-e
lang: it
kind: concetto
context: Salvatore Sanfilippo (antirez), Redis e gli script Lua
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
  - architettura-software
source:
  id: 7c09c66c2c74
  lang: en
  title: "Redis Lua scripting: several security vulnerabilities fixed"
  author: "Salvatore Sanfilippo (antirez)"
  site: antirez.com
  url: http://antirez.com/news/119
anchor: Honestly when the Redis Lua engine was designed, it was not conceived with this security model of the customer VS the cloud provider in mind.
anchor_check: exact
quiz:
  q: "Perché le librerie Lua di Redis, mai controllate per la sicurezza, sono diventate un rischio nel cloud?"
  a: "Perché erano pensate per utenti fidati, mentre nel cloud i clienti possono inviare qualsiasi dato agli script."
deep: "Le prime falle sono emerse da un controllo del team di sicurezza di Apple, nella libreria cmsgpack scritta dallo stesso Sanfilippo e nella libreria struct; altre le hanno trovate lui e il team di Alibaba. Per chi controlla che cosa arriva al proprio Redis il rischio è limitato; un fornitore cloud, a volte con più clienti sulla stessa infrastruttura, è invece esposto a chiunque si abboni al servizio."
image_subjects:
  - en:Redis
  - en:Lua (programming language)
image_miss: Copertina esclusa in revisione editoriale.
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-15T02:21:04.445Z
---

# Quando cambia il modello di fiducia, il vecchio codice diventa vulnerabile

Quando Salvatore Sanfilippo progettò gli script in Lua di Redis, un database, presuppose che chi accede al server fosse fidato: chi può usare i comandi di Redis, si pensava, può comunque fare danni peggiori. Per questo le librerie Lua incluse non furono esaminate per la sicurezza. Poi i fornitori cloud hanno offerto Redis gestito ai propri clienti, bloccando comandi come CONFIG e DEBUG ma non EVAL ed EVALSHA, che eseguono gli script e sono tra le funzioni più usate. ==Senza che Sanfilippo se ne accorgesse davvero, quelle librerie sono diventate una via d'attacco in un modello di sicurezza per cui non erano state pensate.==
