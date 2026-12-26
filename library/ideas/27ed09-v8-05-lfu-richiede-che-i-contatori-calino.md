---
id: 27ed09-v8-05-lfu-richiede-che-i-contatori-calino
lang: it
kind: concetto
context: Redis, decadimento e valore iniziale LFU
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: 27ed09c103d1
  lang: en
  title: Random notes on improving the Redis LRU algorithm
  site: antirez.com
  url: http://antirez.com/news/109
anchor: As we said, access patterns change over time, so a
anchor_check: exact
quiz:
  q: Perché in un algoritmo LFU come quello di Redis il contatore di accessi di una chiave viene ridotto periodicamente?
  a: "Perché i pattern di accesso cambiano nel tempo: una chiave molto usata in passato ma ora ignorata deve perdere punteggio."
deep: In un LFU perfetto le chiavi andrebbero ordinate per numero di accessi, e spostarne una al posto giusto può richiedere un tempo proporzionale al numero di chiavi, perché molte hanno lo stesso punteggio. Redis lo evita con campionamento e pool. Passare a runtime da LRU a LFU dà all'inizio un'eliminazione quasi casuale, perché i 24 bit accumulati hanno un altro significato.
image_subjects:
  - it:Redis
  - en:Redis
image_miss: "voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-24T02:20:42.788Z
---

# LFU richiede che i contatori calino col tempo

Un LFU (algoritmo che elimina le chiavi con meno accessi) che si limitasse a incrementare un contatore a ogni accesso fallirebbe, perché i pattern di accesso cambiano: una chiave molto richiesta in passato e ormai ignorata deve vedere il proprio punteggio scendere. In Redis ogni chiave incontrata durante il campionamento viene controllata: se l'ultimo decremento risale a più di N minuti fa (N è configurabile), il contatore è dimezzato se alto e ridotto di uno se basso, per distinguere meglio le chiavi con pochi accessi. Le chiavi nuove, poi, partono da 5 e non da 0: altrimenti sarebbero subito le prime candidate all'eliminazione.
