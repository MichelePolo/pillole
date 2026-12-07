---
id: 18b05e-v3-05-due-agenti-che-si-sfidano-generano
lang: it
kind: metodo
topics:
  - ai
subtopics:
  - agenti
source:
  id: 18b05e29ab9d
  lang: en
  title: Curriculum for Reinforcement Learning
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2020-01-29-curriculum-rl/
anchor: Alice challenges Bob to achieve the same state and Bob attempts to complete it as fast as he can
anchor_check: exact
quiz:
  q: Perché in questo metodo il compito proposto da Alice è sempre risolvibile?
  a: Perché Alice ha già eseguito il compito prima di proporlo a Bob, quindi sa che è possibile raggiungerlo.
image_subjects:
  - en:Reinforcement learning
  - en:Self-play
  - it:Apprendimento per rinforzo
image_miss: "en:Reinforcement learning: immagine già usata da 6 idee · voce senza immagine libera: en:Self-play · it:Apprendimento per rinforzo: immagine già usata da 6 idee"
deep: "Il dettaglio decisivo è il premio di Alice: cresce quando Bob impiega più tempo, ma non quando il compito diventa impossibile, perché in quel caso lei stessa lo avrebbe risolto. Così la difficoltà aumenta da sola, restando entro compiti che possono essere completati. Il metodo dipende però da ambienti reversibili o ripristinabili, perché Bob deve poter riportare lo stato iniziale: senza questa condizione la competizione non produce una serie di compiti utili."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-23T10:53:54.472Z
---

# Due agenti che si sfidano generano compiti sempre più impegnativi

Nel self-play asimmetrico descritto da Sukhbaatar e colleghi, un agente, Alice, porta l'ambiente in un nuovo stato, e un secondo agente, Bob, deve riportare l'ambiente allo stato iniziale il più in fretta possibile. Alice è premiata quando Bob impiega più tempo, ma non quando il compito diventa impossibile, perché prima lo risolve lei stessa. Così l'interazione tra i due costruisce automaticamente una serie di compiti crescenti, sempre risolvibili. Il metodo funziona solo in ambienti reversibili o ripristinabili, condizione importante da ricordare quando si valuta se applicarlo.
