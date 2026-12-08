---
id: 97b2c5-v3-03-l-autocritica-migliora-l-agente-tramite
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
anchor: self-criticism and self-reflection over past actions, learn from mistakes
anchor_check: exact
quiz:
  q: Come fa un agente a migliorare grazie alla propria autocritica?
  a: Riesamina le azioni passate, individua gli errori e li evita nelle decisioni successive, memorizzando le riflessioni come contesto.
image_subjects:
  - en:Reflexion (artificial intelligence)
  - en:Large language model
  - it:Intelligenza artificiale
image_miss: "voce inesistente: en:Reflexion (artificial intelligence) · en:Large language model: immagine già usata da un'idea della stessa fonte · it:Intelligenza artificiale: immagine già usata da 13 idee"
deep: Un agente che ripete la stessa mossa senza che l'ambiente cambi ha già un segnale di inefficienza, e Reflexion lo usa per attivare una riflessione. Le riflessioni generate restano nella memoria di lavoro e orientano le richieste successive, così il tentativo seguente parte da ciò che è andato storto. Secondo l'autore il rendimento dipende da questa capacità di imparare dal fallimento, come accade agli esseri umani per tentativi ed errori.
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-06T09:31:46.717Z
---

# L'autocritica migliora l'agente tramite gli errori passati

Un agente può rivedere le proprie azioni passate, individuare gli errori e correggerli nelle mosse future. Nel framework Reflexion, un'euristica decide quando una traiettoria è inefficiente o contiene allucinazioni, cioè ripetizioni identiche di azioni che non cambiano l'osservazione. Le riflessioni generate vengono conservate nella memoria di lavoro e usate come contesto per le richieste successive. L'autore sottolinea che il successo dipende dalla capacità di imparare dal fallimento, come fanno gli esseri umani per tentativi ed errori.
