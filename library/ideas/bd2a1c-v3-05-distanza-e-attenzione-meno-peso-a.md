---
id: bd2a1c-v3-05-distanza-e-attenzione-meno-peso-a
lang: it
kind: concetto
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: bd2a1c61491f
  lang: en
  title: The Transformer Family Version 2.0
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2023-01-27-the-transformer-family-v2/
anchor: adds a constant bias term on query-key attention scores, proportional to pairwise distances
anchor_check: exact
quiz:
  q: Che effetto ha il bias di ALiBi sui punteggi di attenzione?
  a: Introduce una penalità proporzionale alla distanza tra query e chiave, favorendo i token recenti e riducendo il peso di quelli lontani.
image_subjects:
  - en:Attention (machine learning)
  - en:Transformer (deep learning architecture)
deep: Quando la penalità cresce con la distanza, il modello è spinto a guardare il contesto vicino senza doverlo imparare dai dati. Il dettaglio interessante è che ogni testa ha un'inclinazione diversa, quindi alcune guardano lontano e altre solo a ciò che è appena passato. La tesi è che la stessa struttura possa reggere sequenze più lunghe di quelle viste in addestramento, e che l'approccio ricordi nello spirito le codifiche posizionali relative.
deep_from: idea
image:
  key: e2c0558ad5c8aae475584485.webp
  w: 800
  h: 596
  credit: Zhang, Aston and Lipton, Zachary C. and Li, Mu and Smola, Alexander J.
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Attention_mechanism_overview.svg
  article: en:Attention (machine learning)
  subject: Schema del meccanismo di attenzione
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-07T08:54:21.451Z
---

# Distanza e attenzione: meno peso a ciò che è lontano

ALiBi aggiunge ai punteggi di attenzione un termine proporzionale alla distanza tra query e chiave, che favorisce i token recenti e penalizza quelli molto lontani. Le penalità crescono a velocità diverse nelle varie teste, con pesi fissati secondo una progressione geometrica invece che appresi. Secondo l'autrice, questo approccio permette al modello di estrapolare a contesti più lunghi di quelli visti in addestramento, e l'idea è simile a quella delle codifiche posizionali relative.
