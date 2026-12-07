---
id: 87ed01-v3-05-il-calcolo-al-test-puo-sostituire
lang: it
kind: dato
topics:
  - ai
  - economia
subtopics:
  - modelli-linguistici
  - macroeconomia
source:
  id: 87ed01723e4f
  lang: en
  title: Why We Think
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2025-05-01-thinking/
anchor: optimizing LLM test-time compute could be more effective than scaling up model parameters
anchor_check: exact
quiz:
  q: Quando il calcolo al momento della risposta è preferibile al pre-addestramento?
  a: Quando il numero di token di inferenza è sostanzialmente inferiore a quello dei token di pre-addestramento.
image_subjects:
  - en:Neural scaling law
  - en:Large language model
image_miss: "licenza non ammessa (OGL 3): Performance_of_AI_models_on_various_benchmarks_from_1998_to_2024.png · en:Large language model: immagine già usata da un'idea della stessa fonte"
deep: "Investire il calcolo al momento della risposta può rendere più che aumentare i parametri, e un modello piccolo ben guidato può competere sul costo. Questo non colma però i grandi divari di capacità: per quelli resta necessario un modello base ben addestrato. Il vantaggio è chiaro solo quando i token di inferenza restano molto meno di quelli di pre-addestramento."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-05T07:14:27.418Z
---

# Il calcolo al test può sostituire parte della scala

Secondo l'autore, studi recenti mostrano che ottimizzare il calcolo al momento della risposta può essere più efficace che aumentare i parametri del modello, e che modelli piccoli con buone tecniche di inferenza possono offrire compromessi migliori in costo e prestazioni. Il calcolo al test però non riempie i grandi divari di capacità: resta essenziale un modello base ben addestrato, perché il beneficio è chiaro solo quando i token di inferenza sono molto meno di quelli di pre-addestramento.
