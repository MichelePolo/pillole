---
id: 1c9291-v5-06-puntare-a-posizioni-dell-input-come
lang: it
kind: concetto
context: Vinyals et al., le Pointer Network
topics:
  - ai
  - matematica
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
anchor: the Pointer Net applies attention over the input elements to pick one as the output at each decoder step.
anchor_check: exact
quiz:
  q: Nelle Pointer Network di Vinyals et al., che cosa sceglie l'attenzione a ogni passo del decoder?
  a: Un elemento dell'input, restituito come output, cioè una posizione dell'input invece di un vettore di contesto mescolato.
warnings:
  - corpo di 59 parole (60-120)
image_subjects:
  - en:Pointer network
  - en:Travelling salesman problem
  - en:Oriol Vinyals
image_miss: "qualita: punti sparsi illeggibili a dimensione di card"
deep: "Quando la risposta è una posizione dell'input, il modello non ha bisogno di un vocabolario fisso: il numero di scelte cambia con la lunghezza della sequenza. Invece di generare un valore, l'attenzione indica quale elemento riprendere. Questo evita di mescolare i contenuti in un riassunto e rende la risposta verificabile, perché ogni passo corrisponde a un punto preciso dell'ingresso."
deep_from: idea
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-06T10:31:02.425Z
---

# Puntare a posizioni dell'input come output

Per problemi come l'ordinamento o il commesso viaggiatore, l'output è costituito da posizioni dell'input, e il numero di categorie dipende dalla lunghezza variabile dell'input. Le Pointer Network usano l'attenzione per scegliere, a ogni passo, quale elemento dell'input restituire, senza mescolare i contenuti in un vettore di contesto. La risposta è quindi una posizione dell'input, non una miscela dei suoi contenuti.
