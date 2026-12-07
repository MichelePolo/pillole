---
id: ee5cc0-v5-05-stream-occupa-molto-meno-memoria
lang: it
kind: dato
context: Redis Streams, il confronto di memoria di antirez
topics:
  - tecnologia
subtopics:
  - infrastrutture
source:
  id: ee5cc03e85b5
  lang: en
  title: Redis streams as a pure data structure
  site: antirez.com
  url: http://antirez.com/news/128
anchor: Sorted Set + Hash memory usage = 220 MB (242 RSS)
anchor_check: exact
quiz:
  q: Nel confronto di memoria di antirez, quanto spazio occupa lo stream rispetto al sorted set più hash per un milione di partite?
  a: "Circa tredici volte meno: 16,8 MB contro 220 MB."
image_subjects:
  - en:Radix tree
  - en:Redis
image_miss: "en:Radix tree: immagine già usata da un'idea della stessa fonte · voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-07T11:41:55.060Z
---

# Stream occupa molto meno memoria

In un test di antirez, un milione di partite occupava 220 MB con un sorted set più hash, mentre con lo stream ne occupava 16,8 MB, cioè circa tredici volte meno. Il risparmio deriva dalla codifica compatta dei nodi macro, dalla compressione delta e dal collegamento dei nodi tramite un albero radix, che permette comunque accessi rapidi. Per l'utente questi dettagli restano invisibili.
