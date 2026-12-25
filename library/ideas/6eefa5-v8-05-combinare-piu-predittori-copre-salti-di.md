---
id: 6eefa5-v8-05-combinare-piu-predittori-copre-salti-di
lang: it
kind: concetto
context: Dan Luu, i predittori ibridi e TAGE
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
anchor: One way to try to get the best of both worlds is to have both predictors, then have a meta predictor that predicts if the local or the global predictor should be used.
anchor_check: exact
quiz:
  q: Perché nel predittore TAGE si tengono cronologie di lunghezze diverse invece di una sola molto lunga?
  a: Perché alcuni salti richiedono centinaia di bit di cronologia, ma la maggior parte ne richiede poca, e una cronologia lunga per tutti peggiorerebbe le previsioni di questi ultimi.
deep: TAGE nasce perché molti salti richiedono decine o centinaia di bit di cronologia, alcuni più di mille. Una cronologia lunghissima peggiorerebbe però le previsioni della maggior parte dei salti, che ne richiede poca. Le etichette (tag) servono a sapere quale lunghezza usare per quale salto, ma l'articolo non spiega come.
image_subjects:
  - en:Branch predictor
  - en:Tournament predictor
  - en:Central processing unit
image_miss: "en:Branch predictor: immagine già usata da un'idea della stessa fonte · voce inesistente: en:Tournament predictor · en:Central processing unit: immagine già usata da un'idea della stessa fonte"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-25T02:20:03.889Z
---

# Combinare più predittori copre salti di natura diversa

I predittori locali prevedono bene alcuni salti, come quelli dei cicli interni, e quelli globali altri, come i salti correlati. Un predittore ibrido li usa entrambi e aggiunge un meta-predittore, costruito come un contatore a due bit, che sceglie quale dei due ascoltare per ogni salto. Con una coppia locale e globale la precisione arriva a circa il 96%. Il principio vale anche per più di due predittori. Il predittore TAGE, che secondo l'articolo sarebbe usato dai processori Intel Haswell (2013), tiene cronologie di lunghezza geometricamente crescente, così ogni salto può usare quella adatta.
