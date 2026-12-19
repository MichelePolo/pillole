---
id: aec3e5-v8-02-le-impostazioni-sicure-se-disattivabili-riducono
lang: it
kind: concetto
context: Redis 4.0, le istanze ancora esposte
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
source:
  id: aec3e5f54673
  lang: en
  title: Clarifications on the Incapsula Redis security report
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/118
anchor: I think this is a lesson about safe defaults that can be trivially disabled by users.
anchor_check: exact
quiz:
  q: Perché secondo antirez le impostazioni sicure di Redis, come la modalità protetta, non rendono rari gli incidenti?
  a: "Perché si disattivano facilmente: alcune immagini di macchine virtuali le rimuovono in automatico e alcuni utenti non sanno nemmeno di usare Redis, quindi riducono gli incidenti solo in parte."
deep: "Antirez individua tre tipi di utenti che nessuna impostazione può correggere: chi non si preoccupa, chi non sa nemmeno di avere installato Redis perché arriva come componente richiesto da altro software, e chi usa immagini già configurate."
image_subjects:
  - en:Redis
  - en:Shodan (search engine)
  - it:Redis
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · voce inesistente: en:Shodan (search engine) · voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T00:35:20.745Z
---

# Le impostazioni sicure, se disattivabili, riducono solo in parte gli incidenti

Secondo antirez, autore di Redis, le impostazioni predefinite sicure che l'utente può disattivare con facilità hanno un effetto limitato. Dopo l'introduzione della modalità protetta, una ricerca su Shodan, un motore che cataloga i server esposti, sembrava mostrare che funzionasse: la maggior parte delle istanze aperte rispondeva «-DENIED». Il conteggio per versione ha però rivelato molte istanze 4.0 ancora esposte, meno delle 3.0 ma comunque tante. Alcune immagini di macchine virtuali, inoltre, rimuovono la modalità protetta nello script di installazione perché dà fastidio, e diventando popolari diffondono istanze senza protezione. ==Una protezione disattivabile riduce di una certa percentuale gli incidenti, ma non li rende rari.==
