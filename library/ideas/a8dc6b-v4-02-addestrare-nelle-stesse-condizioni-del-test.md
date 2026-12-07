---
id: a8dc6b-v4-02-addestrare-nelle-stesse-condizioni-del-test
lang: it
kind: metodo
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: a8dc6bf17c71
  lang: en
  title: "Meta-Learning: Learning to Learn Fast"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-11-30-meta-learning/
anchor: To make the training process mimics what happens during inference
anchor_check: exact
quiz:
  q: Perché conviene simulare il test durante l'addestramento di un modello di meta-learning?
  a: Perché il modello impara a usare piccoli insiemi di supporto per generalizzare, esattamente come farà quando sarà usato su compiti nuovi.
warnings:
  - corpo di 56 parole (60-120)
image_subjects:
  - en:Meta-learning (computer science)
  - en:Few-shot learning
  - en:Lilian Weng
deep: Un modello che deve generalizzare da pochi esempi impara a farlo se durante l'addestramento vive la stessa situazione del momento in cui verrà usato. Gli insiemi artificiali, con un sottoinsieme di etichette e un piccolo supporto separato dalle previsioni, riproducono questo compito. La conseguenza è che l'allenamento diventa un esercizio della capacità che servirà davvero, non una preparazione generica.
deep_from: idea
image:
  key: 5299a5787a110b7930c62a33.webp
  w: 800
  h: 383
  credit: Offnfopt
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Multi-Layer_Neural_Network-Vector-Blank.svg
  article: it:Apprendimento da pochi esempi
  bg: "#ffffff"
  subject: Rete neurale a più strati
  subject_by: model
prompt_version: v4
model: claude-haiku-5-5
created: 2026-12-01T19:28:32.332Z
---

# Addestrare nelle stesse condizioni del test

Per imparare a generalizzare da pochi esempi, il modello va addestrato simulando la situazione in cui verrà usato. Si creano quindi dataset artificiali, campionando un sottoinsieme di etichette e separando un piccolo insieme di supporto da un insieme di previsione. ==Il modello impara così a usare il supporto per prevedere nuovi casi==, come accade durante l'inferenza.
