---
id: 6eefa5-v8-06-le-cpu-sono-piu-semplici-del
lang: it
kind: concetto
context: Dan Luu, perché le CPU sono comprensibili
topics:
  - tecnologia
subtopics:
  - architettura-software
  - storia-informatica
source:
  id: 6eefa59cd00d
  lang: en
  title: Branch prediction
  site: danluu.com
  url: https://danluu.com/branch-prediction/
anchor: Hardware is quite different from this in that there are forces that push back against complexity.
anchor_check: exact
quiz:
  q: Secondo Dan Luu, perché una funzione di alto livello di una CPU è in genere più semplice da spiegare di un grande programma?
  a: Perché nell'hardware costi, prestazioni e standard di verifica molto alti frenano la complessità, mentre nel software il limite principale è solo l'immaginazione.
deep: "La velocità è un vincolo concreto: una CPU da 300 dollari può funzionare a 5 GHz, dove un'unità di lavoro dura un quinto di nanosecondo, e in un nanosecondo la luce percorre circa un piede. Luu esclude dalla tesi i livelli bassi, come transistor e progetto dei circuiti, che richiedono basi di fisica."
image_subjects:
  - it:Unità di elaborazione centrale
  - en:Central processing unit
  - it:Software
image:
  key: 74d082a2271f8cc1198055e0.webp
  w: 800
  h: 533
  credit: Henry Mühlpfordt
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Intel_i486_dx2_66mhz_2007_03_27.jpg
  article: it:CPU
  subject: Processore Intel i486 DX2
  bg: "#f8fafa"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-25T02:20:03.889Z
---

# Le CPU sono più semplici del software

Secondo Dan Luu, le CPU sono più facili da capire del software, e la ragione è strutturale. Nel software il limite alla complessità è soprattutto l'immaginazione: se si riesce a descrivere una cosa in modo abbastanza preciso, la si può scrivere. Nell'hardware ci sono forze che frenano la complessità: ogni blocco costa denaro, rallenta il circuito e rende più difficili test e verifica, e le CPU sono sottoposte a uno standard di correttezza molto più alto della maggior parte del software. Per questo ogni funzione generale di alto livello è abbastanza semplice da spiegare in una conferenza di mezz'ora o un'ora.
