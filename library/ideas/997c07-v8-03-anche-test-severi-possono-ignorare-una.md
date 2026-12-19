---
id: 997c07-v8-03-anche-test-severi-possono-ignorare-una
lang: it
kind: concetto
context: Redis 4.0, i test di PSYNC2
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 997c07939236
  lang: en
  title: Redis PSYNC2 bug post mortem
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/115
anchor: I discovered that the tests never try to mix PSYNC2 with replication of Lua scripts.
anchor_check: exact
quiz:
  q: Perché i test di PSYNC2 di Redis 4.0, pur rigorosi, non hanno scoperto i bug legati agli script Lua?
  a: "Perché non provavano mai a combinare PSYNC2 con la replicazione degli script Lua: una combinazione di funzioni non coperta passa inosservata anche con test severi."
deep: Il difetto della 4.0.4 è stato segnalato da un utente su Twitter e corretto con la 4.0.5 in meno di 45 minuti dalla segnalazione. Dopo l'episodio Salvatore Sanfilippo prevede di migliorare i test, a partire dalla combinazione tra PSYNC2 e script Lua e dalla replicazione PSYNC2 dopo il riavvio di una replica da RDB.
warnings:
  - occhiello di 9 parole (avviso oltre 8)
image_subjects:
  - en:Redis
  - en:Lua (programming language)
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · en:Lua (programming language): immagine già usata da un'idea della stessa fonte"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-18T02:21:06.475Z
---

# Anche test severi possono ignorare una combinazione di funzioni

I test di PSYNC2 (il protocollo di replicazione) in Redis 4.0, sia sulle singole parti sia sulle parti messe insieme, erano molto rigorosi, inclusi quelli che simulano failover continui (il passaggio del ruolo di master a un'altra istanza) verificando la coerenza dei dati a ogni passo. Eppure non provavano mai a combinare PSYNC2 con la replicazione degli script Lua (linguaggio di scripting). Per questo è passato inosservato anche l'errore della correzione in Redis 4.0.4: la funzione che carica gli script va in assert (arresto forzato) se lo script è già in memoria, così una replica che riceveva una sincronizzazione completa andava in crash caricando l'RDB (l'istantanea dei dati su disco).
