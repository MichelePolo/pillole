---
id: 690b3d-v8-03-gli-hash-dovrebbero-reggere-alle-scoperte
lang: it
kind: concetto
context: Zcash, la scelta delle firme su hash
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
source:
  id: 690b3dea28a0
  lang: en
  title: Post-quantum digital signatures | Zcash Bonsai signatures
  author: John
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/22/post-quantum-digital-signatures/
anchor: The same problems are believed to be resistant to mathematical breakthroughs, especially the latter.
anchor_check: exact
quiz:
  q: Secondo John D. Cook, perché la comunità di Zcash avrebbe scelto per le firme uno schema basato su hash?
  a: Perché, dovendo accettare firme molto più grandi, tanto valeva adottare uno schema non vulnerabile a nessuna scoperta matematica prevista.
deep: I due problemi post-quantistici citati dalla fonte sono il module LWE (learning with errors su moduli) e l'inversione delle funzioni hash. Si ritiene che entrambi resistano a scoperte matematiche, soprattutto il secondo.
image_subjects:
  - en:Zcash
  - en:Cryptographic hash function
  - en:Digital signature
image:
  key: b6a594340313df268c8de2cf.webp
  w: 800
  h: 800
  credit: Zcash
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Zcash_logo_(2024%E2%80%93present).svg
  article: en:Zcash
  subject: Logo di Zcash
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-23T02:20:45.653Z
---

# Gli hash dovrebbero reggere alle scoperte matematiche

Cook osserva che i problemi su cui si basano le firme post-quantistiche, e in particolare l'inversione delle funzioni hash (che trasformano un dato in un'impronta di lunghezza fissa), dovrebbero resistere non solo ai computer quantistici ma anche a scoperte matematiche. Zcash, criptovaluta che ha adottato firme post-quantistiche, ha scelto uno schema basato su hash. Cook suppone il ragionamento della sua comunità: se si deve sopportare il peso di firme molto più grandi, conviene spingersi fino a uno schema non vulnerabile a nessuna scoperta matematica prevista.
