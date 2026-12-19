---
id: 7a1639-v8-01-una-proteina-si-ripiega-in-frazioni
lang: it
kind: concetto
context: Il paradosso di Levinthal e il ripiegamento
topics:
  - biologia
subtopics:
  - genetica
source:
  id: 7a1639c52606
  lang: en
  title: AI is a good scientific tool – no more, but also no less
  author: Gregor Greslehner
  site: Aeon
  url: https://aeon.co/essays/ai-is-a-good-scientific-tool-no-more-but-also-no-less
anchor: even a small protein of just 100 amino acids and only three conformational states for each would yield an astronomical 3100 (or 5 x 1047) possible conformations.
anchor_check: exact
quiz:
  q: Perché non si può predire la struttura di una proteina esaminando una per una tutte le sue conformazioni possibili, secondo il paradosso di Levinthal?
  a: "Perché le conformazioni possibili sono un numero astronomico: anche a un milione al secondo servirebbe più dell'età dell'Universo, mentre la proteina si ripiega in frazioni di secondo."
deep: Per questo le conformazioni vanno ridotte in anticipo, per esempio escludendo gli stati biofisicamente impossibili o seguendo schemi già noti in strutture conosciute. Per decenni si sono usati programmi di calcolo distribuito come Folding@home e Rosetta@home, che sfruttavano computer inattivi di tutto il mondo, e perfino un videogioco, Foldit, in cui i giocatori ripiegavano le proteine a intuito, talvolta con buoni risultati.
image_subjects:
  - en:Levinthal's paradox
  - en:Protein folding
  - it:Anfinsen
image:
  key: 4dd8db4f7538e6eb3c8424e0.webp
  w: 800
  h: 600
  credit: Holger87
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Protein_structure.png
  article: en:Protein folding
  subject: Struttura di una proteina
  bg: "#000000"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T00:35:20.871Z
---

# Una proteina si ripiega in frazioni di secondo

Secondo il cosiddetto dogma di Anfinsen (dal biochimico Christian Anfinsen), la sequenza di amminoacidi (i mattoncini che compongono le proteine) di una proteina contiene tutta l'informazione per ripiegarsi nella forma funzionante. Per predire la struttura dovrebbe quindi bastare la sequenza. Il problema è combinatorio: una proteina di soli 100 amminoacidi, con tre stati possibili per ciascuno, ha circa 5 × 10⁴⁷ (3¹⁰⁰) conformazioni possibili, cioè disposizioni nello spazio. Un computer che ne esaminasse un milione al secondo impiegherebbe più dell'età dell'Universo, mentre in una cellula il ripiegamento richiede frazioni di secondo. Questa discrepanza è nota come ==paradosso di Levinthal==, dal biologo molecolare Cyrus Levinthal.
