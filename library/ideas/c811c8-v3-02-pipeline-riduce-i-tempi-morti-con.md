---
id: c811c8-v3-02-pipeline-riduce-i-tempi-morti-con
lang: it
kind: metodo
topics:
  - ai
  - tecnologia
subtopics:
  - infrastrutture
  - modelli-linguistici
source:
  id: c811c8fa03ef
  lang: en
  title: How to Train Really Large Models on Many GPUs?
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2021-09-25-train-large/
anchor: The main idea is to split one minibatch into multiple microbatches and enable each stage worker to process one microbatch simultaneously.
anchor_check: exact
quiz:
  q: Perché dividere un minibatch in microbatch migliora l'uso delle macchine?
  a: Perché permette a più stadi di lavorare contemporaneamente su microbatch diversi, riducendo il tempo di inattività.
image_subjects:
  - en:Pipeline (computing)
  - en:Parallel computing
deep: "Senza microbatch, la pipeline sarebbe una catena di attese in cui ogni stadio aspetta quello precedente. Dividere il minibatch permette agli stadi di lavorare su pezzi diversi nello stesso momento, e la bolla di inattività diminuisce quando i microbatch superano di molto le partizioni. Il vantaggio non è gratuito: la comunicazione tra macchine e la sincronizzazione dei gradienti restano costi da pagare."
deep_from: idea
image:
  key: 2ea5677a2d099d878a7131f5.webp
  w: 800
  h: 530
  credit: Argonne National Laboratory's Flickr page
  license: CC BY-SA 2.0
  page: https://commons.wikimedia.org/wiki/File:IBM_Blue_Gene_P_supercomputer.jpg
  article: en:Parallel computing
  subject: Supercomputer IBM Blue Gene/P
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-13T09:39:20.095Z
---

# La pipeline riduce i tempi morti con i microbatch

Nel parallelismo a pipeline un minibatch viene diviso in microbatch, così che più stadi di macchine lavorino contemporaneamente su parti diverse dei dati. Senza questo accorgimento, una rete divisa in strati farebbe lavorare una macchina alla volta, lasciando le altre inattive. ==Il tempo di inattività, la cosiddetta bolla, si riduce quando il numero di microbatch è molto maggiore del numero di partizioni.== Restano comunque costi di comunicazione e di sincronizzazione dei gradienti.
