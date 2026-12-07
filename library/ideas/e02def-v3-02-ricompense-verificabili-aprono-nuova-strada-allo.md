---
id: e02def-v3-02-ricompense-verificabili-aprono-nuova-strada-allo
lang: it
kind: concetto
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: e02def1370d5
  lang: en
  title: Reflections on AI at the end of 2025
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/157
anchor: where in theory the model can continue to make progress with a very clear reward signal
anchor_check: exact
quiz:
  q: Perché, secondo l'autore, lo scaling non è più limitato dalla quantità di token disponibili?
  a: Perché il reinforcement learning con ricompense verificabili permette al modello di continuare a migliorare su compiti con un segnale di ricompensa chiaro.
image_subjects:
  - en:Reinforcement learning
  - en:AlphaGo
  - en:Large language model
deep: Quando il risultato si può misurare senza ambiguità, come il tempo di esecuzione di un programma, il segnale di ricompensa è preciso e il miglioramento può proseguire per un tempo lungo. Il limite dei token pesa meno proprio dove il giudizio è automatico. La forza del metodo dipende dunque dalla chiarezza del criterio di successo più che dalla quantità di testo disponibile.
deep_from: idea
image:
  key: 8c10b588fc490d5fa9a878b0.webp
  w: 800
  h: 773
  credit: Megajuice
  license: CC0
  page: https://commons.wikimedia.org/wiki/File:Reinforcement_learning_diagram.svg
  article: en:Reinforcement learning
  bg: "#ffffff"
  subject: Schema dell'apprendimento per rinforzo
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-07T08:54:21.417Z
---

# Ricompense verificabili aprono nuova strada allo scaling

Per anni si è pensato che lo scaling dei modelli fosse limitato dalla quantità di token disponibili. Secondo l'autore questo limite non vale più grazie al reinforcement learning con ricompense verificabili. Dove il risultato si può misurare con chiarezza, come migliorare la velocità di un programma, il modello può continuare a progredire per molto tempo. ==Un segnale di ricompensa chiaro è la chiave.== L'autore ritiene che i miglioramenti del reinforcement learning applicato agli LLM saranno la prossima grande novità dell'IA, pur senza essere ancora a un momento come la mossa 37 di AlphaGo.
