---
id: aec3e5-v8-03-le-acl-di-redis-limitano-i
lang: it
kind: concetto
context: Redis 6, le ACL e il comando CONFIG
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
  - architettura-software
source:
  id: aec3e5f54673
  lang: en
  title: Clarifications on the Incapsula Redis security report
  site: antirez.com
  url: http://antirez.com/news/118
anchor: If you connect without any credential, Redis will log in the client automatically using the “default” user, that can do everything applications normally do, but will deny all the administrative commands.
anchor_check: exact
quiz:
  q: Come le ACL previste per Redis 6 dovrebbero rendere più difficile compromettere un'istanza esposta?
  a: Chi si connette senza credenziali entra come utente «default», che può fare ciò che serve alle applicazioni ma non i comandi amministrativi come CONFIG.
deep: "Resta però un limite: il comando EVAL esegue script Lua (un linguaggio di scripting leggero) e deve restare attivo per impostazione predefinita, perché è una funzione fondamentale. Redis offre un ambiente Lua con sandbox, cioè isolato, ma antirez ricorda che le sandbox sono sempre imperfette e spesso sono più un esercizio per trovare come evaderne che una soluzione a tenuta stagna."
image_subjects:
  - en:Redis
  - en:Access-control list
  - it:Redis
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · voce senza immagine libera: en:Access-control list, e voce senza immagine libera: it:Lista di controllo degli accessi · voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T00:35:20.746Z
---

# Le ACL di Redis limitano i danni dopo l'accesso

Un limite di fondo del modello di sicurezza di Redis è che il server si può riconfigurare con i comandi normali della sua API (l'insieme dei comandi con cui i programmi lo usano), come CONFIG. È una funzione preziosa, ma una volta ottenuto l'accesso rende molto più facile violare l'intera istanza, mentre le applicazioni comuni non hanno bisogno di quel livello di privilegi. Per Redis 6 antirez pianifica le ACL (liste di controllo degli accessi): chi si connette senza credenziali entra come utente «default», che può fare ciò che serve alle applicazioni ma non i comandi amministrativi. Le connessioni locali sarebbero registrate come «admin». ==Le istanze esposte resteranno, ma comprometterle del tutto sarà più difficile.==
