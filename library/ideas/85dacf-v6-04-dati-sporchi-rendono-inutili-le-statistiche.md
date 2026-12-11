---
id: 85dacf-v6-04-dati-sporchi-rendono-inutili-le-statistiche
lang: it
kind: metodo
context: Dan Luu, sui dati grezzi nei sistemi di metriche
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 85dacff3090a
  lang: en
  title: A simple way to get more value from metrics
  site: danluu.com
  url: https://danluu.com/metrics-analytics/
anchor: a value that's supposed to be beween 0 and 1 would have a few percent of values outside this range
anchor_check: exact
quiz:
  q: Perché i valori fuori intervallo nelle tabelle di metriche sono un problema per l'analisi, secondo l'autore della fonte?
  a: Rendono privi di senso i percentili di coda e le medie, perché pochi valori estremi alterano i risultati.
deep: Luu ha rifiutato molte tabelle proposte da altri per questo motivo, ma una delle tabelle più utili, contribuita da Kunal Trivedi, non rispettava lo standard e ha generato parte dei maggiori risparmi. Il suo rimpianto è che tabelle di qualità inferiore, pulite più tardi o mai, avrebbero prodotto un impatto molto maggiore a costo quasi nullo.
warnings:
  - occhiello di 9 parole (avviso oltre 8)
image_subjects:
  - en:Data cleansing
  - en:Percentile
image_miss: "voce senza immagine libera: en:Data cleansing, e voce senza immagine libera: it:Data cleaning · voce senza immagine libera: en:Percentile, e voce senza immagine libera: it:Centile"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T18:19:23.752Z
---

# Dati sporchi rendono inutili le statistiche di coda

Quando si scrivono tabelle di metriche per l'analisi, i valori che dovrebbero stare tra 0 e 1 spesso contengono qualche percentuale di valori fuori intervallo, come 2^32. Questi valori rendono privi di senso i percentili di coda e le medie. Dan Luu sostiene che conviene separare una fase di scrittura di dati grezzi da una di pulizia, permettendo tabelle beta che possono essere ripulite in seguito, invece di rifiutare tutto ciò che non è perfetto.
