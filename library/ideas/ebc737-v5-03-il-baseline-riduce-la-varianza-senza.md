---
id: ebc737-v5-03-il-baseline-riduce-la-varianza-senza
lang: it
kind: metodo
context: Il REINFORCE, metodo Monte Carlo
topics:
  - ai
subtopics:
  - agenti
source:
  id: ebc73787cbe5
  lang: en
  title: Policy Gradient Algorithms
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-04-08-policy-gradient/
anchor: subtract a baseline value from the return
anchor_check: exact
quiz:
  q: Nel REINFORCE, perché si sottrae al rendimento un valore di riferimento (baseline)?
  a: Per ridurre la varianza della stima del gradiente senza introdurre distorsioni.
warnings:
  - corpo di 48 parole (60-120)
image_subjects:
  - en:Policy gradient method
  - en:Reinforcement learning
image_miss: "voce senza immagine libera: en:Policy gradient method · en:Reinforcement learning: immagine già usata da 3 idee"
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-07T11:41:55.077Z
---

# Un valore di riferimento riduce la varianza senza distorcere la stima

Nel REINFORCE il rendimento usato per aggiornare la politica è rumoroso, perché dipende da un singolo episodio. Sottrarre un valore di riferimento, tipicamente il valore dello stato, rende l'aggiornamento più stabile senza spostarne la direzione media. Per questo sottrarre un baseline quando è possibile è una pratica quasi sempre utile.
