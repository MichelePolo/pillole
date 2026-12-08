---
id: 9e1d58-v6-01-un-agente-impara-dalle-ricompense-non
lang: it
kind: concetto
context: Lilian Weng, sul reinforcement learning
topics:
  - ai
subtopics:
  - agenti
source:
  id: 9e1d58627b38
  lang: en
  title: A (Long) Peek into Reinforcement Learning
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-02-19-rl-overview/
anchor: The agent ought to take actions so as to maximize cumulative rewards.
anchor_check: exact
quiz:
  q: Nel reinforcement learning, quale segnale guida un agente che si trova in un ambiente sconosciuto?
  a: Un segnale di ricompensa ottenuto interagendo con l'ambiente, che l'agente cerca di massimizzare nel tempo.
deep: "Il testo ricorda che l'idea è nata per problemi concreti: un bot che gioca per ottenere punteggi alti, o un robot che completa compiti fisici. In entrambi i casi nessuno spiega all'agente quale mossa sia giusta; l'agente deve scoprirlo provando e osservando quanto guadagna. Questo rende il metodo adatto ai problemi in cui fornire esempi corretti è costoso o impossibile."
image_subjects:
  - it:Apprendimento per rinforzo
  - en:Reinforcement learning
image_miss: "it:Apprendimento per rinforzo: immagine già usata da 3 idee · en:Reinforcement learning: immagine già usata da 3 idee"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-08T13:22:50.930Z
---

# Un agente impara dalle ricompense, non da esempi

Nel reinforcement learning un agente si trova in un ambiente sconosciuto, compie azioni e riceve un segnale di ricompensa. Il suo obiettivo è massimizzare la ricompensa cumulativa nel tempo, non imitare una risposta giusta data in anticipo. Da questa idea discendono quasi tutti i concetti del campo: stati, azioni, politiche e funzioni di valore. ==La ricompensa è l'unico feedback che guida l'apprendimento.== Il campo si distingue così dall'apprendimento supervisionato, dove ogni esempio arriva con la sua risposta corretta.
