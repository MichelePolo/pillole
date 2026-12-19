---
id: 7c09c6-v8-02-i-dati-non-fidati-verso-gli
lang: it
kind: metodo
context: Antirez, HMAC sui dati verso gli script Lua
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
  - architettura-software
source:
  id: 7c09c66c2c74
  lang: en
  title: "Redis Lua scripting: several security vulnerabilities fixed"
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/119
anchor: This is an example where an HMAC is absolutely needed in order to make sure that we read what we previously stored.
anchor_check: exact
quiz:
  q: Perché secondo antirez conviene usare un HMAC sui dati salvati nel cookie e poi passati a funzioni Lua di Redis?
  a: Per verificare che i dati letti siano quelli scritti in origine e non siano stati alterati da chi controlla il cookie.
warnings:
  - titolo di 11 parole (avviso oltre 10)
deep: "Il rischio concreto per un utente normale, che controlla ciò che invia alla propria istanza, è limitato a un caso: passare dati non fidati a funzioni come struct.unpack() (della libreria struct, per decodificare dati binari), dopo aver scelto un formato di decodifica particolarmente pericoloso, \"bc0\". La firma sposta il controllo prima dell'ingresso nel decodificatore, dove i difetti della libreria non possono più essere sfruttati con input arbitrari."
image_subjects:
  - en:HMAC
  - en:HTTP cookie
image:
  key: 9155a4e1b05e514d0c35cfa7.webp
  w: 800
  h: 599
  credit: Gdrooid
  license: CC0
  page: https://commons.wikimedia.org/wiki/File:SHAhmac.svg
  article: en:HMAC
  subject: Diagramma di generazione HMAC-SHA1
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-15T02:21:04.445Z
---

# I dati non fidati verso gli script vanno firmati con HMAC

Secondo Salvatore Sanfilippo, quando dati non fidati arrivano al motore Lua di Redis, l'utente dovrebbe usare un HMAC (un codice di autenticazione calcolato con una chiave segreta) per verificare che non siano stati modificati. L'esempio è un modello diffuso: lo stato di un utente viene salvato nel cookie stesso e poi decodificato, e può finire come input di funzioni Lua. Senza HMAC, chi controlla il cookie può inviare dati costruiti ad arte alle librerie vulnerabili. ==Con la firma si ha la certezza di leggere ciò che si era scritto in precedenza.==
