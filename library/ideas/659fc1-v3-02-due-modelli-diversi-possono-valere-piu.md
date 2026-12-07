---
id: 659fc1-v3-02-due-modelli-diversi-possono-valere-piu
lang: it
kind: metodo
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 659fc1318f48
  lang: en
  title: Distributing LLM inference in DwarfStar
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/167
anchor: you can pick the continuation where the perplexity is lower
anchor_check: exact
quiz:
  q: Come può un ensemble di due modelli scegliere quale risposta usare senza combinarne i pesi?
  a: Sceglie la continuazione con perplessità più bassa, cioè quella generata dal modello più sicuro di sé.
image_subjects:
  - en:Ensemble learning
  - en:Mixture of experts
  - en:Perplexity
image_miss: "voce senza immagine libera: en:Ensemble learning, e voce senza immagine libera: it:Apprendimento d'insieme · voce senza immagine libera: en:Mixture of experts, e voce senza immagine libera: it:Mistura di esperti · voce senza immagine libera: en:Perplexity, e voce senza immagine libera: it:Perplessità"
deep: "Far collaborare modelli diversi non richiede che usino lo stesso vocabolario: anche con lessici differenti la risposta può essere scelta confrontando la sicurezza di ciascuno. Il valore dell'insieme sta nel fatto che ogni modello ha una propria visione di cosa viene dopo, quindi le risposte non dipendono da un solo punto di vista. Combinare i logit prima del campionamento sposta la fusione a un livello più fine della semplice scelta finale."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-05T00:05:05.568Z
---

# Due modelli diversi possono valere più di uno solo

Un ensemble di modelli linguistici può far lavorare due modelli su due macchine separate, senza condividere nulla, e combinarne i risultati solo alla fine. Un metodo semplice è scegliere la continuazione con perplessità più bassa, cioè quella del modello più sicuro di sé, come se fosse un mixture of experts con instradamento implicito. Il metodo funziona anche quando i due modelli hanno vocabolari diversi, e si possono combinare anche i logit prima del campionamento. Secondo l'autore, le risposte migliorano perché ciascun modello porta il proprio punto di vista su cosa dire dopo, anche se questo resta da verificare su casi più ampi.
