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
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/branch-prediction/
anchor: A one-bit scheme works fine for patterns like TTTTTTTT… or NNNNNNN… but will have a misprediction for a stream of branches that’s mostly taken but has one branch that’s not taken
anchor_check: exact
quiz:
  q: "Perché un’eccezione isolata non cambia subito una previsione forte?"
  a: "Perché sposta il contatore di un solo stato, da preferenza forte a preferenza debole per lo stesso ramo."
deep: "Il contatore ha quattro stati. Due favoriscono un ramo e due favoriscono l’altro. Un esito sposta lo stato di un passo verso il ramo osservato, fino al limite. Per passare da una preferenza forte alla previsione opposta occorrono due esiti contrari consecutivi."
image_subjects:
  - en:Branch predictor
  - en:Instruction pipelining
image_miss: "en:Branch predictor: immagine già usata da un'idea della stessa fonte · voce senza immagine libera: en:Instruction pipelining, e voce senza immagine libera: it:Pipeline (CPU)"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-25T02:20:03.888Z
---

# Perché un processore può permettersi di sbagliare una previsione

Quando un programma incontra un bivio, il processore può provare ad anticipare quale strada seguirà. Se ricorda solo l’ultimo esito, un’unica eccezione a una lunga sequenza regolare lo inganna due volte: al momento dell’eccezione e quando la sequenza riprende. ==Con un contatore a due bit, un esito inatteso può indebolire una previsione consolidata senza capovolgerla subito.==
