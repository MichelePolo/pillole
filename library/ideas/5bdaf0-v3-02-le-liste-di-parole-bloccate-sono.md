---
id: 5bdaf0-v3-02-le-liste-di-parole-bloccate-sono
lang: it
kind: metodo
topics:
  - ai
  - tecnologia
subtopics:
  - modelli-linguistici
  - sicurezza-allineamento
source:
  id: 5bdaf053b66c
  lang: en
  title: Reducing Toxicity in Language Models
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2021-03-21-lm-toxicity/
anchor: it is still possible to have unsafe content composed of safe tokens
anchor_check: exact
quiz:
  q: Perché un filtro basato su parole bloccate non basta a eliminare i contenuti tossici?
  a: Perché si può produrre contenuto non sicuro usando parole che, singolarmente, non sono offensive.
warnings:
  - corpo di 59 parole (60-120)
image_subjects:
  - en:Language model
  - en:Natural language processing
image_miss: "tolta in revisione: non pertinente o troppo generica"
deep: "Una lista di parole vietate colpisce i casi espliciti, ma lascia passare contenuti tossici costruiti con termini che, presi uno per uno, non sembrano offensivi. Ne deriva che il filtro ha pochi falsi positivi e molti falsi negativi: quando segnala qualcosa, di solito ha ragione, ma non copre i casi più sottili. Conviene quindi trattarlo come un indizio da affiancare ad altri controlli."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-17T10:51:32.374Z
---

# Le liste di parole bloccate sono precise ma incomplete

Filtrare le parole offensive è un metodo intuitivo ed efficace per evitare linguaggio esplicito durante la generazione. Tuttavia ha limiti evidenti: una lista di parolacce tende ad avere alta precisione e bassa copertura, perché un contenuto tossico può essere costruito con parole che, prese singolarmente, sono innocue. Il filtro resta quindi un segnale debole, da combinare con altri metodi.
