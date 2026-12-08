---
id: 57cf4a-v3-02-congelare-il-modello-linguistico-conserva-la
lang: it
kind: concetto
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 57cf4a2ec0df
  lang: en
  title: Generalized Visual Language Models
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2022-06-09-vlm/
anchor: The powerful language capability is retained by freezing LM parameters.
anchor_check: exact
quiz:
  q: Quale vantaggio offre tenere congelati i parametri del modello linguistico?
  a: Il modello conserva la sua capacità linguistica e la conoscenza acquisita, mentre si addestra solo il modulo visivo.
image_subjects:
  - en:Multimodal learning
  - en:Large language model
  - en:Visual question answering
image_miss: "voce senza immagine libera: en:Multimodal learning · en:Large language model: immagine già usata da un'idea della stessa fonte · voce senza immagine libera: en:Question answering, e voce senza immagine libera: it:Question answering"
deep: Aggiungere la visione non richiede di riaddestrare tutto il modello. Un modulo traduce le immagini in un formato leggibile dal linguaggio, mentre i parametri del modello linguistico restano fermi. Così la competenza linguistica e la conoscenza enciclopedica acquisita non vengono sovrascritte, e il sistema può rispondere a domande che richiedono conoscenze generali anche su immagini.
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-08T09:06:54.725Z
---

# Congelare il modello linguistico conserva la sua competenza

Invece di modificare i parametri del modello linguistico, si può addestrare solo il modulo che traduce le immagini in un formato comprensibile per esso. Il modello linguistico resta congelato e mantiene così la sua capacità linguistica e la conoscenza enciclopedica acquisita. Il sistema impara a collegare la visione al linguaggio senza dimenticare ciò che già sapeva, e può rispondere anche a domande che richiedono conoscenze generali.
