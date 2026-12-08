---
id: ee5cc0-v5-04-uno-stream-puo-sostituire-oggetti-e
lang: it
kind: metodo
context: Antirez, il modello di partite di tennis in Redis
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: ee5cc03e85b5
  lang: en
  title: Redis streams as a pure data structure
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/128
anchor: Redis Streams are kinda of a Sorted Set in append only mode
anchor_check: exact
quiz:
  q: Nel modello delle partite di tennis descritto da antirez, perché uno stream può sostituire un sorted set più hash separati?
  a: Perché ogni voce dello stream funge già da identificatore univoco della partita e offre query per intervallo, senza bisogno di oggetti separati.
warnings:
  - occhiello di 9 parole (avviso oltre 8)
image_subjects:
  - en:Redis
  - en:Radix tree
deep: Qui il vantaggio sta nel numero di strutture da tenere allineate. Con sorted set e hash separati bisogna gestire due oggetti per ogni partita, mentre con lo stream basta una voce, che fa anche da identificatore. Secondo antirez, per un milione di partite si passa da 220 MB a 16,8 MB, circa tredici volte meno memoria.
deep_from: idea
image:
  key: 2bdc443432e7a121c1660525.webp
  w: 800
  h: 640
  credit: Cmglee
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Radix_tree.svg
  article: en:Radix tree
  bg: "#ffffff"
  subject: Esempio di radix tree
  subject_by: model
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-07T11:41:55.059Z
---

# Uno stream può sostituire oggetti e indici

Per tenere traccia delle partite in un'app sui campi da tennis locali, osserva antirez, si poteva usare un sorted set con il tempo come punteggio e un hash separato per ogni partita. Con uno stream basta una voce per partita, che fa da identificatore, e le query per intervallo sono già disponibili. Così si riduce il lavoro di modellazione e crolla la memoria: in una prova di antirez un milione di partite occupava 220 MB con sorted set e hash, appena 16,8 MB con uno stream.
