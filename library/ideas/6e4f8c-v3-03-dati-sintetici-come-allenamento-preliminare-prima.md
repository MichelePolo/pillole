---
id: 6e4f8c-v3-03-dati-sintetici-come-allenamento-preliminare-prima
lang: it
kind: metodo
topics:
  - economia
  - tecnologia
subtopics:
  - teoria-dei-giochi
  - architettura-software
source:
  id: 6e4f8c8087ce
  lang: en
  title: Financial Market Applications of LLMs
  author: Richard Dewey
  site: The Gradient
  url: https://thegradient.pub/financial-market-applications-of-llms/
anchor: In finance the simulators could be used to coarsely train and optimize trading strategies.
anchor_check: exact
quiz:
  q: Come si propone di usare i dati sintetici nel trading?
  a: Per addestrare e ottimizzare grossolanamente le strategie in simulazione, usando poi i dati reali solo per la calibrazione finale.
image_subjects:
  - en:Synthetic data
  - en:Algorithmic trading
image_miss: "voce senza immagine libera: en:Synthetic data · voce senza immagine libera: en:Algorithmic trading"
deep: Un simulatore di prezzi permette di provare strategie di trading senza pagare il costo di ogni prova sul mercato. Il modello viene dalla robotica, dove i controllori imparano in ambienti simulati e poi vengono rifiniti con esperimenti costosi. La conseguenza è che i dati reali diventano una risorsa scarsa da spendere solo alla fine, e la qualità del simulatore decide quanto la fase preliminare valga davvero.
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-05T09:37:00.747Z
---

# Dati sintetici come allenamento preliminare prima del mercato reale

Il testo propone di generare dati sintetici di prezzi che imitino il mercato, per addestrare e ottimizzare strategie di trading a costo ridotto. Si ispira alla robotica, dove i controllori vengono prima addestrati in simulatori economici e poi calibrati con esperimenti costosi nel mondo reale. Secondo l'autore, i dati reali sarebbero poi usati solo per la messa a punto finale, perché scarsi e preziosi.
