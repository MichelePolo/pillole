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
  author: "Salvatore Sanfilippo (antirez)"
  site: antirez.com
  url: http://antirez.com/news/113
anchor: So for every integer from 0 to 63999 we can generate a random looking pixel position just by counting and setting the pixel in the position returned by the Feistel network.
anchor_check: exact
quiz:
  q: "Perché una rete di Feistel colora ogni pixel una sola volta?"
  a: "Perché è invertibile: input diversi danno sempre output diversi."
deep: "La rete divide il numero in due metà, L e R; a ogni giro la nuova L è la vecchia R, e la nuova R è L combinata in XOR (o esclusivo bit a bit) con F(R), dove F può essere una funzione qualsiasi. Poiché lavora su bit, serve una potenza di due abbastanza grande, qui 2^16 = 65.536 valori: i pochi cicli in cui la rete restituisce un numero oltre 63.999 non colorano nessun pixel. Il gioco originale usava un registro a scorrimento a retroazione lineare (LFSR), che secondo antirez era forse difficile adattare ad altre risoluzioni."
image_subjects:
  - en:Feistel cipher
  - en:Block cipher
image_miss: "en:Feistel cipher: immagine già usata da un'idea della stessa fonte · voce senza immagine libera: en:Block cipher, e immagine troppo piccola (300 px): Blocco_di_Cifrazione.png"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-20T02:20:54.445Z
---

# Una rete di Feistel mescola i pixel senza ripetizioni

Nell'effetto FizzleFade del videogioco Wolfenstein 3D lo schermo diventa rosso un pixel alla volta, in ordine apparentemente casuale. Scegliere ogni volta un pixel a caso è lento: più pixel sono già rossi, meno è probabile pescarne uno nuovo. Salvatore Sanfilippo (antirez) propone di numerare i pixel, che alla risoluzione di 320 × 200 vanno da 0 a 63.999, di contare e di colorare ogni volta la posizione restituita da una rete di Feistel, una trasformazione di bit usata in crittografia. ==Poiché la rete è sempre invertibile, input diversi danno output diversi, e così ogni pixel viene colorato una sola volta.==
