---
id: 4b8028-v8-05-una-correzione-dentro-un-commit-di
lang: it
kind: storia
context: Redis 4.0, la correzione mai riportata
topics:
  - tecnologia
subtopics:
  - architettura-software
  - storia-informatica
source:
  id: 4b8028f2fbc1
  lang: en
  title: A short tale of a read overflow
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/117
anchor: I was working under the feeling that I would merge everything back into 4.0 ASAP.
anchor_check: exact
quiz:
  q: Perché la correzione del bug del radix tree non era arrivata in Redis 4.0?
  a: Perché era dentro un commit sugli Streams e, nel backporting dal ramo unstable, veniva saltata insieme agli altri commit della feature.
deep: "Il confronto con diff (lo strumento che mostra le differenze tra due versioni di un file) di rax.c tra il ramo unstable e Redis 4.0 ha mostrato la differenza: la funzione che antirez leggeva non era quella compilata nel binario dell'utente. Il sospetto è venuto dopo che Fedor Indutny aveva notato la discrepanza tra C e assembler."
image_subjects:
  - en:Redis
  - it:Redis
  - it:Git
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · pagina di disambiguazione: it:Git"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T02:21:19.494Z
---

# Una correzione dentro un commit di feature viene persa

Antirez aveva corretto il bug del radix tree circa dieci mesi prima, durante lo sviluppo degli Streams di Redis (una struttura dati per sequenze di messaggi). La correzione però non arrivò nel ramo stabile 4.0: nel backporting (il riporto nei rami stabili delle correzioni fatte nel ramo di sviluppo, unstable) la correzione stava dentro un commit (una modifica salvata nella cronologia del codice) sugli Streams, e continuava a essere saltata. Lavorava convinto di riunire presto tutto in 4.0, e non fu così. La lezione che ne trae: ==una correzione non specifica di una feature (una nuova funzionalità) va in un commit separato==, altrimenti si perde con essa. Per due giorni di debug aveva inseguito un bug assente nella versione che stava testando.
