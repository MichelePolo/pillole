---
id: 97b2c5-v3-04-la-memoria-a-breve-termine-coincide
lang: it
kind: concetto
topics:
  - ai
  - psicologia
subtopics:
  - agenti
  - apprendimento-memoria
source:
  id: 97b2c5f4478d
  lang: en
  title: LLM Powered Autonomous Agents
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2023-06-23-agent/
anchor: Short-term memory as in-context learning.
anchor_check: exact
quiz:
  q: Perché la memoria a breve termine di un agente basato su un modello linguistico è limitata?
  a: Perché è legata alla finestra di contesto del modello, che ha una lunghezza finita.
image_subjects:
  - it:Memoria a breve termine
  - en:Working memory
  - en:Large language model
image_miss: "voce senza immagine libera: it:Memoria a breve termine, e voce senza immagine libera: en:Short-term memory · voce senza immagine libera: en:Working memory · en:Large language model: immagine già usata da un'idea della stessa fonte"
deep: Ciò che un modello apprende in contesto sparisce appena esce dalla finestra, perché la finestra ha una dimensione finita. Questo rende la memoria a breve termine limitata sia nel tempo sia nella quantità. Per andare oltre serve un archivio esterno di vettori, interrogato quando serve, che svolge il compito della memoria a lungo termine. Il confronto con la memoria di lavoro umana, di circa sette elementi, rende la distinzione più concreta.
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-06T09:31:46.718Z
---

# La memoria a breve termine coincide con il contesto

Nei modelli linguistici, l'apprendimento in contesto funziona come una memoria a breve termine: le informazioni restano disponibili solo finché stanno nella finestra di contesto. Questa finestra è finita, quindi la memoria a breve termine è limitata nel tempo e nella quantità. La memoria a lungo termine, invece, può essere realizzata con un archivio esterno di vettori consultato al bisogno. Il parallelo con la psicologia umana, dove la memoria di lavoro contiene circa sette elementi, aiuta a capire questa distinzione.
