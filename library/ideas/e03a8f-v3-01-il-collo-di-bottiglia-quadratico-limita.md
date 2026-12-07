---
id: e03a8f-v3-01-il-collo-di-bottiglia-quadratico-limita
lang: it
kind: concetto
topics:
  - ai
  - tecnologia
subtopics:
  - modelli-linguistici
  - architettura-software
source:
  id: e03a8fbe8af2
  lang: en
  title: Mamba Explained
  author: Kola Ayonrinde
  site: The Gradient
  url: https://thegradient.pub/mamba-explained/
anchor: forward pass is O(n²) time complexity in training (the dreaded quadratic bottleneck)
anchor_check: exact
quiz:
  q: Perché i Transformer rallentano man mano che il contesto cresce?
  a: Perché ogni token deve confrontarsi con tutti i precedenti, e il costo di calcolo cresce con il quadrato della lunghezza della sequenza.
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - en:Transformer (deep learning architecture)
  - en:FlashAttention
  - en:Key-value database
deep: Il costo cresce con il quadrato della lunghezza perché ogni nuovo token deve confrontarsi con tutti quelli precedenti, mentre la cache chiave-valore occupa memoria in modo lineare. Su contesti molto lunghi questo significa rallentamenti e spese crescenti, che non si risolvono con un semplice ritocco. Le soluzioni a finestra o a calcolo ottimizzato alleggeriscono il peso, ma non cambiano la logica del confronto tra tutti i token.
deep_from: idea
image:
  key: 1bf9d23565a430e01fd69d2e.webp
  w: 800
  h: 842
  credit: dvgodoy
  license: CC BY 4.0
  page: https://commons.wikimedia.org/wiki/File:Transformer,_full_architecture.png
  article: en:Transformer (deep learning)
  bg: "#ffffff"
  subject: Architettura del trasformatore
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-06T09:31:46.916Z
---

# Il collo di bottiglia quadratico limita i Transformer nei contesti lunghi

Nei Transformer ogni token può guardare tutti i token precedenti, quindi il costo di calcolo cresce con il quadrato della lunghezza della sequenza e la cache chiave-valore cresce linearmente in memoria. ==Con contesti molto lunghi il modello diventa progressivamente più lento e più costoso da eseguire.== Mitigazioni come l'attenzione a finestra scorrevole o FlashAttention riducono il problema, ma per memorie davvero lunghe serve un approccio diverso.
