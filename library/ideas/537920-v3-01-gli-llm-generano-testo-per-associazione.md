---
id: 537920-v3-01-gli-llm-generano-testo-per-associazione
lang: it
kind: concetto
topics:
  - ai
  - filosofia
subtopics:
  - modelli-linguistici
  - epistemologia
source:
  id: "537920e66810"
  lang: en
  title: What Kind of Reasoning (if any) is an LLM actually doing? On the Stochastic Nature and Abductive Appearance of Large Language Models
  site: arxiv.org
  url: https://arxiv.org/pdf/2512.10080
anchor: they generate text based on learned associations rather than performing abductive inferences
anchor_check: near
quiz:
  q: Perché una risposta fluida di un LLM non garantisce che sia vera?
  a: Perché il modello produce la continuazione statisticamente più probabile dai dati di addestramento e non verifica le sue affermazioni contro la realtà.
image_subjects:
  - en:Large language model
image_miss: "en:Large language model: immagine già usata da 72 idee"
deep: "Un modello linguistico di tipo token-completion produce la continuazione più probabile secondo le correlazioni apprese dai testi di addestramento. Per gli autori questo non implica un controllo dei fatti né un concetto interno di verità. Da qui la regola pratica: trattare le risposte con spirito critico prima di accettarle come vere, perché la sua forza è statistica e non epistemica."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-04T23:47:48.015Z
---

# Gli LLM generano testo per associazione statistica, non per verità

Un modello linguistico di tipo token-completion produce la continuazione più probabile di una sequenza di parole, sulla base di correlazioni apprese dai testi di addestramento. Secondo gli autori, questo significa che il modello non verifica le proprie affermazioni contro la realtà e non possiede un concetto interno di verità. ==La sua forza è statistica, non epistemica==, e per questo le risposte vanno valutate con spirito critico prima di essere accettate come vere.
