---
id: 6eefa5-v8-01-la-predizione-dei-salti-evita-lo
lang: it
kind: concetto
context: Dan Luu, la predizione dei salti nelle CPU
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
anchor: One way around this problem is to use branch prediction. When a branch shows up, the CPU will guess if the branch was taken or not taken.
anchor_check: exact
quiz:
  q: Perché una CPU con pipeline, quando incontra un salto condizionale, ne predice l'esito invece di aspettare?
  a: Perché non sa quale istruzione prelevare finché il salto non è quasi concluso; indovinando può proseguire il lavoro e, se sbaglia, scarta il risultato senza stare peggio che aspettando.
deep: Nel modello semplificato di Dan Luu, un salto non predetto o predetto male costa 20 cicli, uno predetto bene 1 ciclo, e le altre istruzioni 1 ciclo. Con il 20% di salti, come nel benchmark SPECint, senza predizione l'istruzione media costa 4,8 cicli; con una predizione perfetta ne costerebbe 1, cioè quasi cinque volte meno.
image_subjects:
  - en:Branch predictor
  - en:Instruction pipelining
image:
  key: ddaca04db22e6998fdc00a66.webp
  w: 800
  h: 767
  credit: Cburnett
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Pipeline,_4_stage.svg
  article: en:Branch predictor
  subject: Pipeline a quattro stadi
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-25T02:20:03.888Z
---

# La predizione dei salti evita lo stallo della pipeline

Una CPU con pipeline lavora come una catena di montaggio: mentre una parte finisce un'istruzione, un'altra inizia la successiva. Un salto condizionale (branch) però rompe il meccanismo, perché finché non è quasi concluso la CPU non sa quale istruzione prelevare dopo. Per non restare ferma, la CPU indovina l'esito e inizia a eseguire l'istruzione ipotizzata. Se l'ipotesi è giusta, la pipeline prosegue senza intoppi. Se è sbagliata, il risultato viene scartato e si riparte dalle istruzioni corrette. ==Nel caso peggiore non si perde più che aspettando senza prevedere.==
