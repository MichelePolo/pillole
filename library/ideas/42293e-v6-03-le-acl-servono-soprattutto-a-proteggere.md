---
id: 42293e-v6-03-le-acl-servono-soprattutto-a-proteggere
lang: it
kind: concetto
context: Antirez, le ACL di Redis
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
source:
  id: 42293ef11717
  lang: en
  title: An update about Redis developments in 2019
  site: antirez.com
  url: http://antirez.com/news/126
anchor: the main goal of the feature is *operational*
anchor_check: exact
quiz:
  q: Nel caso di Redis, perché conviene limitare i comandi di un utente con le ACL invece di affidarsi al codice delle librerie esterne?
  a: Perché una libreria trovata online potrebbe contenere comandi distruttivi come FLUSHALL, e le ACL impediscono di eseguirli sul server.
deep: "Prima delle ACL, la protezione era affidata a trucchi come rinominare i comandi, che non impedivano davvero l'uso di un comando e rendevano più difficile la gestione. Il caso di una libreria trovata online è emblematico: si valuta il codice dal comportamento visibile, ma non si legge riga per riga, quindi il controllo deve stare nel server."
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T14:47:25.626Z
---

# Le ACL servono soprattutto a proteggere le operazioni

Secondo Salvatore Sanfilippo, lo scopo principale delle ACL di Redis non è la sicurezza per i clienti aziendali, ma l'operatività. Con le ACL si può impedire che una libreria o uno sviluppatore esegua comandi distruttivi come FLUSHALL o comandi costosi come KEYS, anche per errore. Le ACL offrono anche l'autenticazione degli utenti, ma è un effetto secondario rispetto al controllo dei comandi.
