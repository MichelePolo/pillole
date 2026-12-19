---
id: 44a215-v8-01-liste-insiemi-ordinati-e-pub-sub
lang: it
kind: concetto
context: Redis, il vuoto prima degli stream
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: 44a215c5a2e7
  lang: en
  title: "Streams: a new general purpose data structure in Redis."
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/114
anchor: There is some kind of gap between Redis lists, sorted sets, and Pub/Sub capabilities.
anchor_check: exact
quiz:
  q: Perché in Redis le liste non erano adatte a modellare flussi di messaggi con più lettori?
  a: Perché l'accesso al centro di una lista è lineare, non c'è fan-out (le operazioni bloccanti servono un elemento a un solo client) e manca un identificatore fisso da cui ripartire.
deep: "Salvatore Sanfilippo, autore di Redis, spiega che un insieme ordinato non è una struttura sequenziale: è un insieme in cui gli elementi si spostano cambiando punteggio, quindi si adatta male a dati come le serie temporali. Un esempio di domanda a cui servono le query per intervallo: quali furono le letture di temperatura in un arco di 10 secondi?"
warnings:
  - titolo di 11 parole (avviso oltre 10)
  - occhiello di 10 parole (avviso oltre 8)
image_subjects:
  - en:Redis
  - en:Publish–subscribe pattern
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · voce senza immagine libera: en:Publish–subscribe pattern, e voce senza immagine libera: it:Publish/subscribe"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-19T02:21:11.352Z
---

# Liste, insiemi ordinati e Pub/Sub non bastavano per sequenze di eventi

Prima degli stream, Redis offriva tre strumenti per modellare una sequenza di messaggi, ciascuno con un limite. Gli insiemi ordinati (sorted set) consumano molta memoria, non rappresentano lo stesso messaggio consegnato più volte e non permettono ai client di bloccarsi in attesa di nuovi elementi. Nelle liste leggere ciò che sta nel mezzo richiede un tempo che cresce con la lunghezza; inoltre le liste non permettono il fan-out (un messaggio a più destinatari) e non hanno un identificatore stabile da cui ripartire. Pub/Sub, il canale di pubblicazione e sottoscrizione, è «fire-and-forget» (invia e dimentica, senza conservare né verificare la consegna): ==non conserva la storia dei messaggi==, utile per rileggerli dopo una disconnessione e per interrogare serie temporali per intervalli.
