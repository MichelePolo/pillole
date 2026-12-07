---
id: 1c9291-v5-03-collegamenti-diretti-tra-decoder-e-tutto
lang: it
kind: metodo
context: Bahdanau et al., l'attenzione nella traduzione neurale
topics:
  - ai
  - tecnologia
subtopics:
  - modelli-linguistici
  - architettura-software
source:
  id: 1c9291c74af3
  lang: en
  title: Attention? Attention!
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-06-24-attention/
anchor: the secret sauce invented by attention is to create shortcuts between the context vector and the entire source input
anchor_check: exact
quiz:
  q: Nell'attenzione applicata alla traduzione neurale, che cosa cambia rispetto a un unico vettore di contesto?
  a: Ogni parola in uscita ha collegamenti pesati verso tutta la frase di partenza, e i pesi cambiano per ogni parola, così da non perdere le parti iniziali.
warnings:
  - occhiello di 10 parole (avviso oltre 8)
image_subjects:
  - en:Attention (machine learning)
  - en:Neural machine translation
  - en:Dzmitry Bahdanau
deep: "Con l'attenzione il decoder non è più costretto a riassumere tutto in un solo punto: può guardare direttamente le parole di partenza e pesarle in modo diverso a ogni parola prodotta. Di conseguenza due parole lontane nella frase possono essere messe in relazione quanto due parole vicine. L'allineamento tra le due lingue non viene scritto a mano, ma si ricava dall'addestramento stesso."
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
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-06T10:31:02.422Z
---

# Collegamenti diretti tra decoder e tutto l'input

Il meccanismo di attenzione nato per la traduzione automatica crea scorciatoie tra il vettore di contesto e l'intera sequenza di partenza, invece di affidarsi solo all'ultimo stato dell'encoder. I pesi di questi collegamenti cambiano per ogni parola in uscita. Così la dipendenza tra parole di frasi diverse non dipende più dalla distanza che le separa, e l'allineamento tra lingua di partenza e di arrivo viene appreso durante l'addestramento.
