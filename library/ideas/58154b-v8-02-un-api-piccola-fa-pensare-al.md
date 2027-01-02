---
id: 58154b-v8-02-un-api-piccola-fa-pensare-al
lang: it
kind: metodo
context: Disque, l'API pensata per il problema
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 58154bf75a1e
  lang: en
  title: Disque 1.0 RC1 is out!
  site: antirez.com
  url: http://antirez.com/news/100
anchor: a simple and small API that does not force the user to think at the details of *this specific* implementation
anchor_check: exact
quiz:
  q: Quale criterio di progetto ha guidato l'API di Disque, la coda di messaggi di Sanfilippo?
  a: Un'API semplice e piccola, che porta l'utente a pensare al problema di messaggistica e non ai dettagli dell'implementazione, affiancata da strumenti per osservare e fare debug del sistema.
deep: Sanfilippo collega questa scelta all'obiettivo di rendere piacevole e stimolante lavorare con un sistema di code. Sostiene anche che i sistemi AP, cioè quelli che in caso di partizione di rete privilegiano la disponibilità, si accordano bene con le code di messaggi per ottenere robustezza operativa. Lo dice però come una sua opinione, ancora da provare sul campo.
prompt_version: v8
model: claude-sonnet-5-5
created: 2027-01-02T02:20:23.648Z
---

# Un'API piccola fa pensare al problema, non all'implementazione

Nel progettare Disque, una coda di messaggi, Salvatore Sanfilippo ha puntato su un'API (l'interfaccia con cui i programmi usano il sistema) semplice e ridotta. Lo scopo è che chi la usa non debba pensare ai dettagli di quella specifica implementazione, ma al problema generale della messaggistica che ha davanti. A questo si aggiungono strumenti di introspezione, cioè funzioni per guardare dentro il sistema mentre lavora. ==Un sistema non opaco è un sistema che si può osservare e correggere==: così il debug resta possibile.
