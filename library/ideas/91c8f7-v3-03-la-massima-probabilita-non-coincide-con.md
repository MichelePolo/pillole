---
id: 91c8f7-v3-03-la-massima-probabilita-non-coincide-con
lang: it
kind: concetto
topics:
  - ai
  - psicologia
subtopics:
  - modelli-linguistici
  - psicologia-sociale
source:
  id: 91c8f7fce27f
  lang: en
  title: Controllable Neural Text Generation
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2021-01-02-controllable-text-generation/
anchor: However, maximization-based decoding does not guarantee high-quality generation.
anchor_check: exact
quiz:
  q: Perché massimizzare la probabilità di ogni token non basta a generare testo di qualità?
  a: Perché le scelte umane hanno probabilità più variabile e sorprendente, e il testo più probabile tende a essere meno naturale.
image_subjects:
  - en:Beam search
  - it:Ricerca a fascio
  - en:Language model
deep: Una sequenza di parole molto probabili, scelta passo dopo passo, risulta spesso piatta e prevedibile. Le parole usate dalle persone hanno invece una probabilità più variabile, e proprio questa variazione le rende sorprendenti. Secondo i ricercatori citati, filtrare le opzioni che sorprendono troppo produce testi più naturali, in linea con l'ipotesi della densità informativa uniforme.
deep_from: idea
image:
  key: f94f7f28f56847bc46fc3624.webp
  w: 349
  h: 231
  credit: BogdanShevchenko
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Beam_search.gif
  article: en:Beam search
  subject: Schema di beam search con larghezza 3
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-18T10:18:36.871Z
---

# La massima probabilità non coincide con la qualità

Massimizzare la probabilità ad ogni passo, come fa la ricerca a fascio, non garantisce un testo di buona qualità. Le parole scelte dagli esseri umani hanno una probabilità più variabile e quindi più sorprendente. Secondo i ricercatori citati, questo spiega perché tecniche che filtrano le opzioni ad alta sorpresa producano spesso testi più naturali, in linea con l'ipotesi della densità informativa uniforme.
