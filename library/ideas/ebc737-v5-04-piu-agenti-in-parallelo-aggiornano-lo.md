---
id: ebc737-v5-04-piu-agenti-in-parallelo-aggiornano-lo
lang: it
kind: metodo
context: Mnih et al., l'architettura A3C
topics:
  - ai
  - tecnologia
subtopics:
  - agenti
  - architettura-software
source:
  id: ebc73787cbe5
  lang: en
  title: Policy Gradient Algorithms
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-04-08-policy-gradient/
anchor: A3C enables the parallelism in multiple agent training.
anchor_check: exact
quiz:
  q: Nell'A3C, in che modo le correzioni di più thread entrano nei parametri globali?
  a: Ogni thread aggiorna asincronamente i parametri globali con il proprio gradiente accumulato, come una discesa su minibatch distribuita.
warnings:
  - corpo di 58 parole (60-120)
image_subjects:
  - en:Asynchronous advantage actor-critic
  - en:Reinforcement learning
image_miss: "voce inesistente: en:Asynchronous advantage actor-critic · en:Reinforcement learning: immagine già usata da 3 idee"
deep: Ogni attore lavora con una copia dei parametri e li aggiorna senza attendere gli altri, così la discesa del gradiente diventa un insieme di piccoli passi sparsi. Non c'è un momento di sincronizzazione in cui tutte le correzioni vengono raccolte insieme. Il prezzo è che alcune correzioni arrivano su una politica già cambiata, quindi un attore può agire con una versione diversa della politica.
deep_from: idea
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-07T11:41:55.077Z
---

# Più agenti in parallelo aggiornano lo stesso modello

Nell'A3C più attori lavorano in parallelo, ognuno con una copia dei parametri, e aggiornano in modo asincrono i parametri globali. Ogni thread porta una piccola correzione nella propria direzione, e l'insieme di queste correzioni agisce come una versione parallela della discesa del gradiente su minibatch. Il prezzo dell'asincronia è che i singoli attori possono agire, a volte, con versioni diverse della politica.
