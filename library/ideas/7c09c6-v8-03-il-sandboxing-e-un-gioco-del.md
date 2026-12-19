---
id: 7c09c6-v8-03-il-sandboxing-e-un-gioco-del
lang: it
kind: concetto
context: Antirez, il sandboxing degli script Lua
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
anchor: my feeling from my security days, is that sandboxing is ultimately always a mouse and cat game, and can never be executed in a perfect way
anchor_check: exact
quiz:
  q: Quale obiettivo realistico indica antirez per il sandboxing degli script Lua in Redis, dato che non può essere perfetto?
  a: Che una violazione porti a un'interruzione pulita dello script, senza violare il contenuto della memoria.
deep: "Altre misure considerate da Sanfilippo sono la protezione dello stack Lua (la pila dei valori con cui Lua lavora), che si può compilare con una perdita di velocità per impedire l'uso scorretto dell'API C (l'interfaccia con cui il codice C usa Lua), e fuzz testing (test automatici che inviano dati casuali o malformati) e audit di sicurezza. Aggiornare Lua è invece problematico: non è chiaro se le versioni nuove siano più sicure e script esistenti potrebbero smettere di funzionare."
image_subjects:
  - en:Sandbox (computer security)
  - en:Lua (programming language)
image:
  key: 851683ca81f936a3230d8447.webp
  w: 800
  h: 600
  credit: Coddie
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Shade_sandbox_screenshot.png
  article: en:Sandbox (computer security)
  subject: Screenshot di Shade sandbox
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-15T02:21:04.445Z
---

# Il sandboxing è un gioco del gatto col topo

Salvatore Sanfilippo, per la sua esperienza nella sicurezza, ritiene che isolare gli script Lua in un sandbox (un ambiente che ne limita le azioni) sia sempre una rincorsa tra attaccanti e difensori e non possa mai essere perfetto. Controllare gli abusi di CPU e di memoria, per esempio, può essere troppo complesso per gli scopi di Redis. L'obiettivo realistico è un altro: ==una violazione deve causare almeno un'interruzione pulita dello script, senza compromettere il contenuto della memoria.== Redis ha già un po' di sandboxing, ma la protezione completa non è raggiungibile.
