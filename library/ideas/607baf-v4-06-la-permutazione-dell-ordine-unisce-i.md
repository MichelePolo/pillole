---
id: 607baf-v4-06-la-permutazione-dell-ordine-unisce-i
lang: it
kind: concetto
topics:
  - ai
  - matematica
subtopics:
  - modelli-linguistici
  - probabilita-statistica
source:
  id: 607baf97b999
  lang: en
  title: Generalized Language Models
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2019-01-31-lm/
anchor: XLNet proposed the permutation language modeling objective
anchor_check: exact
quiz:
  q: Quale vantaggio offre XLNet rispetto al mascheramento usato da BERT?
  a: Apprende il contesto bidirezionale senza usare token mascherati, prevedendo le parole secondo ordini di fattorizzazione diversi.
image_subjects:
  - en:XLNet
  - en:Transformer (deep learning architecture)
image_miss: "voce senza immagine libera: en:XLNet · en:Transformer (deep learning architecture): immagine già usata da 3 idee"
deep: Il limite dei modelli da sinistra a destra è che ogni parola vede solo ciò che la precede, mentre il contesto utile sta spesso su entrambi i lati. Cambiare l'ordine in cui la frase viene fattorizzata permette di mantenere la previsione sequenziale e, allo stesso tempo, far vedere a ogni parola un contesto completo. Così l'input resta intatto, senza token mascherati come nel caso di BERT.
deep_from: idea
prompt_version: v4
model: claude-haiku-5-5
created: 2026-11-29T10:33:24.149Z
---

# La permutazione dell'ordine unisce i vantaggi di due approcci

Secondo Yang e colleghi, XLNet unisce un modello autoregressivo, che predice in sequenza, con un modello che usa il contesto bidirezionale. Lo fa considerando molti possibili ordini di fattorizzazione della frase, così ogni parola viene predetta con contesto proveniente da entrambi i lati. ==Predire le parole in ordini casuali permette di apprendere il contesto bidirezionale senza mascherare i token==, evitando così i limiti di BERT.
