---
id: 8a21c0-v6-03-scegliere-secondo-la-probabilita-di-essere
lang: it
kind: metodo
context: Il campionamento di Thompson
topics:
  - matematica
subtopics:
  - probabilita-statistica
source:
  id: 8a21c0acfb00
  lang: en
  title: The Multi-Armed Bandit Problem and Its Solutions
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-01-23-multi-armed-bandit/
anchor: Thompson sampling implements the idea of probability matching.
anchor_check: exact
quiz:
  q: Nel campionamento di Thompson applicato al problema del bandito, come si sceglie l'azione a ogni passo?
  a: Si estrae un valore casuale dalla distribuzione di ciascuna azione e si gioca quella con il valore più alto.
deep: "Il limite è pratico: con problemi complessi calcolare la distribuzione a posteriori può essere intrattabile, e allora si ricorre ad approssimazioni come il campionamento di Gibbs, l'approssimazione di Laplace o il bootstrap. Nel caso Bernoulli il metodo è semplice da implementare, perché basta contare successi e insuccessi per ogni azione, ma una distribuzione a priori troppo forte sposta la stima per molto tempo."
image_subjects:
  - en:Thompson sampling
  - it:Distribuzione beta
  - en:William R. Thompson
image:
  key: 127bae2bac0cdfffa9e2fee8.webp
  w: 800
  h: 640
  credit: Horas based on the work of Krishnavedala
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Beta_distribution_pdf.svg
  article: it:Distribuzione Beta
  subject: Densità della distribuzione Beta
  bg: "#ffffff"
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T14:47:25.714Z
---

# Scegliere secondo la probabilità di essere ottimali

Invece di usare solo un valore medio, il campionamento di Thompson sceglie ogni azione con la probabilità che sia quella ottimale, dato ciò che si è osservato. Nel caso di vincite e perdite si parte da una distribuzione Beta, i cui parametri contano successi e insuccessi; a ogni passo si estrae un valore casuale da ciascuna distribuzione, si gioca l'azione con il valore più alto e si aggiornano i conteggi. Così la scelta corrisponde a un'inferenza bayesiana. ==Le azioni vengono giocate in proporzione alla loro probabilità di essere le migliori==.
