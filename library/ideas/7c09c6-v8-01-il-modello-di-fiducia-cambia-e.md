---
id: 7c09c6-v8-01-il-modello-di-fiducia-cambia-e
lang: it
kind: concetto
context: Salvatore Sanfilippo (antirez), Redis e gli script Lua
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
  - architettura-software
source:
  id: 7c09c66c2c74
  lang: en
  title: "Redis Lua scripting: several security vulnerabilities fixed"
  site: antirez.com
  url: http://antirez.com/news/119
anchor: Honestly when the Redis Lua engine was designed, it was not conceived with this security model of the customer VS the cloud provider in mind.
anchor_check: exact
quiz:
  q: Perché le librerie Lua di Redis, non controllate per la sicurezza, sono diventate un problema con i servizi cloud gestiti?
  a: Perché erano state pensate supponendo che chi accede a Redis sia fidato, mentre nel cloud i clienti possono inviare qualsiasi dato e EVAL non si può disattivare.
deep: "Per un utente normale, che controlla ciò che arriva alla propria istanza, il rischio è limitato: molti non usano affatto le librerie cmsgpack e struct, e chi le usa difficilmente le alimenta con dati non fidati. Nei servizi cloud, a volte con più clienti sulla stessa infrastruttura, chiunque può inviare qualsiasi cosa, corrompere la memoria e prendere il controllo del processo Redis."
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - en:Redis
  - en:Lua (programming language)
image:
  key: a01f51afda3f01186e976753.webp
  w: 800
  h: 800
  credit: Alexandre Nakonechnyj (Graphic design) and Lua team (PostScript code)
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Lua-Logo.svg
  article: en:Lua
  subject: Logo di Lua
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-15T02:21:04.445Z
---

# Il modello di fiducia cambia e rende vulnerabile il vecchio codice

Secondo Salvatore Sanfilippo, autore di Redis, il motore di scripting Lua (il linguaggio di programmazione incorporato in Redis per eseguire script) fu progettato supponendo che chi accede al server sia degno di fiducia: chi può usare l'API di Redis può già fare danni peggiori, quindi le librerie Lua non furono controllate dal punto di vista della sicurezza. Poi i fornitori cloud hanno offerto Redis gestito ai clienti, limitando comandi come CONFIG e DEBUG. I comandi EVAL ed EVALSHA, che eseguono gli script, però non si possono togliere, perché sono tra le funzioni più usate. ==Così le librerie Lua sono diventate una superficie d'attacco in uno scenario per cui non erano state pensate.==
