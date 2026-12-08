---
id: e02def-v3-03-il-chain-of-thought-non-cambia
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
anchor: It is still the same architecture with the same next token target
anchor_check: exact
quiz:
  q: Che cosa resta invariato nei modelli quando si usa il chain of thought?
  a: "L'architettura e l'obiettivo di predire il token successivo: il ragionamento a catena è generato nello stesso modo, token dopo token."
image_subjects:
  - en:Transformer (deep learning architecture)
  - en:Chain-of-thought prompting
  - en:Large language model
image_miss: "en:Transformer (deep learning architecture): immagine già usata da 8 idee · voce senza immagine libera: en:Prompt engineering, e voce senza immagine libera: it:Prompt engineering · en:Large language model: immagine già usata da 25 idee"
deep: "Distinguere ciò che cambia nel modo di usare il modello da ciò che cambia nel modello serve a capire i limiti attuali. Se la generazione resta token dopo token, le proprietà di base restano: il modello non diventa un'altra cosa, ma sfrutta meglio ciò che già scrive nel proprio contesto. Chi attribuisce al ragionamento a catena una natura nuova rischia di sopravvalutare un cambiamento di impiego."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-07T08:54:21.417Z
---

# Il chain of thought non cambia l'architettura

Alcuni sostengono che il chain of thought abbia trasformato la natura degli LLM, spiegando perché in passato li giudicavano molto limitati. Secondo l'autore è un errore: l'architettura è ancora la stessa, con lo stesso obiettivo di predire il token successivo. ==Anche il ragionamento a catena viene generato esattamente così, token dopo token.== Cambia il modo in cui il modello usa il contesto, non ciò che il modello è.
