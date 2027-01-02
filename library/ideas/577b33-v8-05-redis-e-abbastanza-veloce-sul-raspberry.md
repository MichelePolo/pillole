---
id: 577b33-v8-05-redis-e-abbastanza-veloce-sul-raspberry
lang: it
kind: dato
context: Redis sul Raspberry Pi 3 e sul modello B
topics:
  - tecnologia
subtopics:
  - infrastrutture
  - architettura-software
source:
  id: 577b33911ade
  lang: en
  title: "Redis on the Raspberry Pi: adventures in unaligned lands"
  site: antirez.com
  url: http://antirez.com/news/111
anchor: Basically Redis on the Pi 3 looks fast enough for any use case.
anchor_check: exact
quiz:
  q: Nei test di antirez su Redis nel Raspberry Pi 3, che effetto ha il pipelining sulle operazioni al secondo?
  a: Le fa salire da circa 28.000 a circa 80.000 al secondo, raggruppando le operazioni a gruppi di 8.
deep: Antirez attribuisce la differenza tra i due modelli a una gestione poco efficiente delle chiamate di sistema come write e read, che richiedono un cambio di contesto. I numeri del modello B restano per lui sufficienti per la maggior parte delle applicazioni, perché Redis non serve di solito client esterni e il pipelining è semplice da usare nei registri ad alto carico.
warnings:
  - occhiello di 9 parole (avviso oltre 8)
image_subjects:
  - it:Raspberry Pi
  - en:Redis
image:
  key: f21c2951616fb5e087f963f7.webp
  w: 800
  h: 533
  credit: SimonWaldherr
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Raspberry_Pi_1,_Pi_5,_Pi_400,_Pico_and_Zero_2.jpg
  article: it:Raspberry Pi
  subject: Vari modelli di Raspberry Pi
  bg: "#f5f6f9"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-22T02:20:24.669Z
---

# Redis è abbastanza veloce sul Raspberry Pi 3

Antirez ha misurato Redis sul Raspberry Pi 3 tramite l'interfaccia di loopback, con cinque milioni di scritture su un milione di chiavi. Senza persistenza e senza pipelining (invio di più comandi in gruppo) ottiene 28.000 operazioni al secondo, 80.000 con gruppi di 8 comandi, 23.000 con la persistenza AOF (file di sola aggiunta sul disco) con fsync ogni secondo e 21.000 durante la riscrittura dell'AOF. Sul modello B originale i valori sono molto più bassi: 2.000 operazioni al secondo senza pipelining e 15.000 con. ==Sul Pi 3 il carico di Redis non satura la macchina, e resta spazio per altri processi.==
