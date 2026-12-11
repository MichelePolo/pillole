---
id: 85dacf-v6-01-metriche-storiche-interrogabili-valgono-piu-dei
lang: it
kind: concetto
context: Dan Luu, sul sistema LongTermMetrics di Twitter
topics:
  - tecnologia
subtopics:
  - infrastrutture
  - architettura-software
source:
  id: 85dacff3090a
  lang: en
  title: A simple way to get more value from metrics
  site: danluu.com
  url: https://danluu.com/metrics-analytics/
anchor: the ability to query metrics data across all hosts and all services and over any period of time (since inception)
anchor_check: exact
quiz:
  q: Nel sistema LongTermMetrics di Twitter, qual è la capacità che distingue i dati storici dai dashboard di monitoraggio?
  a: Permettere query arbitrarie su tutti i servizi e gli host, su qualunque periodo di tempo.
deep: Il sistema è stato costruito in circa un giorno di lavoro, e ha prodotto ottimizzazioni per milioni di dollari. Il trucco è stato memorizzare solo lo 0,1% o lo 0,01% delle metriche che riguardano prestazioni e capacità, riscrivendole in formato colonnare. Così le query su tutti i servizi diventano pratiche, mentre con i dati grezzi andavano in timeout.
image_subjects:
  - en:Twitter
  - en:Time series
image:
  key: 5287bacad7a03c70fa83cffc.webp
  w: 800
  h: 800
  credit: X Corp.
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:X_(formerly_Twitter)_logo_late_2025.svg
  article: en:X (social network)
  subject: Logo di X
  bg: "#ffffff"
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T18:19:23.751Z
---

# Metriche storiche interrogabili valgono più dei dashboard

Il sistema LongTermMetrics è nato per fare domande arbitrarie su tutti i servizi e gli host nel tempo, cosa che i dashboard di monitoraggio non permettono. Dan Luu sostiene che ==il valore sta nel poter interrogare i dati storici su larga scala==, perché molte domande sull'uso di risorse e sulle configurazioni non si possono prevedere in anticipo. Una volta che i dati sono disponibili, la lista delle configurazioni sbagliate emerge da una semplice query invece che da un'ispezione manuale.
