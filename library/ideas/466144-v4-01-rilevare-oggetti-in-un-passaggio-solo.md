---
id: 466144-v4-01-rilevare-oggetti-in-un-passaggio-solo
lang: it
kind: concetto
topics:
  - ai
  - tecnologia
subtopics:
  - modelli-linguistici
  - architettura-software
source:
  id: 466144a71db1
  lang: en
  title: "Object Detection Part 4: Fast Detection Models"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-12-27-object-recognition-part-4/
anchor: skips the region proposal stage and runs detection directly over a dense sampling of possible locations
anchor_check: exact
quiz:
  q: Perché un rilevatore a un solo stadio è più veloce di uno a due stadi?
  a: Perché salta la fase di proposta delle regioni e rileva direttamente su una griglia densa di posizioni.
prompt_version: v4
model: claude-haiku-5-5
created: 2026-11-30T11:45:29.969Z
---

# Rilevare oggetti in un passaggio solo è più veloce

I modelli a un solo stadio saltano la fase di proposta delle regioni e applicano la rilevazione direttamente su una campionatura densa di posizioni possibili. ==Questo approccio è più semplice e molto più rapido==, anche se può abbassare un po' la precisione rispetto ai metodi a due stadi della famiglia R-CNN, che lavorano prima su regioni candidate e poi le classificano.
