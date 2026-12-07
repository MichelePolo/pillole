---
id: 97b2c5-v3-01-il-pianificatore-llm-scompone-compiti-complessi
lang: it
kind: metodo
topics:
  - ai
  - filosofia
subtopics:
  - agenti
  - epistemologia
source:
  id: 97b2c5f4478d
  lang: en
  title: LLM Powered Autonomous Agents
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2023-06-23-agent/
anchor: CoT transforms big tasks into multiple manageable tasks
anchor_check: exact
quiz:
  q: Perché la scomposizione in sottobiettivi aiuta un agente a gestire compiti complessi?
  a: Perché trasforma un compito grande in più compiti piccoli e gestibili, uno alla volta.
image_subjects:
  - en:Chain-of-thought prompting
  - en:Large language model
  - it:Intelligenza artificiale
image_miss: "voce senza immagine libera: en:Prompt engineering, e voce senza immagine libera: it:Prompt engineering · en:Large language model: immagine già usata da un'idea della stessa fonte · it:Intelligenza artificiale: immagine già usata da 13 idee"
deep: "Scomporre un compito in parti più piccole è ciò che rende possibile affrontare problemi che il modello non risolverebbe in un solo colpo. La catena di pensiero, chiedendo di ragionare passo dopo passo, fornisce il primo gesto di questa scomposizione. L'estensione ad albero trasforma il ragionamento in una ricerca: a ogni fase si confrontano più strade possibili e si valutano prima di scegliere quella da seguire. La pianificazione assomiglia così a un'esplorazione di alternative, non a un percorso lineare."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-06T09:31:46.716Z
---

# Il pianificatore LLM scompone compiti complessi in sottobiettivi

Un agente basato su un modello linguistico affronta un compito grande spezzandolo in sottobiettivi più piccoli e gestibili. La tecnica della catena di pensiero, che chiede al modello di ragionare passo dopo passo, è la base di questa scomposizione. Una tecnica più ampia esplora più possibili passaggi di ragionamento a ogni fase, costruendo una struttura ad albero. La pianificazione così diventa un problema di ricerca, dove le alternative vengono valutate prima di proseguire.
