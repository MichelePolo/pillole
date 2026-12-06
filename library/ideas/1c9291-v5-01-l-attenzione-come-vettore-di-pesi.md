---
id: 1c9291-v5-01-l-attenzione-come-vettore-di-pesi
lang: it
kind: concetto
context: Lilian Weng, sull'attenzione nel deep learning
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 1c9291c74af3
  lang: en
  title: Attention? Attention!
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-06-24-attention/
anchor: attention in deep learning can be broadly interpreted as a vector of importance weights
anchor_check: exact
quiz:
  q: Nel deep learning, che cosa rappresenta un vettore di attenzione per predire un elemento di una sequenza o di un'immagine?
  a: Un vettore di pesi di importanza che indica quanto ogni altro elemento è correlato all'elemento da predire, usato per fare una media pesata dei valori.
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-06T10:31:02.421Z
---

# L'attenzione come vettore di pesi di importanza

Nel deep learning l'attenzione si può leggere come un vettore di pesi di importanza. Per prevedere un elemento, come un pixel o una parola, si stima quanto è correlato agli altri elementi e si fa una somma dei loro valori pesata da quei punteggi. ==Il risultato è un'approssimazione del bersaglio costruita sulle parti più rilevanti== dell'input, invece che su tutto allo stesso modo.
