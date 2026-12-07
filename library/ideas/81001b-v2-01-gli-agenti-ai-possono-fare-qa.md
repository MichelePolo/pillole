---
id: 81001b-v2-01-gli-agenti-ai-possono-fare-qa
lang: it
kind: metodo
topics:
  - ai
  - tecnologia
subtopics:
  - agenti
  - architettura-software
source:
  id: 81001b41cce4
  lang: en
  title: A new era for software testing
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/168
anchor: The idea is to create a markdown file where an AI agent is asked to work as a QA engineer
anchor_check: exact
quiz:
  q: Perché l'autore ritiene utile far eseguire il QA manuale a un agente AI invece che saltarlo?
  a: Perché attività come i controlli manuali, l'esplorazione dell'uso reale e i test di integrazione complessi venivano spesso trascurate per vincoli di tempo o logistica, mentre un agente può eseguirle.
image_subjects:
  - en:Software testing
  - it:Software testing
  - en:Large language model
image_miss: "tolta in revisione: non pertinente o troppo generica"
deep: "Il metodo affianca i test automatici con un controllo che esplora il software come farebbe una persona, e le attività restano scritte in un file leggibile. La conseguenza pratica è che i compiti rimandati per mancanza di tempo, come verificare le regressioni di velocità o l'uso reale del programma, trovano uno spazio regolare. Non sostituisce le suite automatiche: le completa su ciò che non misurano."
deep_from: idea
prompt_version: v2
model: claude-haiku-5-5
created: 2026-11-03T08:21:35.336Z
---

# Gli agenti AI possono fare QA manuale sistematico

Invece di affidarsi solo alle suite di test automatici, si può chiedere a un agente AI di comportarsi come un ingegnere QA. Il metodo consiste in un file markdown che elenca le attività da eseguire sulla nuova release: verificare l'inferenza distribuita, cercare regressioni di velocità, esplorare l'uso reale del software. ==Il vantaggio è coprire attività che prima venivano spesso saltate per mancanza di tempo.== L'autore descrive questo approccio come un complemento, non come un sostituto, dei test tradizionali.
