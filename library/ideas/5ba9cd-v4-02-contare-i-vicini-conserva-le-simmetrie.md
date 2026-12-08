---
id: 5ba9cd-v4-02-contare-i-vicini-conserva-le-simmetrie
lang: it
kind: concetto
topics:
  - matematica
subtopics:
  - geometria-topologia
source:
  id: 5ba9cd9d2222
  lang: en
  title: "On the cover: crochet, community and cellular automata"
  author: Laura Taalman
  site: Chalkdust
  url: https://chalkdustmagazine.com/features/on-the-cover-crochet-community-and-cellular-automata/
anchor: then that rule will preserve any symmetries in our starting generation
anchor_check: exact
quiz:
  q: Perché una regola che conta solo i vicini conserva le simmetrie?
  a: Perché non dipende dalla disposizione dei vicini, quindi le simmetrie di partenza si ripresentano in ogni generazione.
image_subjects:
  - en:Cellular automaton
  - en:Symmetry
  - en:Conway's Game of Life
deep: Una regola che guarda soltanto quanti vicini ha una cella, senza badare a dove si trovano, non introduce direzioni privilegiate. Ne deriva che una configurazione simmetrica resta simmetrica anche dopo molte generazioni. Il disegno che nasce da un segno più mantiene quindi rotazione e specchio, e questo spiega l'ordine visibile nei quadrati di Granny Life in ogni fase della loro evoluzione.
deep_from: idea
image:
  key: 8f072f660b58162087900bd9.webp
  w: 800
  h: 496
  credit: Scott Foresman - publishing company specializing in educational material
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Asymmetric_(PSF).svg
  article: en:Symmetry
  bg: "#ffffff"
  subject: Disegno di asimmetria
  subject_by: model
prompt_version: v4
model: claude-haiku-5-5
created: 2026-11-30T11:45:29.990Z
---

# Contare i vicini conserva le simmetrie

Se la regola di un automa dipende solo dal numero di vicini di ogni cellula, e non da come sono disposti, allora conserva le simmetrie della configurazione di partenza. Partendo da un segno più, che è simmetrico, ogni generazione successiva mantiene la simmetria di rotazione e quella di specchio. Per i quadrati di Granny Life questo significa che il disegno resta ordinato in tutte le sue fasi. ==La simmetria iniziale non si perde== mentre il disegno evolve, proprio perché la regola ignora la disposizione precisa dei vicini.
