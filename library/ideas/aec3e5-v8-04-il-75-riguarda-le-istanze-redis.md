---
id: aec3e5-v8-04-il-75-riguarda-le-istanze-redis
lang: it
kind: dato
context: Incapsula e le istanze Redis esposte
topics:
  - tecnologia
  - economia
subtopics:
  - privacy-sicurezza
source:
  id: aec3e5f54673
  lang: en
  title: Clarifications on the Incapsula Redis security report
  site: antirez.com
  url: http://antirez.com/news/118
anchor: What they did was to analyze exposed Redis instances on the internet.
anchor_check: exact
quiz:
  q: A quali istanze Redis si riferisce il dato del 75% di infezioni nel rapporto di Incapsula?
  a: Solo a quelle lasciate aperte su un indirizzo IP pubblico e senza password, non a tutte le installazioni di Redis.
deep: Per raccogliere i dati, Incapsula ha fatto girare di proposito istanze Redis esposte e ha osservato come venivano attaccate. Molti attacchi erano varianti dell'esempio pubblicato da antirez, l'autore di Redis. Redis non è progettato per essere esposto in rete, a differenza di un server HTTP.
image_subjects:
  - en:Imperva
  - en:Cryptojacking
  - en:Redis
image_miss: "voce senza immagine libera: en:Imperva · voce senza immagine libera: en:Cryptojacking · voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T00:35:20.746Z
---

# Il 75% riguarda le istanze Redis lasciate aperte

Incapsula, un'azienda di sicurezza, ha trovato che il 75% delle istanze Redis lasciate aperte su internet, senza protezione e su un indirizzo IP pubblico, risulta infettato. Molti titoli hanno trasformato il dato in «il 75% dei server Redis è infetto», una citazione sbagliata. Le istanze aperte esistono da sempre perché sono configurate male, e scansionare lo spazio IPv4 (il formato classico degli indirizzi IP) per trovarle è banale. A cambiare è la motivazione degli attacchi: oggi il mining di criptovalute (usare computer per calcoli che fruttano criptovalute) dà agli aggressori un guadagno diretto, mentre in passato un curioso si limitava a lanciare qualche comando per vedere cosa c'era dentro.
