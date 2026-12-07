---
id: b58c03-v3-01-il-rumore-termico-puo-trasportare-dati
lang: it
kind: concetto
topics:
  - tecnologia
  - fisica
subtopics:
  - infrastrutture
  - termodinamica
source:
  id: b58c03f2cf06
  lang: en
  title: Thermal noise system transmits data without an active radio signal
  author: Isabelle Dumé
  site: Physics World
  url: https://physicsworld.com/a/thermal-noise-system-transmits-data-without-an-active-radio-signal/
anchor: they manipulated the thermal noise produced by tiny voltage oscillations in an electrical conductor
anchor_check: exact
quiz:
  q: Come fa il sistema a trasmettere bit senza generare un segnale radio attivo?
  a: Altera il rumore termico riflesso dall'antenna, passando tra circuito aperto e circuito chiuso, e il ricevitore legge queste variazioni.
image_subjects:
  - it:Rumore termico
  - en:Johnson–Nyquist noise
deep: "Di solito per comunicare occorre generare un'onda apposita, con la sua energia. Qui il messaggio nasce modificando una sorgente di rumore già presente nell'ambiente: alternare circuito aperto e chiuso equivale a due valori, e il ricevitore riconosce questi cambi nel rumore riflesso. Il dato non richiede un'emissione separata, e questo sposta la comunicazione dal segnale al controllo di una fluttuazione naturale."
deep_from: idea
image:
  key: 862af37b706e8a4a4b6520c8.webp
  w: 800
  h: 990
  credit: Sbyrnes321
  license: CC0
  page: https://commons.wikimedia.org/wiki/File:JohnsonNoiseEquivalentCircuits.svg
  article: it:Rumore termico
  bg: "#ffffff"
  subject: Circuiti equivalenti del rumore di Johnson
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-18T10:18:36.985Z
---

# Il rumore termico può trasportare dati senza segnale attivo

Un sistema sviluppato a Stanford usa il rumore termico, cioè le fluttuazioni casuali naturali, invece di un segnale radio generato attivamente per trasmettere informazioni. Il trasmettitore alterna tra circuito aperto e circuito chiuso, codificando così i bit 1 e 0, e il ricevitore legge le variazioni del rumore riflesso. ==Il messaggio viaggia nel rumore stesso, senza emettere un'onda dedicata.== Il principio è che un'alterazione controllata di una sorgente di rumore basta a portare informazione.
