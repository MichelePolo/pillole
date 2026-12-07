---
id: a6ca24-v3-02-il-contesto-ampio-fa-la-differenza
lang: it
kind: metodo
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: a6ca24d98e40
  lang: en
  title: Coding with LLMs in the summer of 2025 (an update)
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/154
anchor: you need to provide extensive information to the LLM
anchor_check: exact
quiz:
  q: Quali informazioni conviene fornire a un LLM quando gli si chiede di lavorare su del codice?
  a: Ampio contesto come articoli e codice, una descrizione completa di obiettivi e soluzioni da evitare o preferire, e la documentazione delle tecnologie poco note.
image_subjects:
  - en:Large language model
  - it:Modello linguistico di grandi dimensioni
  - en:Software documentation
image_miss: "en:Large language model: immagine già usata da 22 idee · it:Modello linguistico di grandi dimensioni: immagine già usata da 22 idee · voce senza immagine libera: en:Software documentation, e voce senza immagine libera: it:Documentazione del software"
deep: "La tesi è che un modello linguistico rende di più quando riceve tutto ciò che serve a capire il problema, e non solo la domanda. Il limite pratico non è quindi la lunghezza della richiesta ma la finestra di contesto: oltre una certa soglia le prestazioni peggiorano, quindi conviene scegliere con cura cosa includere. Per una tecnologia poco diffusa, la documentazione colma la lacuna di addestramento, permettendo al modello di lavorarci come farebbe un esperto."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-08T09:06:54.789Z
---

# Il contesto ampio fa la differenza

Secondo l'autore, un LLM rende molto di più se gli si fornisce un contesto esteso: articoli, gran parte del codice e, se possibile, l'intera base di codice, purché la finestra di contesto non diventi così grande da peggiorarne le prestazioni. Serve anche un riversamento completo di ciò che si sa del problema, con indicazioni sulle soluzioni che sembrano buone ma non lo sono, suggerimenti su quelle promettenti, obiettivi e invarianti richiesti. Per tecnologie poco diffuse, aggiungere la documentazione permette al modello di usarle come un esperto.
