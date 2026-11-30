---
id: 1b6c5f-v3-06-lo-spazio-degli-hnsw-e-ancora
lang: it
kind: concetto
topics:
  - ai
  - tecnologia
subtopics:
  - agenti
  - architettura-software
source:
  id: 1b6c5fd23745
  lang: en
  title: Scaling HNSWs
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/156
anchor: The paper gives the feeling it lacks some “pieces”
anchor_check: exact
quiz:
  q: Quali lacune dell'articolo originale su HNSW indica l'autore come spazio per la ricerca futura?
  a: La mancanza di una trattazione della cancellazione dei nodi e il dubbio sull'utilità del livello gerarchico.
warnings:
  - titolo di 11 parole (avviso oltre 10)
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-07T08:54:21.328Z
---

# Lo spazio degli HNSW è ancora un terreno di ricerca aperto

Secondo l'autore, l'articolo originale su HNSW lascia alcune parti incomplete, per esempio la gestione della cancellazione dei nodi. Restano anche domande aperte, come capire se il livello gerarchico "H" sia davvero necessario o se una struttura piatta con un solo livello dia risultati simili. Per chi lavora sulle strutture dati, migliorare e rifinire gli HNSW è quindi un'area promettente, non solo spingerli verso il disco.
