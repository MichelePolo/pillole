---
id: 1d6525-v3-03-il-ragionamento-passo-dopo-passo-migliora
lang: it
kind: metodo
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 1d65254430ae
  lang: en
  title: Prompt Engineering
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2023-03-15-prompt-engineering/
anchor: generates a sequence of short sentences to describe reasoning logics step by step
anchor_check: exact
quiz:
  q: Su quali compiti la catena di pensiero offre il beneficio maggiore?
  a: Sui compiti di ragionamento complesso, soprattutto con modelli di grandi dimensioni.
image_subjects:
  - en:Chain-of-thought prompting
  - en:Large language model
image_miss: "voce senza immagine libera: en:Prompt engineering, e voce senza immagine libera: it:Prompt engineering · en:Large language model: immagine già usata da un'idea della stessa fonte"
deep: "Chiedere al modello di scrivere i passaggi prima della conclusione rende ispezionabile un processo che altrimenti resterebbe nascosto. Stando alla fonte, il vantaggio si concentra nei problemi complessi e nei modelli grandi, mentre sui compiti semplici il miglioramento è contenuto. Una catena di passaggi leggibile non equivale a un ragionamento corretto: la forma ordinata della spiegazione può accompagnare anche un errore."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-06T09:31:46.821Z
---

# Il ragionamento passo dopo passo migliora i compiti complessi

Il prompting a catena di pensiero chiede al modello di produrre una sequenza di passaggi di ragionamento prima della risposta finale. Secondo la fonte, il beneficio è marcato nei problemi di ragionamento complesso e con modelli grandi, mentre sui compiti semplici il guadagno è modesto. ==Esplicitare i passaggi intermedi rende visibile la logica che porta alla conclusione==, anche se questo non garantisce che il ragionamento sia sempre corretto.
