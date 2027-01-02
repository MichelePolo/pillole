---
id: 6d6c8b-v8-04-la-validita-di-un-argomento-si
lang: it
kind: concetto
context: Boole e Tarski, la conseguenza logica
topics:
  - filosofia
  - matematica
subtopics:
  - logica-fondamenti
  - epistemologia
source:
  id: 6d6c8b38f7c0
  lang: en
  title: Model Theory
  author: Macpherson, H. Dugald
  site: plato.stanford.edu
  url: https://plato.stanford.edu/entries/model-theory/
anchor: If you formalise your argument in a way that is not a model-theoretic consequence, it doesn’t mean the argument is not valid.
anchor_check: exact
quiz:
  q: Se formalizzando un argomento non si ottiene una conseguenza nel senso della teoria dei modelli, si può concludere che l'argomento è invalido?
  a: "No: può darsi soltanto che i concetti dell'argomento non siano stati analizzati abbastanza a fondo prima di formalizzarlo."
deep: "Un esempio dai manuali medievali di Pietro Ispano: «c'è un padre, dunque c'è un figlio». Hilbert e Ackermann notano che tradurlo in simboli con due predicati separati non dimostra nulla: serve analizzare il significato dei due predicati, e lì si trova la relazione tra loro. Inoltre, Macpherson osserva che la proposta di Tarski ignora questa analisi, perché considera i simboli primitivi non analizzabili."
image_subjects:
  - en:George Boole
  - en:Alfred Tarski
  - en:Logical consequence
image:
  key: 9a29cd1730d963ca6e9c022d.webp
  w: 800
  h: 1073
  credit: Autore sconosciuto
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Portrait_of_George_Boole.png
  article: en:George Boole
  subject: George Boole
  focus:
    x: 0.43
    y: 0.25
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-15T02:21:04.456Z
---

# La validità di un argomento si verifica con i modelli

Prima di Boole i manuali insegnavano a controllare un argomento riconducendolo a forme standard, procedimento rischioso: le forme semantiche non si vedono in superficie e nessuna forma puramente sintattica garantisce la validità, per questo c'era un lungo capitolo sulle fallacie (ragionamenti non validi che sembrano validi). Nel 1847 Boole cambiò metodo: interpreta i termini come classi e traduce l'argomento in una conseguenza insiemistica (una conseguenza tra relazioni fra insiemi). Nel 1936 Tarski propose che un argomento sia valido se, per ogni reinterpretazione ammessa dei simboli non logici, quando le premesse sono vere lo è anche la conclusione. ==Ci sono però argomenti validi che la formalizzazione non coglie==, se i concetti non sono stati analizzati abbastanza a fondo.
