---
id: 9e1d58-v6-02-il-futuro-vale-meno-del-presente
lang: it
kind: concetto
context: Lilian Weng, sul fattore di sconto
topics:
  - ai
  - economia
subtopics:
  - agenti
  - economia-comportamentale
source:
  id: 9e1d58627b38
  lang: en
  title: A (Long) Peek into Reinforcement Learning
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-02-19-rl-overview/
anchor: The discounting factor $\gamma \in [0, 1]$ penalize the rewards in the future
anchor_check: exact
quiz:
  q: Perché nel reinforcement learning le ricompense future vengono scontate con un fattore gamma minore di uno?
  a: Perché il futuro è più incerto, i benefici immediati sono preferibili e lo sconto rende finito il calcolo del ritorno.
deep: Il fattore di sconto non è solo un artificio matematico. Se gamma è vicino a zero, l'agente ottimizza solo le ricompense immediate e può trascurare conseguenze future importanti. Se gamma è vicino a uno, guarda lontano ma apprende più lentamente e con più incertezza. Il testo usa l'esempio del mercato azionario e della preferenza per il divertimento di oggi rispetto a quello tra cinque anni.
image_subjects:
  - en:Reinforcement learning
  - it:Apprendimento per rinforzo
image_miss: "en:Reinforcement learning: immagine già usata da 3 idee · it:Apprendimento per rinforzo: immagine già usata da 3 idee"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-08T13:22:50.937Z
---

# Il futuro vale meno del presente

Nel calcolo della ricompensa totale, le ricompense future vengono moltiplicate per un fattore di sconto gamma compreso tra zero e uno. Più una ricompensa è lontana, meno pesa nella decisione di oggi. Lo sconto ha tre motivi: il futuro è più incerto, un beneficio immediato è preferibile a uno lontano, e il calcolo resta finito anche quando gli stati possono ripetersi all'infinito. ==Lo sconto rende gestibile un obiettivo che altrimenti guarderebbe all'infinito.== La scelta del valore di gamma decide quanto l'agente guarda lontano.
