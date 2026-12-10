---
id: 9e1d58-v6-03-aggiornare-una-stima-con-altre-stime
lang: it
kind: metodo
context: Lilian Weng, le differenze temporali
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
anchor: TD learning methods update targets with regard to existing estimates rather than exclusively relying on actual rewards and complete returns
anchor_check: exact
quiz:
  q: Nel reinforcement learning, che cosa distingue il bootstrapping delle differenze temporali dal metodo Monte Carlo?
  a: Le differenze temporali aggiornano le stime usando altre stime e possono imparare da episodi incompleti, mentre Monte Carlo attende la fine dell'episodio.
deep: "Il bootstrapping è efficiente ma introduce un rischio: se la stima del punto successivo è sbagliata, l'errore si propaga all'indietro lungo la catena di stati. Questo rischio è legato alla cosiddetta «triade letale» (deadly triad), la combinazione di off-policy, approssimazione non lineare e bootstrapping, che può rendere l'addestramento instabile o divergente."
image_subjects:
  - en:Temporal difference learning
  - en:Richard S. Sutton
image:
  key: b63a847c17cf4f5751358daf.webp
  w: 800
  h: 811
  credit: Xuthoria
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:SD_2025_-_Richard_Sutton_01_(cropped).jpg
  article: en:Richard S. Sutton
  subject: Richard S. Sutton
  focus:
    x: 0.47
    y: 0.47
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-08T13:22:50.943Z
---

# Aggiornare una stima con altre stime

Il metodo delle differenze temporali aggiorna il valore di uno stato usando la ricompensa appena ricevuta e il valore stimato dello stato successivo, senza aspettare la fine dell'episodio. Questa tecnica si chiama bootstrapping: una stima viene corretta con altre stime. Rispetto al metodo Monte Carlo, che attende la conclusione completa dell'episodio, le differenze temporali possono imparare anche da esperienze incomplete. ==Aggiornare una stima con un'altra stima permette di imparare prima.==
