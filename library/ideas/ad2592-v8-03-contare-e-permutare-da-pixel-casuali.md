---
id: ad2592-v8-03-contare-e-permutare-da-pixel-casuali
lang: it
kind: metodo
context: Antirez, FizzleFade con una rete di Feistel
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: ad259270bac1
  lang: en
  title: Doing the FizzleFade effect using a Feistel network
  site: antirez.com
  url: http://antirez.com/news/113
anchor: So for every integer from 0 to 63999 we can generate a random looking pixel position just by counting and setting the pixel in the position returned by the Feistel network.
anchor_check: exact
quiz:
  q: Come si usa una rete di Feistel per colorare ogni pixel dello schermo una sola volta in ordine casuale?
  a: Si conta dal primo all'ultimo pixel e per ogni numero si colora la posizione restituita dalla rete, che è diversa per ogni input, usando una potenza di due abbastanza grande.
deep: "Lo stesso metodo vale per altre risoluzioni. Per 1024x768, cioè 786432 pixel, bastano 2^20 = 1048576 valori: la rete va modificata per avere ingresso e uscita a 20 bit, con metà L e R da 10 bit, e va cambiata la condizione di arresto, che controlla il numero di fotogrammi. Secondo antirez, i port del gioco avrebbero potuto usare questa tecnica invece di cercare un LFSR (registro a scorrimento a retroazione lineare) adatto."
image_subjects:
  - en:Feistel cipher
  - en:Block cipher
image_miss: "en:Feistel cipher: immagine già usata da un'idea della stessa fonte · voce senza immagine libera: en:Block cipher, e immagine troppo piccola (300 px): Blocco_di_Cifrazione.png"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-20T02:20:54.445Z
---

# Contare e permutare dà pixel casuali senza ripetizioni

Antirez propone di realizzare il FizzleFade con una rete di Feistel (una trasformazione invertibile di sequenze di bit). Lo schermo si immagina come un array lineare di pixel: a 320x200 vanno da 0 a 63999. Si conta da 0 in avanti e, per ogni numero, si colora il pixel nella posizione restituita dalla rete. Poiché la rete associa a ogni input un output diverso, ogni pixel è toccato una sola volta, in ordine di aspetto casuale. Dato che la rete lavora sui bit, serve una potenza di due abbastanza grande: qui 2^16, cioè 65536 valori. ==Alcuni cicli non colorano nessun pixel reale, ma lo spreco è piccolo.==
