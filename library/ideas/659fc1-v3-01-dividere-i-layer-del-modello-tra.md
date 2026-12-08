---
id: 659fc1-v3-01-dividere-i-layer-del-modello-tra
lang: it
kind: metodo
topics:
  - ai
  - tecnologia
subtopics:
  - modelli-linguistici
  - infrastrutture
source:
  id: 659fc1318f48
  lang: en
  title: Distributing LLM inference in DwarfStar
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/167
anchor: One is to duplicate memory by loading 50% of the transformer layers in computer A
anchor_check: exact
quiz:
  q: Perché dividere i layer di un modello tra due computer non accelera la generazione di un singolo token?
  a: Perché ogni token attraversa i layer in sequenza, quindi la seconda macchina deve aspettare che la prima finisca la sua parte.
image_subjects:
  - en:Pipeline parallelism
  - en:Distributed computing
  - en:Large language model
image_miss: "voce senza immagine libera: en:Pipeline (computing) · voce senza immagine libera: en:Distributed computing, e voce senza immagine libera: it:Calcolo distribuito · en:Large language model: immagine già usata da 71 idee"
deep: "Distribuire i layer su due macchine serve a far girare un modello troppo grande per una sola: ogni macchina tiene in memoria la sua metà, e tra le due passano solo le attivazioni. Il micro-batching accelera il prefill, ma il decoding no, perché ogni token attende che entrambe completino la propria parte. Il vantaggio è quindi di memoria, non di velocità nella generazione."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-05T00:05:05.562Z
---

# Dividere i layer del modello tra due macchine

Un modo per far girare un modello linguistico troppo grande per una sola macchina è distribuirne i layer: la prima metà gira sul computer A, la seconda sul computer B, e l'inferenza procede in sequenza. Ogni macchina deve tenere in memoria solo la sua parte, e tra le due passano soltanto le attivazioni, cioè dati piccoli e facili da trasmettere. Con il micro-batching si può anche accelerare il prefill, cioè l'elaborazione del prompt. ==Il decoding invece non migliora==: per generare un singolo token bisogna attendere che ogni macchina completi la propria parte, una dopo l'altra. Il vantaggio è quindi soprattutto di memoria e di carico termico distribuito, non di velocità nella generazione.
