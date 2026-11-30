---
id: 8b6b82-v4-01-immagini-generate-con-codice-sono-modificabili
lang: it
kind: concetto
topics:
  - ai
  - tecnologia
subtopics:
  - modelli-linguistici
  - architettura-software
source:
  id: 8b6b82f76dc9
  lang: en
  title: Code-driven AI illustrations are more useful than images from dedicated image models
  author: Simon Willison
  site: Simon Willison’s Weblog
  url: https://simonwillison.net/2026/Nov/28/code-driven-ai-illustrations/
anchor: Most importantly, because these images are defined using code you (or the model) can make further edits to them
anchor_check: exact
quiz:
  q: Perché un'immagine definita da codice è più facile da correggere di una bitmap generata da un modello?
  a: Perché ogni elemento è descritto in codice e può essere modificato direttamente, invece di dover rigenerare l'immagine per intero.
prompt_version: v4
model: claude-haiku-5-5
created: 2026-11-29T10:33:24.160Z
---

# Immagini generate con codice sono modificabili

Un'immagine definita da codice, come un SVG, può essere modificata in seguito senza le anomalie che nascono quando si itera con un modello che produce bitmap. Si può cambiare il testo direttamente nel file o aprirlo in un editor grafico e intervenire sui singoli elementi. ==Il vantaggio centrale è che il risultato resta sempre un oggetto strutturato e controllabile.== Chi lavora al design può quindi correggere dettagli senza ripartire da capo.
