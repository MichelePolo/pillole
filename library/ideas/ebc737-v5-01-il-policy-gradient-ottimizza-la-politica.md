---
id: ebc737-v5-01-il-policy-gradient-ottimizza-la-politica
lang: it
kind: concetto
context: Lilian Weng, sui metodi policy gradient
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
anchor: The policy gradient methods target at modeling and optimizing the policy directly.
anchor_check: exact
quiz:
  q: Nel policy gradient, che cosa viene modellato e ottimizzato direttamente, invece del valore delle singole azioni?
  a: La politica stessa, cioè la distribuzione di probabilità sulle azioni dato lo stato, parametrizzata da θ.
image_subjects:
  - en:Policy gradient method
  - en:Reinforcement learning
image_miss: "voce senza immagine libera: en:Policy gradient method · en:Reinforcement learning: immagine già usata da 3 idee"
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-07T11:41:55.076Z
---

# Il policy gradient ottimizza la politica direttamente

Invece di stimare il valore di ogni azione e scegliere quella migliore, il policy gradient modella la politica come una funzione parametrizzata e la migliora seguendo la direzione del gradiente del rendimento atteso. Questo approccio diventa naturale quando lo spazio delle azioni è continuo, perché cercare il massimo di Q su un insieme infinito di azioni sarebbe troppo costoso. Il risultato è un metodo che lavora direttamente sul comportamento dell'agente.
