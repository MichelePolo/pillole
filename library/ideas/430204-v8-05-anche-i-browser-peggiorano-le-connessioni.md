---
id: 430204-v8-05-anche-i-browser-peggiorano-le-connessioni
lang: it
kind: concetto
context: Dan Luu, il browser su reti lente
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: 430204aba550
  lang: en
  title: How web bloat impacts users with slow connections
  site: danluu.com
  url: https://danluu.com/web-bloat/
anchor: Why does my browser open up 6 TCP connections to try to download six images at once when I'm on a slow satellite connection?
anchor_check: exact
quiz:
  q: Perché, per Dan Luu, aprire sei connessioni TCP in parallelo è un problema su una connessione satellitare lenta?
  a: Perché la banda scarsa viene divisa tra sei scaricamenti, e tutte e sei le immagini rischiano di andare in timeout invece di arrivarne almeno qualcuna.
deep: Luu a volte riesce a far comparire qualche immagine ricaricando più volte e aspettando dieci minuti a ogni tentativo. La soluzione che oggi gli sembra migliore è usare w3m, un browser testuale da terminale, e passare a un browser con blocco delle pubblicità quando w3m non basta. Usare due programmi così diversi, uno con interfaccia solo testuale, è però poco accettabile per un utente comune.
image_subjects:
  - en:Web browser
  - en:Transmission Control Protocol
  - en:Denial-of-service attack
image_miss: "en:Web browser: immagine già usata da un'idea della stessa fonte · voce senza immagine libera: en:Transmission Control Protocol, e voce senza immagine libera: it:Transmission Control Protocol · licenza non ammessa (LGPL): Stachledraht_DDos_Attack.svg"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-30T03:34:58.046Z
---

# Anche i browser peggiorano le connessioni lente

Secondo Dan Luu i difetti non stanno solo nelle pagine: anche i browser hanno molti margini di miglioramento per chi ha una connessione lenta. Su un collegamento satellitare, per esempio, il suo browser apre sei connessioni TCP (canali affidabili per trasmettere dati) per scaricare sei immagini insieme, il che garantisce che tutte e sei vadano in timeout (scadenza del tempo di attesa). Alzare il limite di attesa lato client non basta, perché i server che si difendono dagli attacchi DoS (attacchi che li saturano di richieste) rifiutano le connessioni lunghe e inattive. ==Ricaricare la pagina a mano è l'unico rimedio, e il browser potrebbe gestire i nuovi tentativi al posto dell'utente.==
