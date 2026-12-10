---
id: 5af4c6-v6-02-i-file-vanno-direttamente-sul-proprio
lang: it
kind: metodo
context: dbshare.town, caricamento verso il PDS
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 5af4c6f83df1
  lang: en
  title: dbshare.town publishes SQLite databases via AT Protocol and Bluesky
  author: Simon Willison
  site: Simon Willison’s Weblog
  url: https://simonwillison.net/2026/Dec/9/dbshare-town/
anchor: via a CORS-enabled API, so no need for the application to proxy the file upload
anchor_check: exact
quiz:
  q: Perché un'app web come dbshare.town può inviare file direttamente al PDS dell'utente senza passare dai propri server?
  a: Perché il PDS espone API con intestazioni CORS, che permettono al browser di caricare i dati direttamente.
deep: Il caricamento avviene con una richiesta POST al metodo uploadBlob del PDS, con tipo application/x-sqlite3 e un'intestazione di autorizzazione DPoP. La fonte mostra questo con una richiesta copiata dal browser, quindi è un comportamento osservato e non una garanzia documentata per ogni app. Il vantaggio dipende dal fatto che il server accetti richieste da origini diverse.
image_subjects:
  - en:AT Protocol
  - en:Bluesky
image:
  key: 438ae193ef050933f7a62b84.webp
  w: 800
  h: 420
  credit: Martin Kleppmann, Paul Frazee, Jake Gold, Jay Graber, Daniel Holmgren, Devin Ivy, Jeromy Johnson, Bryan Newbold, Jaz…
  license: CC BY 4.0
  page: https://commons.wikimedia.org/wiki/File:Bluesky%E2%80%93AT_Protocol_federation_architecture.svg
  article: en:AT Protocol
  subject: Schema di federazione di Bluesky
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T14:47:25.566Z
---

# I file vanno direttamente sul proprio PDS

Un'app web può accedere con l'identità AT Protocol dell'utente e inviare i file direttamente al suo server personale, il PDS. Questo è possibile perché il PDS espone API con intestazioni CORS, quindi il browser può caricare i dati senza che l'app faccia da intermediario. Per Simon Willison è una capacità particolarmente utile: l'app non deve fare da proxy, cioè non deve far passare il file attraverso i propri server. ==I dati restano sul server dell'utente, che l'app usa solo tramite la sua interfaccia.== Il caricamento avviene quindi tra browser e server personale.
