---
id: bb44ad-v3-04-confrontare-con-uno-stesso-test-prima
lang: it
kind: metodo
topics:
  - psicologia
  - ai
subtopics:
  - bias-cognitivi
  - modelli-linguistici
source:
  id: bb44adf34f21
  lang: en
  title: Agentic test processes, LLM benchmarks, and other notes on agentic coding from Galapagos Island
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/ai-coding/
anchor: we should probably run again
anchor_check: exact
quiz:
  q: Perché servono molte esecuzioni ripetute prima di confrontare due configurazioni di un agente?
  a: Perché il rumore tra le esecuzioni è così alto che poche prove possono dare conclusioni false.
image_subjects: []
image_miss: nessun soggetto adatto
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-06T09:31:46.807Z
---

# Confrontare con uno stesso test prima di concludere

Quando si valuta una modifica, come il cosiddetto caveman mode che riduce i token, l'autore insiste sul fatto che un singolo confronto è inaffidabile. Con poche esecuzioni si può trovare quasi qualsiasi conclusione, a causa del rumore. Solo ripetendo molte volte la stessa prova e facendo un'analisi statistica si capisce se l'effetto è reale. Il dato finale, secondo l'autore, è che la differenza media era piccola e non giustificava l'adozione.
