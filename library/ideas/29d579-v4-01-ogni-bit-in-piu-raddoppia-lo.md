---
id: 29d579-v4-01-ogni-bit-in-piu-raddoppia-lo
lang: it
kind: concetto
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
source:
  id: 29d579945f5f
  lang: en
  title: Cryptography rumors are getting more specific
  author: John D. Cook
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/05/dlp-attack/
anchor: Attacking a key with x + 1 bits takes twice as much effort as attacking a key with x bits
anchor_check: exact
quiz:
  q: Di quanto cresce lo sforzo per attaccare una chiave quando la sua lunghezza aumenta di un bit?
  a: Raddoppia, perché ogni bit in più richiede il doppio del calcolo.
image_subjects:
  - en:Key size
  - en:Advanced Encryption Standard
  - en:Brute-force attack
deep: Se ogni bit raddoppia la fatica, la differenza tra 128 e 256 bit non è il doppio ma un fattore pari a 2 elevato alla centoventottesima potenza. Da qui deriva perché una chiave lunga qualche bit in più cambi davvero la sicurezza, mentre le piccole differenze numeriche nascondono distanze enormi. La scala logaritmica è il modo naturale di misurare la resistenza di un sistema, perché solo così i valori vicini restano confrontabili.
deep_from: idea
image:
  key: 3a4ed30db90b4cc89cbe9ef3.webp
  w: 640
  h: 960
  credit: John Savard
  license: CC0
  page: https://commons.wikimedia.org/wiki/File:AES_(Rijndael)_Round_Function.png
  article: en:Advanced Encryption Standard
  bg: "#ffffff"
  subject: Schema di un round di AES
  subject_by: model
prompt_version: v4
model: claude-haiku-5-5
created: 2026-12-06T08:01:51.323Z
---

# Ogni bit in più raddoppia lo sforzo dell'attacco

Nella crittografia la sicurezza si misura in bit, confrontando lo sforzo necessario per un attacco con quello richiesto per rompere AES con una chiave di quella lunghezza. Secondo l'autore, ==ogni bit in più raddoppia la fatica==: attaccare una chiave di x+1 bit richiede il doppio dello sforzo necessario per una chiave di x bit. Per questo la scala è logaritmica, e piccole differenze nel numero di bit corrispondono a differenze enormi nello sforzo richiesto.
