---
id: 607baf-v4-01-il-contesto-cambia-il-significato-delle
lang: it
kind: concetto
topics:
  - ai
  - letteratura
subtopics:
  - modelli-linguistici
  - linguaggio-cinematografico
source:
  id: 607baf97b999
  lang: en
  title: Generalized Language Models
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2019-01-31-lm/
anchor: they are learned based on word concurrency but not sequential context
anchor_check: exact
quiz:
  q: Perché due occorrenze della stessa parola possono avere vettori diversi in un modello contestuale?
  a: Perché il vettore viene calcolato in base alla frase in cui la parola compare, quindi tiene conto del contesto.
image_subjects:
  - en:Word embedding
  - en:ELMo
deep: Se una parola ha un solo vettore in ogni contesto, il modello deve usare un significato medio che non corrisponde a nessun uso reale. Con «apple» il frutto e il marchio finiscono nella stessa posizione. Calcolare la rappresentazione dalla frase permette invece di distinguere i due usi, e questo cambia ciò che il modello può fare dopo nei compiti che richiedono di capire il testo.
deep_from: idea
image:
  key: 93923eae6389d88b294d4c4d.webp
  w: 800
  h: 748
  credit: Fschwarzentruber
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Word_embedding_illustration.svg
  article: en:Word embedding
  bg: "#ffffff"
  subject: Schema di word embedding
  subject_by: model
prompt_version: v4
model: claude-haiku-5-5
created: 2026-11-29T10:33:24.146Z
---

# Il contesto cambia il significato delle parole

Gli embedding tradizionali assegnano a una parola sempre lo stesso vettore, quindi "apple" in "I am eating an apple" e in "I have an Apple phone" ha la stessa rappresentazione. Le rappresentazioni contestuali risolvono il problema calcolando il vettore di una parola in base alla frase in cui compare. ==Il significato di una parola dipende dal contesto in cui appare==, e questo rende i modelli linguistici molto più utili per compiti successivi.
