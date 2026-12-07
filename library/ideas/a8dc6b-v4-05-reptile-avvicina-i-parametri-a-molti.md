---
id: a8dc6b-v4-05-reptile-avvicina-i-parametri-a-molti
lang: it
kind: metodo
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: a8dc6bf17c71
  lang: en
  title: "Meta-Learning: Learning to Learn Fast"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-11-30-meta-learning/
anchor: sampling a task, training on it by multiple gradient descent steps, and then moving the model weights towards the new parameters.
anchor_check: exact
quiz:
  q: Come funziona l'aggiornamento di Reptile per ogni compito?
  a: Si campiona un compito, si eseguono più passi di gradiente su di esso e poi si spostano i pesi verso i parametri ottenuti.
image_subjects:
  - en:Reptile (algorithm)
  - en:Model-agnostic meta-learning
  - en:Gradient descent
image_miss: "voce inesistente: en:Reptile (algorithm) · voce inesistente: en:Model-agnostic meta-learning · formato non gestito (video/webm): Gradient_Descent_in_2D.webm"
deep: "Reptile sposta i pesi verso i parametri trovati dopo pochi passi su ciascun compito, e così il modello si avvicina alle soluzioni di molti compiti insieme. L'idea somiglia a MAML, ma evita il calcolo delle derivate seconde. La differenza pesa sul costo: senza quelle derivate il metodo resta semplice e molto meno oneroso da eseguire."
deep_from: idea
prompt_version: v4
model: claude-haiku-5-5
created: 2026-12-01T19:28:32.334Z
---

# Reptile avvicina i parametri a molti compiti

Reptile è un algoritmo di meta-ottimizzazione semplice: per ogni compito esegue alcuni passi di gradiente e poi sposta i pesi verso i nuovi parametri ottenuti. Secondo Nichol, Achiam e Schulman, questo porta il modello vicino alle soluzioni ottimali di molti compiti insieme. Il metodo è simile a MAML, ma non richiede di calcolare le derivate seconde, quindi è molto più economico.
