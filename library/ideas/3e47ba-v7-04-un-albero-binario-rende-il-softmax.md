---
id: 3e47ba-v7-04-un-albero-binario-rende-il-softmax
lang: it
kind: concetto
context: L'hierarchical softmax di Morin e Bengio (2005)
topics:
  - ai
  - matematica
subtopics:
  - modelli-linguistici
  - probabilita-statistica
source:
  id: 3e47ba682561
  lang: en
  title: Learning Word Embedding
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-10-15-word-embedding/
anchor: The tree structure helps greatly reduce the complexity of the denominator estimation from O(V) (vocabulary size) to O(log V) (the depth of the tree) at the training time.
anchor_check: exact
quiz:
  q: Nell'hierarchical softmax, perché l'addestramento è più veloce rispetto al softmax completo?
  a: Perché la probabilità di una parola si calcola lungo un percorso in un albero binario, con costo proporzionale alla profondità, O(log V), invece che sull'intero vocabolario.
deep: "Il vantaggio vale solo in addestramento: in fase di previsione non si sa in anticipo a quale foglia arrivare, quindi bisogna ancora calcolare la probabilità di ogni parola e scegliere la migliore. La struttura dell'albero conta molto: si possono raggruppare le parole per frequenza, come nell'albero di Huffman, o mettere parole simili in rami vicini, per esempio con cluster predefiniti come WordNet."
image_subjects:
  - en:Softmax function
  - en:Binary tree
image:
  key: 5cfbb26e3b99d29fa340f4fe.webp
  w: 800
  h: 851
  credit: Radke7CB
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Binary_tree_v2.svg
  article: en:Binary tree
  subject: Schema di un albero binario
  bg: "#ffffff"
  subject_by: model
prompt_version: v7
model: claude-sonnet-5-5
created: 2026-12-12T02:20:11.499Z
---

# Un albero binario rende il softmax più veloce

Nel softmax completo il denominatore somma su tutte le V parole del vocabolario per ogni campione, cosa impraticabile se V è enorme. Morin e Bengio (2005) propongono l'hierarchical softmax: lo strato di uscita è organizzato come un albero binario, dove ogni foglia è una parola e ogni nodo interno rappresenta le probabilità relative dei figli. La probabilità di una parola è il prodotto delle svolte a destra o a sinistra lungo il suo percorso dalla radice. ==In addestramento il costo scende da O(V) a O(log V)==, la profondità dell'albero.
