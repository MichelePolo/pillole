---
id: 1c9291-v5-04-il-transformer-costruisce-ogni-rappresentazione-solo
lang: it
kind: concetto
context: Transformer di Vaswani et al. (2017)
topics:
  - ai
  - tecnologia
subtopics:
  - modelli-linguistici
  - architettura-software
source:
  id: 1c9291c74af3
  lang: en
  title: Attention? Attention!
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-06-24-attention/
anchor: The proposed "transformer" model is entirely built on the self-attention mechanisms without using sequence-aligned recurrent architecture.
anchor_check: exact
quiz:
  q: Nel Transformer di Vaswani et al., che cosa sostituisce le reti ricorrenti per collegare le posizioni di una sequenza?
  a: L'auto-attenzione, cioè il confronto tra le posizioni della stessa sequenza tramite query, chiavi e valori.
warnings:
  - corpo di 54 parole (60-120)
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-06T10:31:02.423Z
---

# Il Transformer costruisce ogni rappresentazione solo con l'attenzione

Il Transformer rinuncia alle reti ricorrenti e si basa interamente sull'auto-attenzione, cioè sulla relazione tra le posizioni di una stessa sequenza. Ogni parola viene rappresentata confrontandola con tutte le altre tramite query, chiavi e valori. ==Eliminando la ricorrenza, il modello può elaborare la sequenza in parallelo e collegare parti lontane con la stessa facilità==.
