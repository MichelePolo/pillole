---
id: 384d19-v8-02-rinunciare-al-5-delle-funzioni-semplifica
lang: it
kind: metodo
context: antirez, il progetto di Disque
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 384d1914ba7f
  lang: en
  title: The mythical 10x programmer
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/112
anchor: by providing just best-effort ordering for the messages, all the other aspects of the project could be substantially improved
anchor_check: exact
quiz:
  q: Nel progetto del message broker Disque, che cosa permise di migliorare gli altri aspetti del sistema?
  a: 'Accontentarsi di un ordinamento dei messaggi solo "best effort": questa rinuncia migliorò disponibilità, semplicità, prestazioni e interazione con i client.'
deep: "Migliorarono disponibilità, linguaggio di interrogazione, interazione con i client, semplicità e prestazioni. Un caso analogo: accettare una piccola percentuale di errore e conoscere gli stimatori probabilistici di cardinalità (algoritmi che stimano quanti elementi diversi ci sono, con un margine d'errore) degli insiemi evita una soluzione complessa, lenta e pesante in memoria per contare gli elementi unici in un flusso di dati."
image_subjects:
  - it:Redis
  - en:Redis
image_miss: "voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-21T02:20:29.075Z
---

# Disque semplifica le code rinunciando all’ordine garantito

Secondo antirez la complessità di un progetto nasce spesso dal rifiuto di ammettere che un obiettivo non fondamentale pesa moltissimo sul progetto, o ostacola uno più importante. Bisogna riconoscere le parti in cui sforzo e vantaggio non sono proporzionati e sacrificarle. Progettando Disque, un message broker (un sistema che smista messaggi tra programmi), antirez capì che garantire solo un ordinamento dei messaggi "best effort", cioè fatto al meglio senza promesse rigide, permetteva di migliorare molto tutto il resto. ==Rinunciare a una funzione secondaria rende più semplice la parte che conta.==
