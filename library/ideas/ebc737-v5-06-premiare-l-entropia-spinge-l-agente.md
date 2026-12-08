---
id: ebc737-v5-06-premiare-l-entropia-spinge-l-agente
lang: it
kind: concetto
context: Haarnoja et al., la Soft Actor-Critic
topics:
  - ai
  - matematica
subtopics:
  - agenti
  - probabilita-statistica
source:
  id: ebc73787cbe5
  lang: en
  title: Policy Gradient Algorithms
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-04-08-policy-gradient/
anchor: incorporates the entropy measure of the policy into the reward to encourage exploration
anchor_check: exact
quiz:
  q: Nella Soft Actor-Critic, che cosa fa il termine di entropia aggiunto al rendimento?
  a: Incoraggia l'agente a comportarsi nel modo più casuale possibile, favorendo esplorazione e più strategie quasi ottimali.
warnings:
  - corpo di 49 parole (60-120)
image_subjects:
  - en:Soft actor-critic
  - en:Reinforcement learning
image_miss: "voce inesistente: en:Soft actor-critic · en:Reinforcement learning: immagine già usata da 3 idee"
deep: Un termine di entropia nel rendimento significa che la casualità non è un difetto da eliminare, ma una parte dell'obiettivo. Ne deriva che l'agente può mantenere in parallelo più strategie quasi ottimali, invece di convergere presto su una sola. Il parametro di temperatura decide quanto pesa questo termine rispetto al rendimento, e quindi quanto l'agente resta esplorativo.
deep_from: idea
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-07T11:41:55.078Z
---

# Premiare l'entropia spinge l'agente a esplorare

La Soft Actor-Critic aggiunge al rendimento un termine proporzionale all'entropia della politica, così l'agente impara a comportarsi nel modo più casuale possibile pur riuscendo nel compito. Questo favorisce l'esplorazione e permette di catturare più strategie quasi ottimali con probabilità simili. Il parametro di temperatura regola quanto pesa questo termine.
