---
id: 93e3dc-v5-01-q-learning-aggiorna-il-valore-con
lang: it
kind: concetto
context: Lilian Weng, il Q-learning tabellare
topics:
  - ai
subtopics:
  - agenti
source:
  id: 93e3dc44b067
  lang: en
  title: Implementing Deep Reinforcement Learning Models with Tensorflow + OpenAI Gym
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-05-05-drl-implementation/
anchor: it does not follow the current policy but rather adopt the best Q value
anchor_check: exact
quiz:
  q: Nel Q-learning, quale valore viene usato per aggiornare la stima di un'azione nello stato corrente?
  a: Il valore massimo delle azioni nello stato successivo, non quello dell'azione scelta dalla politica.
image_subjects:
  - en:Q-learning
  - en:Reinforcement learning
  - en:Markov decision process
deep: "Nel Q-learning il valore di un'azione si aggiorna guardando al miglior risultato possibile nello stato successivo, non all'azione che l'agente compirà davvero. Questo spiega perché l'algoritmo converge alla politica ottimale anche quando esplora a caso. La versione tabellare tiene i valori in un semplice dizionario, senza modelli di apprendimento automatico, e regge solo finché gli stati restano pochi o discretizzati: oltre, la tabella cresce fuori controllo."
deep_from: idea
image:
  key: fdfa38aec4982b586bde7c5e.webp
  w: 800
  h: 640
  credit: waldoalvarez
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Markov_Decision_Process.svg
  article: it:Processo decisionale di Markov
  bg: "#ffffff"
  subject: Schema di un processo decisionale di Markov
  subject_by: model
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-07T11:10:12.165Z
---

# Q-learning aggiorna il valore con il massimo futuro

Nel Q-learning il valore di un'azione in uno stato viene aggiornato usando il valore migliore raggiungibile nello stato successivo, non quello dell'azione che la politica sceglierà davvero. Per questo l'algoritmo impara la politica ottimale anche esplorando in modo casuale. Nell'implementazione più semplice i valori Q si tengono in un dizionario, senza alcun modello di apprendimento automatico. Il limite è che lo spazio degli stati deve restare piccolo o discretizzato, altrimenti il dizionario esplode.
