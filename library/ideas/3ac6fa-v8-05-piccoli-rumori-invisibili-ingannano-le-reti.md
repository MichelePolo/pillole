---
id: 3ac6fa-v8-05-piccoli-rumori-invisibili-ingannano-le-reti
lang: it
kind: concetto
context: Esempi avversari nelle reti neurali profonde
topics:
  - ai
subtopics:
  - sicurezza-allineamento
source:
  id: 3ac6fa09eb0e
  lang: en
  title: How to Explain the Prediction of a Machine Learning Model?
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-08-01-interpretation/
anchor: Sometimes the models could show unintended, unexpected and unpredictable behavior and we have no fast/good strategy to tell why.
anchor_check: exact
quiz:
  q: Che cosa mostrano gli studi sugli esempi avversari riguardo alle reti neurali profonde?
  a: "Che un rumore impercettibile può far sbagliare una rete ben addestrata, e che pattern irriconoscibili possono ricevere etichette sicure: segno di fragilità e opacità."
deep: L'opacità deriva dalla struttura complicata, dal gran numero di parametri apprendibili, dalle operazioni matematiche non lineari e da alcune proprietà sorprendenti individuate da Szegedy e colleghi nel 2014. La stessa complessità permette alle reti di cogliere schemi ricchi e intricati nei dati del mondo reale.
image_subjects:
  - en:Adversarial machine learning
  - en:Deep learning
image_miss: "voce senza immagine libera: en:Adversarial machine learning, e voce senza immagine libera: it:Adversarial machine learning · en:Deep learning: immagine già usata da 3 idee"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-15T02:21:04.363Z
---

# Piccoli rumori invisibili ingannano le reti neurali

Gli studi sugli esempi avversari (input modificati di proposito per ingannare il modello) mostrano che le reti neurali profonde possono essere ingannate in modi imprevedibili. Aggiungendo a un'immagine un rumore impercettibile per una persona, una rete ben addestrata che classificava correttamente l'originale sbaglia la versione modificata. All'inverso, si possono generare pattern irriconoscibili che la rete etichetta con alta sicurezza come scuolabus, chitarra, pavone o pechinese. Lilian Weng segnala che questi casi riguardano la robustezza e la sicurezza delle applicazioni di intelligenza artificiale: ==un modello può comportarsi in modo inatteso e non abbiamo una strategia rapida per capirne il motivo==, perché la complessità che ne fa la forza lo rende opaco.
