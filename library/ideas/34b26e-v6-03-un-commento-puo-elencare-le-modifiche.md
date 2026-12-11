---
id: 34b26e-v6-03-un-commento-puo-elencare-le-modifiche
lang: it
kind: concetto
context: Redis, il commento sul tipo di oggetto
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 34b26e97dad4
  lang: en
  title: "Writing system software: code comments."
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/124
anchor: Specifically a checklist comment does one or both of the following things
anchor_check: exact
quiz:
  q: Nel tipo di oggetto di Redis, che cosa deve ricordare chi aggiunge un nuovo ID di tipo?
  a: Di aggiornare anche la funzione getTypeNameByID(), che associa l'ID al nome del tipo.
deep: "Lo stesso schema compare in blocked.c: chi introduce un nuovo tipo di operazione bloccante deve modificare unblockClient() e replyToBlockedClientTimedOut(), e aggiornare clusterRedirectBlockedClientIfNeeded() quando l'operazione attende cambiamenti su chiavi. Il limite del metodo è evidente: il vincolo vive nei commenti e non nel compilatore, quindi resta valido solo finché qualcuno lo legge."
image_subjects:
  - en:Redis
  - en:Code comment
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · en:Code comment: immagine già usata da un'idea della stessa fonte"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T08:22:36.532Z
---

# Un commento può elencare le modifiche collegate

Certe parti del codice non si possono centralizzare: in Redis il tipo di un oggetto è codificato con 4 bit, quindi non esiste una struttura tipo a cui collegarsi. Quando questo accade, un commento checklist avverte il lettore di ricordarsi le modifiche altrove: se aggiungi un nuovo ID di tipo, devi aggiornare anche la funzione che restituisce il nome del tipo. Il commento non spiega il codice che tocca, ma indica le regole da rispettare quando lo si modifica. ==È un promemoria per il futuro autore.==
