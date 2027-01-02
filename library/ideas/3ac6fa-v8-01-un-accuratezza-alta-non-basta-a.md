---
id: 3ac6fa-v8-01-un-accuratezza-alta-non-basta-a
lang: it
kind: storia
context: Lilian Weng, spiegare i modelli black-box
topics:
  - ai
subtopics:
  - sicurezza-allineamento
  - modelli-linguistici
source:
  id: 3ac6fa09eb0e
  lang: en
  title: How to Explain the Prediction of a Machine Learning Model?
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-08-01-interpretation/
anchor: The model achieved a pretty good accuracy (94% on held-out testing set!), but the LIME explanation demonstrated that decisions were made by very arbitrary reasons
anchor_check: exact
quiz:
  q: Nell'esempio di LIME applicato a un classificatore SVM di testi su cristianesimo e ateismo, perché il 94% di accuratezza non bastava a fidarsi?
  a: Perché la spiegazione mostrava che il modello decideva sulla base di parole arbitrarie e prive di legame con i due temi, cioè correlazioni spurie.
deep: "Il confronto tra spiegazione e buon senso diventa un criterio di fiducia: se ciò che il modello considera importante non ha senso per una persona, il modello non va usato. Nel caso dell'SVM la diagnosi indicava anche come migliorarlo, per esempio con un preprocessing (pulizia e preparazione) più accurato del testo."
image_subjects:
  - en:Support vector machine
  - en:Lilian Weng
image:
  key: 7620131b543ff070be0a0d10.webp
  w: 800
  h: 862
  credit: Cyc
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Svm_max_sep_hyperplane_with_margin.png
  article: it:Macchine a vettori di supporto
  subject: Iperpiano a margine massimo
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-15T02:21:04.361Z
---

# Un'accuratezza alta non basta a fidarsi del modello

Secondo Lilian Weng, spiegare le previsioni di un modello serve soprattutto a rispondere a una domanda: posso fidarmi? Un caso citato è quello di un classificatore SVM (support vector machine, un modello di classificazione) addestrato a distinguere testi sul cristianesimo da testi sull'ateismo. Sul set di prova, cioè dati tenuti da parte e non usati per l'addestramento, raggiungeva il 94% di accuratezza. Eppure LIME, un metodo che spiega singole previsioni, mostrò che il modello decideva in base a parole come «re», «posting» e «host», prive di legame diretto con i due temi. ==Un modello può funzionare bene sui dati di prova per ragioni arbitrarie==, cioè sfruttando correlazioni spurie, e perciò non essere affidabile.
