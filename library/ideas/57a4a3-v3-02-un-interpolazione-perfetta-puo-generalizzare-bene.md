---
id: 57a4a3-v3-02-un-interpolazione-perfetta-puo-generalizzare-bene
lang: it
kind: dato
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 57a4a31db8fe
  lang: en
  title: Are Deep Neural Networks Dramatically Overfitted?
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2019-03-14-overfit/
anchor: Once the number of network parameters is high enough, the risk curve enters another regime.
anchor_check: exact
quiz:
  q: Che cosa suggerisce la curva del rischio a doppia U per le reti neurali molto grandi?
  a: Che oltre una soglia di parametri l'errore di test può tornare a diminuire, anche se il modello ha già errore di training zero.
image_subjects:
  - en:Double descent
  - en:Overfitting
  - en:Deep learning
deep: La seconda discesa contraddice l'intuizione che più complessità significhi più errore sui dati nuovi. Un modello con errore zero sull'addestramento può quindi generalizzare, e la questione diventa quale funzione la rete sceglie tra quelle che passano per i dati. Guardare la norma invece del numero di parametri sposta l'attenzione dalla dimensione alla struttura della soluzione.
deep_from: idea
image:
  key: ba77b1eacb509f7d10da966f.webp
  w: 800
  h: 371
  credit: Jason W. Rocks and Pankaj Mehta
  license: CC BY 4.0
  page: https://commons.wikimedia.org/wiki/File:Double_descent_in_a_two-layer_neural_network_(Figure_3a_from_Rocks_et_al._2022).png
  article: en:Double descent
  subject: Grafico del fenomeno del double descent
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-28T10:34:15.257Z
---

# Un'interpolazione perfetta può generalizzare bene

La curva del rischio classica a forma di U dice che oltre una certa complessità il modello peggiora sui dati nuovi. Nelle reti profonde, però, si osserva una seconda discesa: superata una soglia di parametri, l'errore sui dati di test torna a calare anche quando l'errore di addestramento è zero. Secondo l'autrice, una ragione è che un modello più grande può trovare funzioni interpolanti con norma minore, quindi in un certo senso più semplici, e che il numero di parametri non misura bene il bias induttivo.
