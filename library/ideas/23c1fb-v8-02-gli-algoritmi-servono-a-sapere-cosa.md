---
id: 23c1fb-v8-02-gli-algoritmi-servono-a-sapere-cosa
lang: it
kind: concetto
context: Dan Luu, perché studiare gli algoritmi
topics:
  - matematica
  - tecnologia
subtopics:
  - logica-fondamenti
  - architettura-software
source:
  id: 23c1fbfdc4b8
  lang: en
  title: Programming book recommendations and anti-recommendations
  site: danluu.com
  url: https://danluu.com/programming-books/
anchor: having a general picture of what kinds of problems are solved problems, what kinds of problems are intractable, and when approximations will be effective, is often useful
anchor_check: exact
quiz:
  q: Secondo Dan Luu, in che senso gli algoritmi sono utili anche se raramente se ne applica uno preciso?
  a: Danno un quadro generale di quali problemi sono già risolti, quali sono intrattabili e quando un'approssimazione funziona, e questo è utile nel valutare i problemi.
deep: Per Luu il libro di Dasgupta, Papadimitriou e Vazirani funziona perché divide gli algoritmi in classi, come divide et impera (spezzare il problema in parti più piccole) e algoritmi golosi (greedy), e insegna a riconoscere quale classe serve a un dato problema. Domande intermedie nei capitoli costringono a riflettere sulle idee meno ovvie. Un manuale come Cracking the Coding Interview, invece, basta a superare i colloqui ma non spiega il perché delle soluzioni.
image_subjects:
  - en:Travelling salesman problem
image:
  key: b6cd1f2b3655264914722d8a.webp
  w: 800
  h: 800
  credit: Xypron
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Illustration_of_an_unsolved_travelling_salesman_problem.svg
  article: en:Travelling salesman problem
  subject: Problema del commesso viaggiatore irrisolto
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2027-01-01T02:19:54.045Z
---

# Gli algoritmi servono a sapere cosa è risolvibile

Secondo Dan Luu, gli algoritmi sono utili come lo è la matematica: la probabilità che un algoritmo preciso serva per un problema preciso è bassa. Il valore sta in una visione d'insieme. Conoscere quali classi di problemi sono già risolte, quali sono intrattabili (cioè non risolvibili in tempi ragionevoli) e quando un'approssimazione funziona bene permette di valutare un problema prima di cominciare a scrivere codice. ==Conta più la mappa dei problemi che la memoria dei singoli algoritmi.== Luu aggiunge un motivo pragmatico: le aziende meglio pagate mettono alla prova i candidati su questi temi nei colloqui.
