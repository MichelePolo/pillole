---
id: 3e47ba-v7-06-frasi-comuni-e-parole-frequenti-vanno
lang: it
kind: metodo
context: Mikolov e colleghi, trucchi per addestrare word2vec
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 3e47ba682561
  lang: en
  title: Learning Word Embedding
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-10-15-word-embedding/
anchor: Learning such phrases first and treating them as word units before training the word embedding model improves the outcome quality.
anchor_check: exact
quiz:
  q: Perché, secondo Mikolov, conviene individuare le frasi come «New York» prima di addestrare un modello di word embedding?
  a: Perché una frase è un'unità concettuale e non la semplice somma delle sue parole; trattarla come una parola unica migliora la qualità.
deep: "Un metodo semplice per trovare le frasi usa i conteggi di unigrammi e bigrammi: il punteggio è (C(wi wj) − δ) / (C(wi)C(wj)), dove δ è una soglia di sconto che evita di promuovere parole e frasi rarissime. Punteggi più alti indicano maggiore probabilità che sia una frase. Per frasi più lunghe di due parole si scorre il vocabolario più volte, abbassando la soglia."
image_subjects:
  - en:Word2vec
  - en:Tomáš Mikolov
image_miss: "voce senza immagine libera: en:Word2Vec, e voce senza immagine libera: it:Word2vec · en:Tomáš Mikolov: immagine già usata da un'idea della stessa fonte"
prompt_version: v7
model: claude-sonnet-5-5
created: 2026-12-12T02:20:11.500Z
---

# Frasi comuni e parole frequenti vanno trattate a parte

Mikolov et al. (2013) suggeriscono accorgimenti per ottenere embedding migliori. Le parole molto frequenti, come le stopword, sono troppo generiche per distinguere i contesti, mentre le parole rare portano più informazione: si scartano quindi le parole con probabilità 1-√(t/f(w)), dove f(w) è la frequenza e t una soglia regolabile. Inoltre una frase come «New York» è un'unità concettuale, non la somma di «new» e «york»: ==apprendere prima le frasi e trattarle come singole parole migliora la qualità==.
