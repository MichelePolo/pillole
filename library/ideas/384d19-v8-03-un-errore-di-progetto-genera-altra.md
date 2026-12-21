---
id: 384d19-v8-03-un-errore-di-progetto-genera-altra
lang: it
kind: concetto
context: antirez, le cause della complessità
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 384d1914ba7f
  lang: en
  title: The mythical 10x programmer
  site: antirez.com
  url: http://antirez.com/news/112
anchor: An initial design error, in the wrong hands, will not generate a re-design of the same system
anchor_check: exact
quiz:
  q: Secondo antirez, che cosa accade di solito dopo un errore iniziale di progettazione in mani poco esperte?
  a: "Non si ridisegna il sistema: si progetta un'altra soluzione complessa per aggirare l'errore, e il progetto diventa sempre più complicato e meno efficiente."
deep: Quando una soluzione complessa sembra inevitabile, antirez suggerisce di riflettere a lungo su come evitarla, considerando anche alternative completamente diverse, e di procedere solo se non se ne trova una migliore. Esperienza e capacità di progetto servono poi a migliorare il disegno e a risolvere i sotto-progetti rimasti.
image_subjects:
  - it:Redis
image_miss: "voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-21T02:20:29.076Z
---

# Un errore di progetto genera altra complessità

Per antirez la complessità ha due cause principali: il rifiuto di fare sacrifici nel progetto e l'accumulo di errori di progettazione. Ogni volta che si imbocca una strada sbagliata ci si allontana dalla soluzione ottimale. In mani poco esperte, un errore iniziale non porta a ripensare il sistema: porta a progettare un'altra soluzione complessa per aggirarlo. ==Il progetto diventa più complicato e meno efficiente a ogni passo sbagliato.== Per evitarlo, antirez propone di esplorare mentalmente molti piccoli prototipi semplici (proof of concept) e di partire da quello più diretto.
