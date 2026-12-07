---
id: 4dab64-v3-03-la-distillazione-trasferisce-competenze-da-un
lang: it
kind: metodo
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 4dab64a7e3ce
  lang: en
  title: Large Transformer Model Inference Optimization
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2023-01-10-inference-optimization/
anchor: transferring skills from a pre-trained expensive model (“teacher model”) into the student
anchor_check: exact
quiz:
  q: Cosa rende possibile la distillazione tra un insegnante e uno studente?
  a: "La compatibilità dello spazio di output: lo studente può avere un'architettura diversa purché imiti le uscite dell'insegnante."
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - en:Knowledge distillation
  - en:BERT (language model)
  - it:Rete neurale artificiale
deep: Ciò che lo studente eredita dall'insegnante è un comportamento, cioè il modo in cui risponde, e non la sua struttura interna. Per questo le due reti possono avere forme molto diverse e restare confrontabili, purché producano uscite nello stesso spazio. Il caso di DistilBERT, con il 40% di parametri in meno e il 97% delle prestazioni conservate, mostra che una parte rilevante di ciò che il modello grande sa può passare per imitazione.
deep_from: idea
image:
  key: 436e4886dd0257328fe7d292.webp
  w: 800
  h: 1067
  credit: Wiso
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Neural_network_example_it.svg
  article: it:Rete neurale artificiale
  bg: "#ffffff"
  subject: Schema di una rete neurale
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-07T08:54:21.320Z
---

# La distillazione trasferisce competenze da un modello grande a uno piccolo

Nella distillazione della conoscenza un modello piccolo, detto studente, viene addestrato a imitare le uscite di un modello grande e costoso, detto insegnante. Non servono architetture identiche, basta che lo spazio di output sia compatibile. Il risultato è un modello più economico da far girare, che conserva gran parte delle prestazioni. L'autrice cita come esempio DistilBERT, che riduce i parametri di BERT del 40% mantenendo il 97% delle prestazioni.
