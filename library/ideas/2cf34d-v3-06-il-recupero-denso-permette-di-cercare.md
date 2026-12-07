---
id: 2cf34d-v3-06-il-recupero-denso-permette-di-cercare
lang: it
kind: concetto
topics:
  - ai
  - tecnologia
subtopics:
  - modelli-linguistici
  - infrastrutture
source:
  id: 2cf34df8cd69
  lang: en
  title: How to Build an Open-Domain Question Answering System?
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2020-10-29-odqa/
anchor: dense embedding vectors of text produced by neural networks
anchor_check: exact
quiz:
  q: Come si calcola il punteggio di rilevanza nel recupero denso descritto nel testo?
  a: Come prodotto scalare tra la rappresentazione vettoriale della domanda e quella del passaggio.
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - en:Dense retrieval
  - en:Vector space model
  - en:Information retrieval
image_miss: "voce inesistente: en:Dense retrieval · voce senza immagine libera: en:Vector space model, e voce senza immagine libera: it:Modello linguistico basato su spazi vettoriali · voce senza immagine libera: en:Information retrieval, e voce senza immagine libera: it:Information retrieval"
deep: Rappresentare domande e documenti come vettori fa dipendere la ricerca dalla vicinanza di significato, non dalla presenza delle stesse parole. Una domanda può trovare un passaggio che usa termini diversi. Restano però i costi di calcolo della ricerca tra milioni di vettori, e il metodo basato sulle parole esatte può ancora essere sufficiente, soprattutto quando la domanda contiene termini precisi.
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-19T10:28:35.904Z
---

# Il recupero denso permette di cercare con prodotti scalari tra vettori

Invece di usare solo termini esatti come TF-IDF, molti sistemi rappresentano domande e documenti come vettori densi prodotti da reti neurali, e misurano la rilevanza con il prodotto scalare. Questo permette di confrontare il significato e non solo le parole. Per trovare i vettori più vicini in grandi collezioni servono tecniche di ricerca veloce del massimo prodotto interno. Il metodo lessicale resta però competitivo e in alcuni casi può essere sufficiente.
