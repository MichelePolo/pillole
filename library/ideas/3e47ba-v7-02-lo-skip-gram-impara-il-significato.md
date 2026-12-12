---
id: 3e47ba-v7-02-lo-skip-gram-impara-il-significato
lang: it
kind: concetto
context: Il modello skip-gram di Mikolov e colleghi (2013)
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
anchor: The skip-gram model (Mikolov et al., 2013) is trained to predict the probabilities of a word being a context word for the given target.
anchor_check: exact
quiz:
  q: Nello skip-gram di Mikolov, come si ottengono i vettori che rappresentano le parole?
  a: Sono parametri del modello, appresi mentre questo impara a prevedere le parole di contesto di una parola bersaglio.
deep: "Nell'esempio di Lilian Weng, una finestra di 5 parole sulla frase di Ned Stark «The man who passes the sentence should swing the sword» genera per il bersaglio «swing» quattro coppie: con «sentence», «should», «the» e «sword». Le matrici sono due: W di dimensione V×N (V parole del vocabolario, N dimensioni dell'embedding) dà l'embedding, W' di dimensione N×V codifica le parole come contesto ed è indipendente da W, non ne è la trasposta."
image_subjects:
  - en:Word2vec
  - en:Tomáš Mikolov
image:
  key: cad0bdf1c5b3758c96b4a5fb.webp
  w: 800
  h: 1000
  credit: Jindřich Nosek (NoJin)
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Tom%C3%A1%C5%A1_Mikolov_(2020).jpg
  article: en:Tomáš Mikolov
  subject: Tomáš Mikolov
  focus:
    x: 0.46
    y: 0.43
  subject_by: model
prompt_version: v7
model: claude-sonnet-5-5
created: 2026-12-12T02:20:11.498Z
---

# Lo skip-gram impara il significato prevedendo il contesto

Il significato di una parola si ricava dal contesto, perché parole simili tendono a comparire in contesti simili. Nello skip-gram (Mikolov et al., 2013) una finestra di dimensione fissa scorre lungo la frase: la parola centrale è il bersaglio, quelle a sinistra e a destra sono il contesto. Il modello è addestrato a stimare la probabilità che una parola sia di contesto per un dato bersaglio, e ogni coppia bersaglio-contesto è un'osservazione. ==I vettori densi sono parametri del modello, e la rappresentazione migliore si impara durante l'addestramento.==
