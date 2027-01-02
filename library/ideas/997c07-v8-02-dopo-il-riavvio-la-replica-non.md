---
id: 997c07-v8-02-dopo-il-riavvio-la-replica-non
lang: it
kind: dato
context: "Redis 4.0, il bug #4483 sugli script Lua"
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: 997c07939236
  lang: en
  title: Redis PSYNC2 bug post mortem
  site: antirez.com
  url: http://antirez.com/news/115
anchor: However the slave Lua scripting engine is flushed of all the scripts after the restart, so is not able to process such commands.
anchor_check: exact
quiz:
  q: "Nel bug #4483 di Redis 4.0, perché una replica riavviata non poteva elaborare certi comandi del backlog?"
  a: Perché il backlog conteneva comandi EVALSHA, ma al riavvio il motore Lua della replica era stato svuotato degli script, quindi non poteva eseguirli.
deep: Il rimedio consiste nel salvare gli script Lua direttamente nell'RDB, così da ricaricarli dopo il riavvio. Tra diverse patch proposte nella segnalazione è stata scelta quella che non creava incompatibilità del formato RDB con le versioni precedenti. Per impostazione predefinita Redis replica lo script stesso, non i singoli comandi che esegue.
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
  subject: Logo del linguaggio Lua
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-18T02:21:06.475Z
---

# Dopo il riavvio la replica non eseguiva gli script Lua

Nel bug #4483 di Redis 4.0, dopo il riavvio di una replica e il ricaricamento dello stato di replicazione dall'RDB (l'istantanea dei dati su disco), il backlog del master (il buffer dei comandi recenti) poteva contenere esecuzioni di script Lua (linguaggio di scripting) sotto forma di comandi EVALSHA, che richiamano lo script per identificativo. Ma il motore Lua della replica viene svuotato di tutti gli script al riavvio, quindi non può eseguire quei comandi. ==La replica smetteva di applicare le scritture generate dagli script==, a meno che questi usassero la replicazione dei comandi, che non è l'impostazione predefinita.
