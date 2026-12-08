---
id: 95e296-v4-01-i-modelli-generativi-a-flusso-calcolano
lang: it
kind: concetto
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 95e296d541c5
  lang: en
  title: Flow-based Deep Generative Models
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-10-13-flow-models/
anchor: Unlike other two, the model explicitly learns the data distribution
anchor_check: exact
quiz:
  q: Che cosa distingue i modelli a flusso dai GAN e dai VAE riguardo alla distribuzione dei dati?
  a: I modelli a flusso apprendono esplicitamente la distribuzione di probabilità dei dati, mentre GAN e VAE non lo fanno esplicitamente.
image_subjects:
  - en:Flow-based generative model
  - en:Generative model
image_miss: "voce senza immagine libera: en:Flow-based generative model · voce senza immagine libera: en:Generative model"
deep: "Molti modelli generativi lavorano senza poter dire quanto sia probabile un dato specifico, mentre i modelli a flusso lo calcolano direttamente. Questo cambia il modo in cui si usa lo stesso sistema: la stessa struttura può generare nuovi esempi, stimare quanto sono plausibili e risalire alle variabili nascoste. Il vincolo di trasformazioni invertibili è il prezzo da pagare per questa precisione."
deep_from: idea
prompt_version: v4
model: claude-haiku-5-5
created: 2026-12-03T00:37:50.155Z
---

# I modelli generativi a flusso calcolano la densità esatta

A differenza dei GAN e dei VAE, i modelli generativi basati su flussi apprendono esplicitamente la distribuzione di probabilità dei dati, p(x). Costruiscono questa distribuzione con una sequenza di trasformazioni invertibili, e per questo la funzione di perdita può essere semplicemente la log-verosimiglianza negativa. ==Il vantaggio è poter calcolare esattamente la probabilità di ogni dato.== Questo permette di fare generazione, stima della densità e inferenza sulle variabili latenti con un unico modello.
