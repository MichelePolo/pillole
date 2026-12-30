---
id: 430204-v8-04-caricare-le-immagini-a-richiesta-peggiora
lang: it
kind: concetto
context: Dan Luu, il caricamento ritardato delle immagini
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 430204aba550
  lang: en
  title: How web bloat impacts users with slow connections
  site: danluu.com
  url: https://danluu.com/web-bloat/
anchor: Instead, if you're reading, you have to stop for a few minutes at every section to wait for the images from that section to load.
anchor_check: exact
quiz:
  q: Perché il caricamento delle immagini solo allo scorrimento peggiora l'esperienza di chi legge su una connessione lenta?
  a: "Perché non si può più caricare l'intera pagina in anticipo: a ogni sezione bisogna aspettare le sue immagini, e se lo script fallisce non compaiono."
deep: Anche la versione originale della guida non si visualizzava bene su connessioni lente, perché le immagini andavano in timeout. Su reddit alcuni utenti hanno scritto che la pagina era così lenta da far chiudere la finestra, o che l'intestazione si caricava e poi tutto si bloccava.
image_subjects:
  - en:Lazy loading
  - en:JavaScript
  - en:WebPageTest
image:
  key: d387a935f87c27fd2eff3a22.webp
  w: 800
  h: 430
  credit: ABaso (WMF)
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Jawiki-lazy_load-histogram.jpg
  article: it:Lazy loading
  subject: Grafico dei tempi di caricamento delle immagini
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-30T03:34:58.045Z
---

# Caricare le immagini a richiesta peggiora la lettura lenta

La guida «Ludicrously Fast Page Loads» fu aggiornata con uno script JavaScript (codice eseguito dal browser) che carica le immagini solo quando si scorre abbastanza in basso. Secondo Dan Luu, così la pagina appare più leggera negli strumenti di misura come webpagetest (strumento che misura i tempi di caricamento), se non è configurato per scorrere, ma peggiora l'esperienza di chi ha una connessione lenta. Chi vuole leggere tutto non può più caricare la pagina in anticipo e leggerla dopo: deve fermarsi per alcuni minuti a ogni sezione per aspettare le immagini. ==Il peso totale non cala, si sposta solo nel tempo.== E se lo script che carica le immagini non arriva, le immagini non compaiono affatto.
