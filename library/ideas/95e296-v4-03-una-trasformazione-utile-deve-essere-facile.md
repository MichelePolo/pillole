---
id: 95e296-v4-03-una-trasformazione-utile-deve-essere-facile
lang: it
kind: concetto
topics:
  - ai
  - matematica
subtopics:
  - modelli-linguistici
  - probabilita-statistica
source:
  id: 95e296d541c5
  lang: en
  title: Flow-based Deep Generative Models
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-10-13-flow-models/
anchor: It is easily invertible.
anchor_check: exact
quiz:
  q: Quali due proprietà deve avere una trasformazione per essere usata in un flusso normalizzante?
  a: Deve essere facilmente invertibile e avere un determinante jacobiano facile da calcolare.
image_subjects:
  - en:Flow-based generative model
image_miss: "voce senza immagine libera: en:Flow-based generative model"
deep: "Il vincolo non è un dettaglio tecnico: ogni passaggio del modello deve poter essere ribaltato per leggere la probabilità di un dato osservato. Se il determinante fosse costoso da calcolare, il costo peserebbe a ogni valutazione. La struttura triangolare degli accoppiamenti affini riduce il calcolo a un prodotto di pochi termini, e così la verifica resta veloce anche con molte dimensioni."
deep_from: idea
prompt_version: v4
model: claude-haiku-5-5
created: 2026-12-03T00:37:50.156Z
---

# Una trasformazione utile deve essere facile da invertire

Perché un flusso sia praticabile, ogni trasformazione deve avere due proprietà: deve essere facilmente invertibile e il suo determinante jacobiano deve essere facile da calcolare. Senza queste due condizioni non è possibile valutare la log-verosimiglianza in modo efficiente. Le trasformazioni ad accoppiamento affine di RealNVP soddisfano entrambe, e il loro jacobiano è triangolare, quindi il determinante è il prodotto della diagonale.
