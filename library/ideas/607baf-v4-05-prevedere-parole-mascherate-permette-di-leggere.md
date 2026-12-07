---
id: 607baf-v4-05-prevedere-parole-mascherate-permette-di-leggere
lang: it
kind: concetto
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 607baf97b999
  lang: en
  title: Generalized Language Models
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2019-01-31-lm/
anchor: bidirectional nature of our model is the single most important new contribution
anchor_check: exact
quiz:
  q: Perché un modello che predice parole mascherate può usare il contesto in entrambe le direzioni?
  a: Perché la parola nascosta può essere predetta osservando le parole che la circondano a sinistra e a destra.
image_subjects:
  - en:BERT (language model)
  - en:Cloze test
  - en:Transformer (deep learning architecture)
deep: Prevedere una parola nascosta costringe il modello a usare sia il contesto precedente sia quello successivo, come fa chi completa una frase con un buco. Il compito non richiede testi annotati, perché qualunque corpus fornisce esempi. Gli autori considerano questa la novità più importante, e l'analisi di ablazione è il metodo con cui hanno verificato il peso di quella scelta rispetto al resto.
deep_from: idea
image:
  key: 2cefb77c1862381b06bfcd88.webp
  w: 800
  h: 661
  credit: Laurie Sullivan
  license: CC BY 2.0
  page: https://commons.wikimedia.org/wiki/File:Student_matching_cloze_terms_on_smartboard.jpg
  article: en:Cloze test
  subject: Studente alla lavagna interattiva
  subject_by: model
prompt_version: v4
model: claude-haiku-5-5
created: 2026-11-29T10:33:24.149Z
---

# Prevedere parole mascherate permette di leggere in entrambe le direzioni

BERT viene addestrato a predire parole nascoste in una frase, usando il contesto sia a sinistra sia a destra della parola. Questo obiettivo, detto modello linguistico mascherato, ispirato al test cloze, permette una comprensione bidirezionale che i modelli solo da sinistra a destra non hanno. Gli autori di BERT ritengono che questa sia la novità più importante del loro modello, secondo l'analisi di ablazione. ==Vedere il contesto da entrambi i lati migliora la comprensione del significato==, e il compito si può generare da qualunque corpus di testo.
