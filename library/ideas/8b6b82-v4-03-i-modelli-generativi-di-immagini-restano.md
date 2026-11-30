---
id: 8b6b82-v4-03-i-modelli-generativi-di-immagini-restano
lang: it
kind: concetto
topics:
  - ai
  - tecnologia
subtopics:
  - modelli-linguistici
source:
  id: 8b6b82f76dc9
  lang: en
  title: Code-driven AI illustrations are more useful than images from dedicated image models
  author: Simon Willison
  site: Simon Willison’s Weblog
  url: https://simonwillison.net/2026/Nov/28/code-driven-ai-illustrations/
anchor: They output text shapes directly from the model, which means you don’t get the same guaranteed consistency
anchor_check: exact
quiz:
  q: Perché il testo generato da un modello di immagini non è coerente come quello di un sistema tipografico?
  a: Perché le forme delle lettere vengono prodotte direttamente dal modello, senza un font che garantisca la stessa resa.
prompt_version: v4
model: claude-haiku-5-5
created: 2026-11-29T10:33:24.161Z
---

# I modelli generativi di immagini restano limitati nei dettagli

I modelli che producono direttamente bitmap, come quelli che si sono diffusi negli ultimi anni, hanno migliorato la modifica di immagini esistenti. Tuttavia presentano ancora difetti visibili se si osservano i dettagli da vicino. Inoltre generano le forme del testo direttamente dal modello, quindi manca la coerenza garantita da un sistema tipografico basato su font. Sono anche piatti: non si può controllare un singolo elemento o livello come si farebbe in un programma di grafica.
