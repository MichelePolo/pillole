---
id: b6ea2d-v8-03-tastiere-e-schermi-moderni-aggiungono-ritardi
lang: it
kind: dato
context: Dan Luu, tastiere e schermi a confronto
topics:
  - tecnologia
subtopics:
  - storia-informatica
  - infrastrutture
source:
  id: b6ea2dc5180b
  lang: en
  title: "Computer latency: 1977-2017"
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/input-lag/
anchor: At 144 Hz, each frame takes 7 ms. A change to the screen will have 0 ms to 7 ms of extra latency
anchor_check: exact
quiz:
  q: Perché uno schermo a 144 Hz che dichiara 1 ms di commutazione può avere una latenza di circa 13,5 ms, secondo Dan Luu?
  a: Perché un cambiamento attende in media metà del tempo di un'immagine (3,5 ms) e poi il pixel impiega circa 10 ms per cambiare colore davvero.
deep: Per la tastiera Luu calcola dalla scheda tecnica (datasheet) del chip AY 3600 meno di 8,6 ms tra scansione e antirimbalzo (debounce, l'attesa che filtra i falsi contatti). Una tastiera a 167 Hz che scansiona tre volte impiega 18 ms, una a 100 Hz impiega 30 ms. L'Ergodox usa un microcontrollore a 16 MHz con circa 80.000 transistor, l'Apple 2e una CPU a 1 MHz con 3.500.
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - en:Cathode-ray tube
  - en:Apple II
image:
  key: a5f01cd6f9349728d3c37217.webp
  w: 800
  h: 800
  credit: © Raimond Spekking / CC BY-SA 4.0 (via Wikimedia Commons)
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Mini_Star_416_-_cathode_ray_tube_with_deflection_coils-2212.jpg
  article: en:Cathode ray tube
  subject: Tubo a raggi catodici
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-19T02:21:11.360Z
---

# Tastiere e schermi moderni aggiungono ritardi che l'Apple 2e non aveva

Le tastiere moderne scansionano i tasti a 100-200 Hz, cioè cicli al secondo (l'Ergodox dichiara 167 Hz), mentre l'Apple 2e, con un chip dedicato, equivale a circa 556 Hz. Sul lato dello schermo, a 144 Hz ogni immagine dura 7 ms: un cambiamento attende in media 3,5 ms il prossimo ciclo, e un monitor che dichiara 1 ms di commutazione (il tempo per cambiare colore) può impiegarne 10 per mostrare il carattere pieno. Il totale atteso è 13,5 ms. Il vecchio CRT (tubo catodico) dell'Apple 2e a 60 Hz ne richiede circa 8,3. ==Un monitor da gioco di fascia alta può eguagliarlo, ma pochi lo possiedono.==
