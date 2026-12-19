---
id: 32c8d9-v8-05-l-i-o-diretto-costerebbe-a
lang: it
kind: concetto
context: Robert Haas, il costo dell'I/O diretto per PostgreSQL
topics:
  - tecnologia
subtopics:
  - infrastrutture
  - architettura-software
source:
  id: 32c8d963c5db
  lang: en
  title: "Fsyncgate: errors on fsync are unrecovarable"
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/fsyncgate/
anchor: applications that want more information should use O_DIRECT
anchor_check: exact
quiz:
  q: Perché per PostgreSQL passare all'I/O diretto per ottenere un controllo migliore sugli errori sarebbe un cambiamento enorme?
  a: Perché oggi il database lascia gran parte della memoria al sistema operativo; con l'I/O diretto dovrebbe gestire da sé una cache molto più grande, comprese le allocazioni per ordinamenti e tabelle hash.
deep: Craig Ringer aggiunge che l'I/O diretto sposta sul database la conoscenza del sottosistema di storage e la pianificazione delle scritture, e richiederebbe gruppi di thread (flussi di esecuzione paralleli) dedicati alle scritture bloccanti. Bruce Momjian ricorda che è l'approccio seguito da Oracle, pur senza proporlo per PostgreSQL.
image_subjects:
  - it:PostgreSQL
  - en:Robert Haas
image_miss: "licenza non ammessa (PostgreSQL License): PostgreSQL_psql_screenshot.png · pagina di disambiguazione: en:Robert Haas"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-18T02:21:06.574Z
---

# L'I/O diretto costerebbe a PostgreSQL un'enorme riscrittura

Per gli sviluppatori del kernel Linux, ricorda Peter Geoghegan citando Ted Ts'o, chi vuole un controllo fine sugli errori dovrebbe usare O_DIRECT, cioè l'I/O che aggira la cache del sistema operativo. Robert Haas spiega perché per PostgreSQL non è semplice. Oggi il database tiene una cache piccola, per esempio 8 GB su 200 GB di memoria, e lascia al sistema operativo il resto, che può crescere e ridursi secondo il bisogno. Con l'I/O diretto la cache dovrebbe diventare enorme e anche la memoria per ordinamenti e tabelle hash (strutture per ritrovare dati in fretta) verrebbe allocata al suo interno. ==Sarebbe un cambio architetturale profondo==, e il database si adatterebbe peggio agli altri programmi sulla stessa macchina.
