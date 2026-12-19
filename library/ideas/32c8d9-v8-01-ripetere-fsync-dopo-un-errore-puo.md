---
id: 32c8d9-v8-01-ripetere-fsync-dopo-un-errore-puo
lang: it
kind: storia
context: Craig Ringer, fsync() e PostgreSQL su Linux
topics:
  - tecnologia
subtopics:
  - infrastrutture
  - architettura-software
source:
  id: 32c8d963c5db
  lang: en
  title: "Fsyncgate: errors on fsync are unrecovarable"
  site: danluu.com
  url: https://danluu.com/fsyncgate/
anchor: The retry succeeded, because the prior fsync() cleared the AS_EIO bad page flag.
anchor_check: exact
quiz:
  q: Perché in PostgreSQL su Linux un secondo fsync() dopo un EIO può riuscire pur senza che i dati siano su disco?
  a: Perché il primo fsync() segnala l'errore e cancella il flag d'errore della pagina, quindi il secondo non vede più alcun problema anche se la scrittura è andata persa.
deep: Nel caso osservato PostgreSQL, dopo il fallimento, non aveva fatto avanzare nel file di controllo la posizione da cui ripartire in caso di recupero. Il secondo tentativo di checkpoint, però, ripeteva solo fsync() e non le scritture precedenti. Il sistema è stato recuperato falsificando un backup label (file con il punto di ripartenza) precedente al primo checkpoint errato, per forzare la ripetizione del redo.
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - it:PostgreSQL
  - en:PostgreSQL
image_miss: "licenza non ammessa (PostgreSQL License): PostgreSQL_psql_screenshot.png · licenza non ammessa (BSD): Postgresql_elephant.svg"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-18T02:21:06.546Z
---

# Ripetere fsync() dopo un errore può nascondere una perdita di dati

Secondo Craig Ringer, PostgreSQL assumeva che un fsync() riuscito garantisse la scrittura su disco di tutto ciò che era stato scritto dall'ultimo fsync() *riuscito*. Su Linux la garanzia è più debole: vale solo dall'ultimo fsync() in assoluto. Se la scrittura differita (writeback, cioè il passaggio dalla cache del sistema operativo al disco) fallisce, il primo fsync() restituisce EIO, l'errore di input/output, e cancella il flag d'errore della pagina. Il tentativo successivo ha successo anche se i dati non sono mai arrivati su disco. ==Il checkpoint viene così completato su dati persi.== Il caso è stato osservato in un sistema reale e riprodotto con un test.
