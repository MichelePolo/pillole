---
id: 57cf4a-v3-01-le-immagini-diventano-testo-per-un
lang: it
kind: concetto
topics:
  - ai
  - tecnologia
subtopics:
  - modelli-linguistici
source:
  id: 57cf4a2ec0df
  lang: en
  title: Generalized Visual Language Models
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2022-06-09-vlm/
anchor: images are divided into multiple smaller patches and each patch is treated as one
anchor_check: exact
quiz:
  q: Perché si possono trattare le patch di un'immagine come token di testo?
  a: Perché suddividendo l'immagine in patch, ciascuna può essere inserita nella sequenza come un token, permettendo al modello di elaborare testo e immagini insieme.
image_subjects:
  - en:Vision transformer
  - en:Transformer (deep learning architecture)
  - en:Multimodal learning
deep: Spezzare l'immagine in patch e trattare ciascuna come un token fa entrare la visione nello stesso flusso in cui il modello legge le parole. Così i legami tra ciò che si vede e le parole non passano da un rilevatore di oggetti separato, ma vengono appresi durante l'addestramento su testo e immagini insieme. Il modello costruisce da sé questa corrispondenza.
deep_from: idea
image:
  key: 6c7a52d64d892d36263d0138.webp
  w: 800
  h: 442
  credit: Daniel Voigt Godoy
  license: CC BY 4.0
  page: https://commons.wikimedia.org/wiki/File:Vision_Transformer.png
  article: en:Vision transformer
  subject: Schema del vision transformer
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-08T09:06:54.724Z
---

# Le immagini diventano testo per un modello linguistico

Per far ragionare un modello linguistico sulle immagini si può trattare la visione come un'altra forma di input. Un approccio diretto è dividere l'immagine in patch e trattare ciascuna patch come un token della sequenza, addestrando il modello su testo e immagini insieme. In questo modo il modello può scoprire da sé i legami tra ciò che vede e le parole che usa, invece di passare da un rilevatore di oggetti separato.
