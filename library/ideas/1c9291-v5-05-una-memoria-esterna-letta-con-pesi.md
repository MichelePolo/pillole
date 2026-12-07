---
id: 1c9291-v5-05-una-memoria-esterna-letta-con-pesi
lang: it
kind: concetto
context: Neural Turing Machine di Graves, Wayne e Danihelka (2014)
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
anchor: Neural Turing Machine (NTM, Graves, Wayne & Danihelka, 2014) is a model architecture for coupling a neural network with external memory storage.
anchor_check: exact
quiz:
  q: Nella Neural Turing Machine, come avviene la lettura dalla memoria esterna?
  a: Come somma di tutte le righe della memoria pesata dai pesi di attenzione, in modo morbido e differenziabile.
warnings:
  - occhiello di 9 parole (avviso oltre 8)
image_subjects:
  - en:Neural Turing machine
  - en:Turing machine
  - en:Alex Graves
deep: "La memoria esterna non viene letta cella per cella con un indirizzo netto, ma come miscela di tutte le righe, ciascuna con un peso. Così ogni operazione è una funzione continua, e l'errore può risalire fino ai pesi della rete lungo il gradiente. Il paragone con la macchina di Turing regge sul piano dei compiti, ma la memoria resta finita: non c'è un nastro infinito, solo una matrice di dimensione fissata."
deep_from: idea
image:
  key: 305838239003153b81f29ac0.webp
  w: 800
  h: 533
  credit: Rocky Acosta
  license: CC BY 3.0
  page: https://commons.wikimedia.org/wiki/File:Turing_Machine_Model_Davey_2012.jpg
  article: en:Turing machine
  subject: Macchina di Turing
  subject_by: model
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-06T10:31:02.424Z
---

# Una memoria esterna letta con pesi morbidi

La Neural Turing Machine accoppia una rete neurale a una memoria esterna organizzata come una matrice di righe. La lettura non avviene su una singola cella, ma è una somma di tutte le righe pesata dall'attenzione, quindi resta differenziabile e addestrabile con la discesa del gradiente. Il modello richiama così l'idea della macchina di Turing, con una memoria però finita.
