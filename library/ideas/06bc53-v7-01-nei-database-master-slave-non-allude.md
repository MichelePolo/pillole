---
id: 06bc53-v7-01-nei-database-master-slave-non-allude
lang: it
kind: concetto
context: Antirez, master e slave in Redis
topics:
  - tecnologia
  - filosofia
subtopics:
  - architettura-software
  - etica
source:
  id: 06bc53f12821
  lang: en
  title: On Redis master-slave terminology
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/122
anchor: I don’t believe that terminology out of context is offensive
anchor_check: exact
quiz:
  q: Secondo antirez, perché i termini master e slave usati in Redis non sono offensivi?
  a: Perché una parola fuori contesto non è offensiva in sé, e nei database non si riferisce alla schiavitù.
deep: La sua obiezione è anche pratica. Cambiare i nomi significherebbe riscrivere la documentazione, dichiarare obsoleta l'API e aggiungerne una nuova, modificare i campi di INFO, tutto per un sottoinsieme di persone sensibili al tema. Antirez dice di non credere in questa battaglia. La discussione è nata quando uno sviluppatore ha letto il change log di Redis 5.0 RC5 e si è lamentato che i termini fossero rimasti.
image_subjects:
  - en:Redis
  - it:Redis
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis"
prompt_version: v7
model: claude-sonnet-5-5
created: 2026-12-12T02:20:11.458Z
---

# Nei database master-slave non allude alla schiavitù

Secondo antirez, nel sistema Redis i termini master e slave indicano ruoli diversi nella replicazione e non hanno alcun legame con la schiavitù. Li ha ripresi da MySQL e all'epoca erano il modo in cui si chiamavano quelle parti di Redis. Il suo argomento è che ==una parola fuori contesto non è offensiva in sé==: conta l'ambito in cui la si usa. Per questo non vede ragione di cambiare la terminologia solo per accontentare una parte di chi la trova sgradevole.
