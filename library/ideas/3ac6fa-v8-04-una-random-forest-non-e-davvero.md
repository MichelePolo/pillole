---
id: 3ac6fa-v8-04-una-random-forest-non-e-davvero
lang: it
kind: concetto
context: Lilian Weng, le random forest
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 3ac6fa09eb0e
  lang: en
  title: How to Explain the Prediction of a Machine Learning Model?
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-08-01-interpretation/
anchor: Weirdly enough, many people believe that the Random Forests model is a black box, which is not true.
anchor_check: exact
quiz:
  q: Perché una random forest non è considerata una vera scatola nera secondo Lilian Weng?
  a: Perché il suo risultato è il voto di molti alberi decisionali, ciascuno interpretabile, e l'influenza delle variabili si può misurare albero per albero e in media.
deep: Per una singola previsione si possono seguire i percorsi decisionali in tutti gli alberi. La differenza tra il valore medio dei dati in un nodo genitore e quello in un nodo figlio approssima il contributo di quella divisione. Weng rinvia a una serie di articoli dedicati all'interpretazione delle random forest.
image_subjects:
  - en:Random forest
  - en:Decision tree
image:
  key: 53e8844f08fe78ab8523366e.webp
  w: 512
  h: 512
  credit: Headlessplatter at en.wikipedia
  license: CC0
  page: https://commons.wikimedia.org/wiki/File:Gaussian_training_data.png
  article: it:Foresta casuale
  subject: Dati di addestramento gaussiani
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-15T02:21:04.363Z
---

# Una random forest non è davvero una scatola nera

Secondo Lilian Weng molti credono, a torto, che le random forest (insiemi di alberi decisionali) siano black-box. Una random forest produce il suo risultato con il voto di maggioranza di tanti alberi decisionali indipendenti, e ogni albero è interpretabile per natura: una sequenza di condizioni del tipo «se… allora…». Guardando un albero alla volta si può valutare l'influenza di ciascuna variabile. A livello globale l'importanza di una variabile si misura con la diminuzione media dell'impurità dei nodi (quanto una divisione rende più omogenei i gruppi di dati), mediata su tutti gli alberi. ====
