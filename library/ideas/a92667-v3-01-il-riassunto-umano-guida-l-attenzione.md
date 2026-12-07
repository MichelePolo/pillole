---
id: a92667-v3-01-il-riassunto-umano-guida-l-attenzione
lang: it
kind: concetto
topics:
  - ai
subtopics:
  - agenti
source:
  id: a92667754bb1
  lang: en
  title: Hide your slop PR descriptions behind <details><summary>
  author: Simon Willison
  site: Simon Willison’s Weblog
  url: https://simonwillison.net/2026/Nov/9/details-summary/
anchor: I want human editorial judgement.
anchor_check: exact
quiz:
  q: Perché l'autore vuole che l'apertura di una descrizione di pull request sia scelta da una persona?
  a: Perché un giudizio umano indica in breve a cosa serve la modifica e se merita l'attenzione del lettore.
image_subjects:
  - en:Pull request
  - en:Software agent
deep: Chi legge un resoconto lungo deve prima decidere quali parti meritano attenzione, e questo lavoro ricade su di lui. Affidare a una persona poche frasi iniziali sposta questa selezione dal lettore a chi ha già il materiale sotto gli occhi. Il dettaglio resta accessibile per chi vuole approfondire, quindi nulla viene perso.
deep_from: idea
image:
  key: dfaf5d9bdc32bab529fd581a.webp
  w: 800
  h: 422
  credit: "Original: Chris Down Vector: Holek"
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Git_session.svg
  article: en:Distributed version control
  subject: Sessione di Git
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-09T09:56:12.419Z
---

# Il riassunto umano guida l'attenzione del lettore

Gli agenti di programmazione scrivono descrizioni di pull request accurate e complete, ma proprio per questo costano fatica a chi le legge: il lettore deve assorbire tutto per capire cosa conta. L'autore suggerisce di affidare l'apertura a poche frasi scelte da una persona, che indichino a cosa serve la modifica e se merita tempo. Il resto del materiale resta disponibile, ma il giudizio editoriale umano orienta la prima lettura. Non serve scrivere tutto a mano: basta selezionare, nel testo dell'agente, ciò che davvero conta. Secondo l'autore, questa promessa al lettore rende il testo meno sciatto senza togliere informazioni.
