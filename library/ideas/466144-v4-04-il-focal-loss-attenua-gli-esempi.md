---
id: 466144-v4-04-il-focal-loss-attenua-gli-esempi
lang: it
kind: concetto
topics:
  - ai
  - matematica
subtopics:
  - modelli-linguistici
  - probabilita-statistica
source:
  id: 466144a71db1
  lang: en
  title: "Object Detection Part 4: Fast Detection Models"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-12-27-object-recognition-part-4/
anchor: Focal loss is designed to assign more weights on hard, easily misclassified examples
anchor_check: exact
quiz:
  q: Che cosa fa il focal loss con gli esempi facili?
  a: Riduce il loro peso nella perdita, così il modello si concentra sugli esempi difficili.
image_subjects:
  - en:Object detection
  - en:Cross entropy
image_miss: "en:Object detection: immagine già usata da un'idea della stessa fonte · voce senza immagine libera: en:Cross-entropy, e voce senza immagine libera: it:Entropia incrociata"
deep: Il problema non è solo quanti esempi negativi ci sono, ma quanto poco informativi siano la maggior parte di essi. Quando la cross entropy somma il contributo di ogni sfondo facile, il gradiente finisce per essere guidato da una massa di errori piccoli e ripetuti. Riducendo il peso di chi è già classificato correttamente, la perdita lascia spazio ai casi ambigui, come gli oggetti parziali.
deep_from: idea
prompt_version: v4
model: claude-haiku-5-5
created: 2026-11-30T11:45:29.971Z
---

# Il focal loss attenua gli esempi facili

In un rilevatore, gli sfondi vuoti sono enormemente più numerosi degli oggetti veri, e la cross entropy standard lascia che i moltissimi esempi facili dominino l'addestramento. Il focal loss, introdotto da Lin e colleghi per RetinaNet, moltiplica la perdita per un fattore (1-p_t) elevato a gamma, così che gli esempi facili pesino poco. ==Il modello si concentra quindi sugli esempi difficili, come lo sfondo con texture rumorosa o gli oggetti parziali==.
