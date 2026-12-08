---
id: e3334a-v5-01-i-test-indipendenti-scoprono-difetti-che
lang: it
kind: storia
context: Kyle Kingsbury e i test Jepsen sui database
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: e3334a97cdc2
  lang: en
  title: Measurement, benchmarking, and data analysis are underrated
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/why-benchmark/
anchor: Kyle's early work found critical flaws in nearly everything he tested
anchor_check: exact
quiz:
  q: Nei test Jepsen di Kyle Kingsbury, che cosa hanno mostrato i primi test sulla maggior parte dei sistemi distribuiti esaminati?
  a: Difetti gravi di correttezza, come la perdita di scritture già confermate, anche in prodotti che i produttori ritenevano affidabili.
image_subjects:
  - en:Kyle Kingsbury
  - en:Redis
image:
  key: fbc81825fc22f45f837e7b47.webp
  w: 500
  h: 460
  credit: John Pilge
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Kyle_Kingsbury,_2008.jpg
  article: en:Kyle Kingsbury
  focus:
    x: 0.59
    y: 0.23
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-07T11:41:55.119Z
---

# I test indipendenti scoprono difetti che i produttori ignorano

Prima del lavoro di Kyle Kingsbury, alcune grandi aziende testavano bene i sistemi distribuiti, ma la maggior parte di quelli diffusi no. Con i test Jepsen, Kingsbury ha trovato difetti gravi in quasi tutto ciò che ha esaminato: Redis perdeva scritture durante una partizione, MongoDB perdeva grandi quantità di dati, RabbitMQ perdeva scritture già confermate. Dan Luu sostiene che, senza quel lavoro, i produttori avrebbero continuato a liquidare i bug come irriproducibili o irrilevanti. ==Misurare la correttezza== ha cambiato le pratiche dell'intero settore.
