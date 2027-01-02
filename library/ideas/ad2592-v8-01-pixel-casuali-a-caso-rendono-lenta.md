---
id: ad2592-v8-01-pixel-casuali-a-caso-rendono-lenta
lang: it
kind: concetto
context: Antirez, l'effetto FizzleFade di Wolfenstein 3D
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
anchor: the more red pixels you have on the screen already, the less likely is that you hit a new yet-not-red pixel
anchor_check: exact
quiz:
  q: Perché nel FizzleFade scegliere ogni volta un pixel a caso rende lenta la parte finale dell'effetto?
  a: Perché quando molti pixel sono già colorati, quasi tutti i tentativi cadono su punti già rossi e trovarne uno nuovo richiede sempre più tentativi.
deep: L'originale di Wolfenstein 3D otteneva questo ordine con un registro a scorrimento a retroazione lineare (LFSR, un circuito che genera una sequenza di bit in apparenza casuale). Secondo l'articolo che antirez cita, proprio perché l'effetto disegna un pixel alla volta, fu difficile da replicare nei port su GPU (processore grafico). Solo Wolf4SDL ci riuscì, trovando una configurazione di LFSR adatta a risoluzioni superiori a 320x200.
image_subjects:
  - it:Wolfenstein 3D
  - en:Wolfenstein 3D
  - en:Id Software
image_miss: "licenza non ammessa (Copyrighted): Wolfenstein_3D_Screenshot.png · voce senza immagine libera: en:Wolfenstein 3D, e licenza non ammessa (Copyrighted): Wolfenstein_3D_Screenshot.png · voce senza immagine libera: en:Id Software, e licenza non ammessa (Marchio): Idlogo.jpg"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-20T02:20:54.444Z
---

# Pixel casuali a caso rendono lenta la fine

Nell'effetto FizzleFade di Wolfenstein 3D ogni pixel dello schermo diventa rosso in ordine pseudocasuale, finché l'intero schermo è colorato. Il modo ingenuo è scegliere ogni volta due coordinate a caso e colorare quel punto. Secondo Salvatore Sanfilippo (antirez), autore del blog, è lento e anche brutto da vedere: più pixel sono già rossi, meno è probabile pescarne uno ancora intatto. ==Gli ultimi pixel impiegano un tempo enorme a colorarsi==, perché la maggior parte dei tentativi cade su punti già colorati. Serve quindi un ordine che tocchi ogni pixel esattamente una volta.
