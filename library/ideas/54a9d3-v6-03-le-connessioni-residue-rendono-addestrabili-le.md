---
id: 54a9d3-v6-03-le-connessioni-residue-rendono-addestrabili-le
lang: it
kind: concetto
context: Le connessioni residue di ResNet
topics:
  - ai
subtopics:
  - altro
source:
  id: 54a9d3380f68
  lang: en
  title: "Object Detection for Dummies Part 2: CNN, DPM and Overfeat"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-12-15-object-recognition-part-2/
anchor: Residual blocks are essential for keeping a deep network trainable and eventually work.
anchor_check: exact
quiz:
  q: Che cosa permette il blocco residuo di ResNet e quale problema risolve nelle reti molto profonde?
  a: Trasmette l'input di uno strato a due strati più avanti, evitando che l'addestramento peggiori con la profondità a causa di gradienti che svaniscono o esplodono.
deep: L'idea di base è che, se uno strato non ha nulla di utile da aggiungere, la rete può limitarsi a trasmettere l'input senza degradarlo. Ciò rende più facile ottimizzare reti molto profonde, perché il gradiente può risalire lungo la scorciatoia. Lilian Weng collega questo disegno anche a una struttura del sistema visivo umano, ma è un'analogia, non una prova.
image_subjects:
  - en:Residual neural network
  - en:Deep learning
image_miss: "en:Residual neural network: immagine già usata da 3 idee · en:Deep learning: immagine già usata da 3 idee"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T08:22:36.414Z
---

# Le connessioni residue rendono addestrabili le reti profonde

Senza blocchi residui, l'errore di addestramento di una rete semplice non diminuisce in modo regolare all'aumentare degli strati, a causa dei gradienti che svaniscono o esplodono. Il blocco residuo fa passare l'input di uno strato direttamente a due strati più avanti, così la rete può imparare soprattutto la differenza rispetto all'input. ==Questo accorgimento permette di addestrare reti di 152 strati.==
