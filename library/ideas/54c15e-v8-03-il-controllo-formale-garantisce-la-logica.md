---
id: 54c15e-v8-03-il-controllo-formale-garantisce-la-logica
lang: it
kind: concetto
context: Andrew Sutherland, la verifica in Lean
topics:
  - matematica
  - tecnologia
subtopics:
  - logica-fondamenti
source:
  id: 54c15e4b7981
  lang: it
  title: "OpenAI dice di aver dimostrato un altro Problema del Millennio: la Congettura di Birch e Swinnerton-Dyer - Maddmaths!"
  author: Redazione
  site: maddmaths.simai.eu
  url: https://maddmaths.simai.eu/news-2/openai-birch-e-swinnerton-dyer/
anchor: teniamo presente che una dimostrazione può superare il controllo e dire comunque qualcosa di diverso da quello che si voleva
anchor_check: exact
quiz:
  q: Quando una dimostrazione scritta in Lean supera la verifica del computer, che cosa resta ancora da controllare?
  a: Che l'enunciato scritto in Lean coincida davvero con il problema che si voleva dimostrare, perché la verifica garantisce l'assenza di buchi logici solo rispetto a quell'enunciato.
deep: Per la dimostrazione di Birch e Swinnerton-Dyer attribuita a OpenAI, la versione in Lean conta circa due milioni di righe. Andrew Sutherland, matematico del MIT, l'ha ricontrollata su computer isolati dalla rete con programmi di verifica indipendenti, e ha superato tutte le 48 prove. Resta da confrontare l'enunciato con quello del Clay e leggere l'articolo di 896 pagine.
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-24T02:20:42.837Z
---

# Il controllo formale garantisce la logica, non l'enunciato

Lean è un linguaggio di programmazione in cui un computer controlla uno per uno tutti i passaggi logici di una dimostrazione. Se la dimostrazione supera il controllo, nel ragionamento non ci sono buchi logici, ma solo rispetto all'enunciato scritto in Lean. ==Una dimostrazione può superare la verifica e dire comunque qualcosa di diverso da ciò che si voleva.== Bisogna perciò controllare a parte che l'enunciato formalizzato coincida davvero con il problema originale, e resta comunque da leggere la dimostrazione scritta in linguaggio matematico.
