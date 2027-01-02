---
id: 8afd95-v8-03-senza-orecchie-il-modello-ha-guardato
lang: it
kind: storia
context: Claude Opus 5.6 e il video AI slop
topics:
  - ai
subtopics:
  - modelli-linguistici
  - agenti
source:
  id: 8afd950883a7
  lang: en
  title: Claude 5.6 Sonnet and Opus, provided Anthropic will let them work for you
  author: Simon Willison
  site: Simon Willison’s Weblog
  url: https://simonwillison.net/2026/Dec/21/claude-5-6/
anchor: rendering out the sound as an image so it could use vision input to estimate if the levels were correct
anchor_check: exact
quiz:
  q: Come ha aggirato Claude Opus 5.6 l'impossibilità di ascoltare il suono che generava con il codice?
  a: Ha trasformato il suono in un'immagine, così da usare la visione per stimare se i livelli fossero corretti.
deep: Il confronto era con GPT-6.3 Astra, che ha un ingresso audio e può valutare direttamente il proprio lavoro sonoro, e che poteva usare il modello di immagini di ChatGPT per creare le risorse grafiche. Claude ha dovuto generare tutto con il codice. Ha lavorato per 50 minuti prima di consegnare il video.
image_subjects:
  - en:Simon Willison
  - it:Anthropic
image_miss: "en:Simon Willison: immagine già usata da un'idea della stessa fonte · it:Anthropic: immagine già usata da un'idea della stessa fonte"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-22T02:20:24.532Z
---

# Senza orecchie, il modello ha guardato il suono

Simon Willison ha chiesto a Claude Opus 5.6, al livello di impegno massimo, di fare il video più AI slop possibile, cioè nello stile dei contenuti generati in serie dall'IA. Claude può scrivere codice che genera suono, ma non ha modo di riascoltarlo. Willison lo ha sorpreso a convertire l'audio in un'immagine, per usare la vista al posto dell'udito e stimare se i livelli sonori fossero corretti. ==Una modalità mancante può essere sostituita da un'altra, trasformando il problema in uno che il modello sa trattare.== Secondo Willison, questa generazione di modelli sa risolvere i problemi in modo creativo.
