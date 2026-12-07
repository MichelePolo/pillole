---
id: 5ab3ec-v3-04-python-puo-girare-nel-browser-per
lang: it
kind: concetto
topics:
  - tecnologia
subtopics:
  - infrastrutture
source:
  id: 5ab3ec093f2b
  lang: en
  title: Running the full server-side Datasette Python app in the browser with service workers and Pyodide
  author: Simon Willison
  site: Simon Willison’s Weblog
  url: https://simonwillison.net/2026/Nov/17/datasette-lite/
anchor: Almost any Python application should be able to pull the same trick
anchor_check: exact
quiz:
  q: Quale limite principale viene indicato per le app Python eseguite nel browser?
  a: "I database: SQLite funziona bene, mentre PostgreSQL e MySQL in WebAssembly sono ancora poco praticati."
image_subjects:
  - en:Python (programming language)
  - en:WebAssembly
  - en:Pyodide
deep: "Chi sviluppa un'app Python può mostrarla a un cliente o riprodurre un bug aprendo una pagina, senza configurare un server né un ambiente remoto. Il lavoro si sposta così dal server al browser, con un costo di infrastruttura molto basso. Le librerie con parti scritte in C o Rust, che prima non giravano, ora si compilano per Pyodide. Restano fuori i database client-server: SQLite è una scelta naturale, PostgreSQL e MySQL no."
deep_from: idea
image:
  key: 7f4fd1355d02024c3ad5d0e7.webp
  w: 800
  h: 800
  credit: www.python.org
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Python-logo-notext.svg
  article: en:Python (programming language)
  subject: Logo di Python
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-18T10:18:36.875Z
---

# Python può girare nel browser per creare anteprime

Secondo l'autore, quasi qualsiasi applicazione Python può funzionare nel browser tramite WebAssembly e Pyodide. Questo offre un modo economico per creare ambienti di anteprima, mostrare funzionalità e riprodurre bug, senza avviare un server. Le estensioni scritte in C o Rust, che prima bloccavano questa strada, possono oggi essere compilate per Pyodide. Il limite principale resta i database: SQLite funziona senza problemi, mentre PostgreSQL o MySQL in WebAssembly sono ancora un percorso poco battuto.
