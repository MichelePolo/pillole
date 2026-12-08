---
id: 7ee1bc-v3-03-il-campionamento-a-un-minuto-nasconde
lang: it
kind: storia
topics:
  - tecnologia
subtopics:
  - infrastrutture
source:
  id: 7ee1bc77600b
  lang: en
  title: Some latency measurement pitfalls
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/latency-pitfalls/
anchor: We've all seen incidents where some bursty, sub-minutely event, is the cause of a problem.
anchor_check: exact
quiz:
  q: Che cosa può fare una metrica raccolta ogni minuto quando la causa di un incidente dura pochi secondi?
  a: Può non mostrare la causa, perché l'evento breve viene mediato o perso nell'aggregazione.
image_subjects:
  - en:Cache (computing)
  - en:Data center
deep: "Una media su un minuto distribuisce un evento di pochi secondi su tutta la finestra, e il picco scompare. Nel caso descritto, il segnale che indicava la causa, cioè i server marcati come morti dopo troppi errori, era visibile solo a risoluzione più fine. Il dettaglio cambia la diagnosi: a minuti l'effetto resta senza origine, mentre con dati fini il meccanismo diventa leggibile. Un incidente breve può quindi restare invisibile proprio dove si guarda di più."
deep_from: idea
image:
  key: abcabe1b88059bfebf7c37db.webp
  w: 800
  h: 350
  credit: Traced by Stannered
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Cache,basic.svg
  article: en:Cache (computing)
  subject: Schema del funzionamento di una cache
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-28T10:34:15.262Z
---

# Il campionamento a un minuto nasconde gli eventi brevi

Le metriche raccolte con risoluzione di un minuto possono non mostrare la causa di un problema quando questa dura solo pochi secondi. Nel caso descritto, una cache mostrava un forte aumento di latenza all'istante zero, seguito da trenta secondi di traffico quasi nullo. Il motivo era un meccanismo distribuito che marcava i server come morti dopo troppi errori. Vedere i dati a risoluzione più fine ha reso subito chiaro il meccanismo che causava errori e latenza. ==Eventi brevi possono essere la causa di incidenti che la vista a minuti non rivela.==
