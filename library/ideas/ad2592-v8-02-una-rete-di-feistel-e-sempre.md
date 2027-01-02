---
id: ad2592-v8-02-una-rete-di-feistel-e-sempre
lang: it
kind: concetto
context: La rete di Feistel, secondo antirez
topics:
  - tecnologia
  - matematica
subtopics:
  - architettura-software
  - teoria-dei-numeri
source:
  id: ad259270bac1
  lang: en
  title: Doing the FizzleFade effect using a Feistel network
  site: antirez.com
  url: http://antirez.com/news/113
anchor: Because the function is invertible, it implies that for every input value the Feistel network generates *a different* output value.
anchor_check: exact
quiz:
  q: Perché una rete di Feistel fa corrispondere a ogni input un output diverso?
  a: Perché la trasformazione è sempre invertibile, qualunque funzione non lineare si usi al suo interno, quindi due input distinti non possono dare lo stesso output.
deep: Antirez ne dà una versione in JavaScript che trasforma un numero a 16 bit in un altro a 16 bit, spezzandolo in due metà da 8 bit. La funzione F è fatta di poche moltiplicazioni e spostamenti di bit scelti quasi a caso. Usa 8 round, probabilmente più del necessario con una F migliore, perché vuole che il risultato appaia davvero casuale.
image_subjects:
  - en:Feistel cipher
  - en:Block cipher
image:
  key: 41f065595c751be1bb368be1.webp
  w: 800
  h: 1170
  credit: "Feistel_cipher_diagram.svg: Amirki derivative work: Amirki"
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Feistel_cipher_diagram_en.svg
  article: en:Feistel cipher
  subject: Schema della rete di Feistel
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-20T02:20:54.445Z
---

# Una rete di Feistel è sempre invertibile

Una rete di Feistel è un blocco costruttivo tipico della crittografia: trasforma una sequenza di bit in un'altra in modo sempre invertibile, anche se al suo interno si usano trasformazioni non lineari. Il procedimento divide l'input in due metà, L e R. Per un certo numero di round (cicli di ripetizione) la nuova metà sinistra è la vecchia R, mentre R diventa L combinato in XOR (OR esclusivo bit a bit) con F(R), dove F è una funzione qualsiasi. Poi le due metà si ricompongono. ==Essendo invertibile, ogni input produce un output diverso==: per esempio un numero a 32 bit ne genera sempre un altro a 32 bit, da cui si può risalire all'originale.
