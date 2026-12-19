---
id: 3f1b7d-v8-01-i-quiz-di-algoritmi-non-evitano
lang: it
kind: concetto
context: Dan Luu, i quiz di algoritmi nei colloqui
topics:
  - tecnologia
  - economia
subtopics:
  - architettura-software
  - economia-comportamentale
source:
  id: 3f1b7d10cd8f
  lang: en
  title: "Algorithms interviews: theory vs. practice"
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/algorithms-interviews/
anchor: Trying to get people to solve algorithms problems on the job by asking algorithms questions in interviews doesn't work.
anchor_check: exact
quiz:
  q: Secondo Dan Luu, perché i quiz di algoritmi nei colloqui non garantiscono che sul lavoro si risolvano i problemi di efficienza?
  a: Perché le aziende selezionano chi sa risolvere quei problemi, ma incentivano gli sviluppatori a non applicare quel tipo di ragionamento, e le inefficienze restano per anni.
deep: Luu porta tre casi. Un array ridimensionabile che aggiungeva un numero costante di elementi a ogni ampliamento, invece di ammortizzare i costi, cioè spalmare il costo di ogni ampliamento su molte operazioni, produceva circa l'1% della pressione sul garbage collector (la gestione automatica della memoria) di tutto il codice aziendale per la JVM (la macchina virtuale di Java). Una conversione inutile di coppie di interi lunghi (long) in sequenze di byte era la prima fonte di allocazioni, cioè di richieste di nuova memoria. Una configurazione di filtri di Bloom (strutture dati compatte per verificare se un elemento è presente) in BitFunnel, un indice di ricerca usato da Bing, si risolveva moltiplicando probabilità.
image_subjects:
  - en:Job interview
  - en:Big O notation
  - en:Algorithm
image:
  key: e43baa5b6916b3aab14d7364.webp
  w: 800
  h: 533
  credit: Alan Cleaver from Whitehaven, United Kingdom
  license: CC BY 2.0
  page: https://commons.wikimedia.org/wiki/File:Job_interview.jpg
  article: en:Job interview
  subject: Colloquio di lavoro
  focus:
    x: 0.54
    y: 0.27
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T00:35:20.756Z
---

# I quiz di algoritmi non evitano le inefficienze

Nelle grandi aziende tecnologiche si giustificano i quiz di algoritmi dicendo che, su larga scala, non si può rischiare che qualcuno scriva per distrazione un algoritmo O(n^2), cioè con tempo che cresce col quadrato dei dati. Secondo l'ingegnere Dan Luu, però, in ogni azienda dove ha lavorato con questi colloqui gli errori di questo livello abbondavano. Erano problemi risolvibili da quasi tutti i membri del team in un colloquio, eppure sono rimasti irrisolti per anni. ==Selezionare chi sa risolvere problemi di algoritmi non porta a farli risolvere sul lavoro==, perché la selezione non cambia che cosa l'azienda premia nel lavoro quotidiano.
