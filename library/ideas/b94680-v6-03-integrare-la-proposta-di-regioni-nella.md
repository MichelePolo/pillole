---
id: b94680-v6-03-integrare-la-proposta-di-regioni-nella
lang: it
kind: concetto
context: Ren et al., Faster R-CNN
topics:
  - ai
  - tecnologia
subtopics:
  - architettura-software
source:
  id: b9468080b799
  lang: en
  title: "Object Detection for Dummies Part 3: R-CNN Family"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-12-31-object-recognition-part-3/
anchor: construct a single, unified model composed of RPN (region proposal network) and fast R-CNN with shared convolutional feature layers
anchor_check: exact
quiz:
  q: In Faster R-CNN, che cosa sono le ancore e a che cosa servono?
  a: Sono combinazioni di posizione, scala e proporzione su cui la RPN prevede regioni candidate in ogni punto della mappa di caratteristiche.
deep: "Un'ancora è una combinazione di posizione, scala e proporzione: con tre scale e tre proporzioni si ottengono nove ancore per ogni posizione. La rete impara quindi a correggere un insieme fisso di forme di partenza, invece di cercare le regioni da zero. L'addestramento procede a fasi alternate, in cui la RPN e il rilevatore affinano a turno i livelli condivisi."
image_subjects:
  - en:Faster R-CNN
  - en:Object detection
  - en:Convolutional neural network
image_miss: "voce inesistente: en:Faster R-CNN · en:Object detection: immagine già usata da un'idea della stessa fonte · voce senza immagine libera: en:Convolutional neural network, e voce senza immagine libera: it:Rete neurale convoluzionale"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T16:58:09.388Z
---

# Integrare la proposta di regioni nella rete

Faster R-CNN inserisce la generazione delle regioni dentro la rete stessa. Una rete di proposta delle regioni, la RPN, scorre sulla mappa di caratteristiche e, in ogni posizione, prevede simultaneamente più regioni di scale e proporzioni diverse, chiamate ancore. Condividendo i livelli convoluzionali con il rilevatore, il sistema elimina il passaggio esterno lento e diventa un modello unico, che può avvicinarsi al tempo reale.
