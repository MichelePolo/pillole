---
id: c7babf-v3-01-i-modelli-di-ragionamento-sono-ancora
lang: it
kind: concetto
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: c7babf95d158
  lang: en
  title: Reasoning models are just LLMs
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/146
anchor: DeepSeek R1 is a pure decoder only autoregressive model
anchor_check: near
quiz:
  q: Perché l'autore sostiene che i modelli di ragionamento come DeepSeek R1 sono ancora LLM?
  a: Perché la loro struttura è quella di un modello autoregressivo che predice il token successivo, senza componenti simboliche esplicite.
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-18T10:18:36.909Z
---

# I modelli di ragionamento sono ancora LLM

Secondo l'autore, modelli come DeepSeek R1 sono di fatto modelli linguistici autoregressivi che predicono il token successivo, senza una rappresentazione simbolica esplicita del ragionamento. Il ragionamento emerge da una struttura già nota, non da un'architettura diversa. Per questo chi presenta questi modelli come un superamento degli LLM sta cambiando la terminologia. ==La struttura di base resta quella di un LLM.== Distinguere l'architettura dal comportamento aiuta a valutare le affermazioni su questi sistemi senza confondere il marketing con i fatti tecnici.
