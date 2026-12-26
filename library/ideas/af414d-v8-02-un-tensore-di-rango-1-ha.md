---
id: af414d-v8-02-un-tensore-di-rango-1-ha
lang: it
kind: concetto
context: John D. Cook, la stima del rango tipico
topics:
  - matematica
subtopics:
  - altro
source:
  id: af414deb2ee2
  lang: en
  title: Tensor rank
  author: John
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/20/tensor-rank/
anchor: In other words, two of the three vectors are only specified up to a constant multiple.
anchor_check: exact
quiz:
  q: Perché un tensore n × n × n di rango 1 ha 3n − 2 gradi di libertà e non 3n?
  a: Perché due dei tre vettori che lo compongono sono determinati solo a meno di un multiplo costante, che può essere trasferito sul terzo vettore.
deep: Per n = 4 la formula dà ⌈64/10⌉ = 7. L'argomento è formulato per numeri che appartengono a un campo infinito, cioè un insieme numerico infinito con le quattro operazioni, come i reali o i complessi. L'articolo dice di non essere sicuro che valga anche per i campi finiti.
warnings:
  - titolo di 12 parole (avviso oltre 10)
image_subjects:
  - en:Tensor rank
  - en:Tensor
  - en:Degrees of freedom (statistics)
image_miss: "voce senza immagine libera: en:Tensor (intrinsic definition) · en:Tensor: immagine già usata da un'idea della stessa fonte · voce senza immagine libera: en:Degrees of freedom (statistics), e voce senza immagine libera: it:Grado di libertà (statistica)"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-24T02:20:42.744Z
---

# Un tensore di rango 1 ha 3n − 2 gradi di libertà

Un tensore n × n × n contiene n³ numeri, mentre un tensore di rango 1 è descritto da 3n numeri, le componenti di tre vettori. Dividere n³ per 3n è però una stima sbagliata: i gradi di libertà, cioè i parametri davvero indipendenti, sono 3n − 2, perché due dei tre vettori sono determinati solo a meno di un multiplo costante. Da qui la stima ⌈n³ / (3n − 2)⌉. ==Non si possono fissare n³ gradi di libertà con meno di n³ / (3n − 2) oggetti== di quel tipo: la stima è quindi un limite inferiore al rango massimo di un tensore.
