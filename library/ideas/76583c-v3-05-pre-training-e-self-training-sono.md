---
id: 76583c-v3-05-pre-training-e-self-training-sono
lang: it
kind: dato
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 76583c4985bd
  lang: en
  title: "Learning with not Enough Data Part 1: Semi-Supervised Learning"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2021-12-05-semi-supervised/
anchor: Self-training can bring in additive improvement on top of pre-training, even using the same data source.
anchor_check: exact
quiz:
  q: Quando il pre-training smette di essere utile secondo gli esperimenti citati?
  a: Quando sono disponibili molti esempi etichettati per il compito downstream, dove diventa neutro o dannoso.
warnings:
  - corpo di 51 parole (60-120)
image_subjects:
  - en:Transfer learning
  - en:Semi-supervised learning
  - en:Self-supervised learning
image_miss: "en:Transfer learning: immagine già usata da un'idea della stessa fonte · voce senza immagine libera: en:Weak supervision, e voce senza immagine libera: it:Apprendimento debolmente supervisionato · voce senza immagine libera: en:Self-supervised learning, e voce senza immagine libera: it:Apprendimento auto-supervisionato"
deep: Il pre-training aiuta soprattutto quando gli esempi etichettati sono pochi, mentre con dati abbondanti il suo contributo diventa nullo o perfino negativo. Il self-training, invece, può funzionare anche quando il pre-training non serve, e i due effetti possono sommarsi. Usarli insieme significa coprire situazioni diverse con strumenti che non si escludono a vicenda.
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-11T10:12:51.187Z
---

# Pre-training e self-training sono complementari

Secondo gli esperimenti citati, il self-training aiuta anche quando il pre-training non funziona, e i due approcci possono sommarsi. Il pre-training è utile con pochi dati etichettati, ma diventa neutro o dannoso quando i dati etichettati sono abbondanti. Per questo la combinazione dei due metodi è spesso la strada più efficace.
