---
id: e63a1e-v8-01-il-deep-learning-decolla-grazie-a
lang: it
kind: concetto
context: Lilian Weng, perché il deep learning funziona ora
topics:
  - ai
subtopics:
  - altro
source:
  id: e63a1e66232d
  lang: en
  title: An Overview of Deep Learning for Curious People
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-06-21-overview/
anchor: Without enough data, we cannot learn parameters efficiently. Without powerful computers, learning would be too slow and insufficient.
anchor_check: exact
quiz:
  q: Secondo Lilian Weng, perché le reti neurali profonde funzionano bene solo ora, pur esistendo da oltre mezzo secolo?
  a: Perché oggi ci sono molti più dati e computer molto più potenti, necessari per imparare i tanti parametri di una rete grande.
deep: "Weng riprende un grafico di Andrew Ng sul rapporto tra quantità di dati e prestazioni. Con pochi dati, gli algoritmi tradizionali come regressione, random forest o SVM funzionano bene. Quando i dati crescono molto, la grande rete neurale li supera: ha più parametri e impara schemi non lineari complessi, scegliendo da sola le caratteristiche utili senza lavoro manuale di esperti."
image_subjects:
  - it:Rete neurale artificiale
  - en:Deep learning
  - it:Apprendimento profondo
image_miss: "it:Rete neurale artificiale: immagine già usata da 3 idee · en:Deep learning: immagine già usata da 3 idee · it:Apprendimento profondo: immagine già usata da 3 idee"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-17T02:23:40.897Z
---

# Il deep learning decolla grazie a dati e calcolo

Le reti neurali profonde (modelli con molti strati e molti nodi per strato) esistono da oltre mezzo secolo. Secondo Lilian Weng, a farle funzionare oggi sono due fattori semplici: ==molti più dati e computer molto più potenti==. Più strati e più nodi significano molti più parametri da regolare, cioè i valori numerici che la rete impara. Senza abbastanza dati questi parametri non si imparano in modo efficiente, e senza macchine potenti l'apprendimento sarebbe troppo lento e insufficiente.
