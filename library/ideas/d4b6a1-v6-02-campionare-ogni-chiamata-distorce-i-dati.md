---
id: d4b6a1-v6-02-campionare-ogni-chiamata-distorce-i-dati
lang: it
kind: metodo
context: Dan Luu, sul campionamento delle tracce
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: d4b6a16a2315
  lang: en
  title: A simple way to get more value from tracing
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/tracing-analytics/
anchor: we can make a sampling decision and create a traceid iff a span has no parent pointer
anchor_check: exact
quiz:
  q: Nel sistema di tracing descritto da Dan Luu a Twitter, perché campionare ogni RPC in modo indipendente produce dati poco utili?
  a: Perché la maggior parte delle tracce campionate inizia da una chiamata foglia, quindi contiene un solo span e non rappresenta il comportamento dell'intero sistema.
deep: "Il ragionamento è aritmetico: se il tasso di campionamento è moderato e le chiamate si annidano su molti livelli, quasi tutti i campioni cadono vicino alle foglie. La correzione richiede di sapere se uno span ha un puntatore al genitore, cosa che lo schema già permetteva. Il punto più generale è che un campionamento distribuito deve essere pensato sull'intero grafo, non sul singolo passo."
image_subjects:
  - en:Distributed tracing
  - en:Sampling (statistics)
image:
  key: c73f28f3c7ee32861b07fecb.webp
  w: 618
  h: 476
  credit: Dan Kernler
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Simple_random_sampling.PNG
  article: en:Sampling (statistics)
  subject: Schema di campionamento casuale semplice
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T08:22:36.469Z
---

# Campionare ogni chiamata distorce i dati

Se ogni chiamata tra servizi (RPC) decide da sola se essere campionata, le tracce campionate finiscono quasi tutte per cominciare dalle foglie dell'architettura, cioè da chiamate isolate, tracce di un solo segmento (span). In un sistema orientato ai servizi il grosso dello storage va così in tracce quasi inutili, e l'analisi dell'intero sistema richiede di correggere un bias che nessuno documenta. La soluzione è semplice: decidere il campionamento solo quando lo span non ha un genitore, così ogni span ha la stessa probabilità di essere campionato e ogni traccia campionata è completa.
