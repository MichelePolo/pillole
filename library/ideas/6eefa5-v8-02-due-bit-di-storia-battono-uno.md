---
id: 6eefa5-v8-02-due-bit-di-storia-battono-uno
lang: it
kind: concetto
context: Dan Luu, il contatore saturante a due bit
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 6eefa59cd00d
  lang: en
  title: Branch prediction
  site: danluu.com
  url: https://danluu.com/branch-prediction/
anchor: A one-bit scheme works fine for patterns like TTTTTTTT… or NNNNNNN… but will have a misprediction for a stream of branches that’s mostly taken but has one branch that’s not taken
anchor_check: exact
quiz:
  q: Perché in un predittore di salti un contatore saturante a due bit funziona meglio di un solo bit?
  a: Perché una singola eccezione in una serie di salti quasi sempre presi sposta il contatore senza cambiare la previsione, mentre un solo bit sbaglierebbe anche la volta successiva.
deep: "Aggiungere altri bit dà poco: passare da 2 a 3 bit per salto aumenta la tabella di 1,5 volte con un guadagno minimo. Inoltre schemi come NTNTNT o NNTNNT restano imprevedibili anche con n bit, perché il contatore registra solo la tendenza del salto e non il suo ritmo ripetitivo."
image_subjects:
  - en:Branch predictor
  - en:Instruction pipelining
image_miss: "en:Branch predictor: immagine già usata da un'idea della stessa fonte · voce senza immagine libera: en:Instruction pipelining, e voce senza immagine libera: it:Pipeline (CPU)"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-25T02:20:03.888Z
---

# Due bit di storia battono uno per salto

Un predittore a un bit ricorda solo l'ultimo esito di un salto, e sbaglia due volte in una sequenza quasi sempre di salti presi con una sola eccezione (TTTNTTT, dove T è preso e N non preso). Il contatore saturante a due bit corregge il problema: va da 00 a 11, sale quando il salto è preso, scende quando non lo è, e si ferma agli estremi senza ripartire da capo. Predice «preso» con 10 e 11, «non preso» con 00 e 01. Una singola eccezione sposta il contatore ma non ne ribalta la previsione. ==Con due bit si arriva a circa il 90% di accuratezza.==
