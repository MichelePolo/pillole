---
id: 072ab7-v8-04-i-dischi-sbagliano-molto-piu-di
lang: it
kind: dato
context: Dan Luu, gli errori reali dei dischi
topics:
  - tecnologia
subtopics:
  - infrastrutture
source:
  id: 072ab75b9a9a
  lang: en
  title: Files are fraught with peril
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/deconstruct-files/
anchor: Depending on the type of drive, 2e-9 is 2 gigabits, or 250 MB, 500 thousand to 5 million times worse than stated on datasheets
anchor_check: exact
quiz:
  q: Che cosa mostrano le misure di Microsoft e Facebook sugli errori irrecuperabili degli SSD rispetto alle schede tecniche dei produttori?
  a: Che i tassi di errore reali sono molto più alti di quelli dichiarati, fino a milioni di volte, quindi non ci si può fidare dei dati di scheda.
deep: "Secondo i valori dichiarati, leggere per intero un hard disk consumer da 10 TB dà in media 0,8 errori. Anche le altre promesse sono fragili: Luke Leighton ha provato sei SSD con protezione dalla perdita di corrente e quattro, cioè tutti tranne gli Intel, hanno fallito. Un SSD logoro può per specifica conservare i dati solo da tre mesi a un anno."
warnings:
  - occhiello di 10 parole (avviso oltre 8)
image_subjects:
  - en:Hard disk drive
  - en:Solid-state drive
  - en:Error correction code
image:
  key: 214f17ff1f4cdc149d202c4a.webp
  w: 800
  h: 1053
  credit: User5515
  license: CC0
  page: https://commons.wikimedia.org/wiki/File:ST3320620AS.jpg
  article: en:Hard disk drive
  subject: Disco rigido Seagate Barracuda
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T02:21:19.527Z
---

# I dischi sbagliano molto più di quanto dichiarano

Le schede tecniche dichiarano un tasso di errori irrecuperabili di 1e-14 per gli hard disk consumer (per uso domestico) e 1e-16 per gli SSD enterprise (dischi a stato solido per uso professionale), cioè un errore ogni 1e14 bit letti per un hard disk consumer. Le misure sul campo sono peggiori: Narayanan e colleghi (Microsoft) hanno osservato tassi da 1e-11 a 6e-14 sugli SSD, e Meza e colleghi (Facebook) da 2e-9 a 6e-11. ==Il valore peggiore è milioni di volte superiore a quello dichiarato==, a seconda della classe di disco. Gli SSD usano codici di correzione degli errori (ECC) perché la flash ad alta densità è molto inaffidabile, con tassi grezzi tra 1e-1 e 1e-8.
