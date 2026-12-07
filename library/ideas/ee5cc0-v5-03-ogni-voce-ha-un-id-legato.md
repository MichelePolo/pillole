---
id: ee5cc0-v5-03-ogni-voce-ha-un-id-legato
lang: it
kind: metodo
context: Redis Streams, gli identificatori delle voci
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: ee5cc03e85b5
  lang: en
  title: Redis streams as a pure data structure
  site: antirez.com
  url: http://antirez.com/news/128
anchor: the entry ID, which is monotonically incrementing and has two parts
anchor_check: exact
quiz:
  q: Nei stream di Redis, da che cosa è composto l'ID generato automaticamente per ogni voce e a che cosa serve?
  a: È composto da un tempo in millisecondi e da un contatore, e serve a identificare la voce in modo univoco e a fare query per intervallo di tempo.
warnings:
  - corpo di 55 parole (60-120)
image_subjects:
  - en:Redis
  - en:Unique identifier
  - en:Timestamp
image:
  key: a71bb5957f5085be40c24cbc.webp
  w: 800
  h: 1038
  credit: Oxfordian Kissuth
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Zeitstempel_01.jpg
  article: en:Timestamp
  focus:
    x: 0.54
    y: 0.57
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-07T11:41:55.059Z
---

# Ogni voce ha un ID legato al tempo

Quando si aggiunge una voce con l'asterisco, il server genera un identificatore composto da un tempo in millisecondi e da un contatore che cresce per le voci create nello stesso millisecondo. Questo ID individua la voce in modo univoco e, grazie alla sua struttura temporale, permette di recuperare intervalli di tempo senza aggiungere altri indici.
