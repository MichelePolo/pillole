---
id: 93e3dc-v5-04-separare-la-scelta-dell-azione-dalla
lang: it
kind: concetto
context: Van Hasselt, il double Q-learning
topics:
  - ai
  - matematica
subtopics:
  - agenti
  - probabilita-statistica
source:
  id: 93e3dc44b067
  lang: en
  title: Implementing Deep Reinforcement Learning Models with Tensorflow + OpenAI Gym
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-05-05-drl-implementation/
anchor: use the primary Q network to select the action while the action value is estimated by the target network
anchor_check: exact
quiz:
  q: Perché nel Double Q-learning si separano la selezione dell'azione e la stima del suo valore?
  a: Per evitare che la stessa rete sovrastimi il valore che ha scelto, con instabilità dell'addestramento.
image_subjects:
  - en:Double Q-learning
  - en:Hado van Hasselt
  - en:Q-learning
image_miss: "voce inesistente: en:Double Q-learning · voce inesistente: en:Hado van Hasselt · voce senza immagine libera: en:Q-learning, e voce senza immagine libera: it:Q-learning"
deep: "Quando la stessa rete sceglie il massimo e ne stima il valore, il rumore delle stime viene selezionato insieme all'azione migliore, e il risultato è un valore gonfiato. Separare i due ruoli interrompe questo circolo: l'azione scelta da una rete riceve una stima dall'altra, che non ha subito la stessa selezione. Nella DQN basta quindi che la rete principale scelga e la target valuti, senza introdurre un'architettura nuova."
deep_from: idea
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-07T11:10:12.167Z
---

# Separare la scelta dell'azione dalla sua valutazione

Usare la stessa rete sia per scegliere la migliore azione successiva sia per stimarne il valore porta a sovrastimare i valori, con instabilità nell'addestramento. Il double Q-learning di van Hasselt risolve il problema usando due reti: una sceglie l'azione e l'altra ne valuta il valore. Nella DQN, la modifica minima è far scegliere l'azione alla rete principale e valutarla alla rete target.
