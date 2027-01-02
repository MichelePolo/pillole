---
id: 3ac6fa-v8-03-una-buona-spiegazione-bilancia-fedelta-e
lang: it
kind: concetto
context: Lilian Weng, fedeltà e interpretabilità
topics:
  - ai
subtopics:
  - sicurezza-allineamento
source:
  id: 3ac6fa09eb0e
  lang: en
  title: How to Explain the Prediction of a Machine Learning Model?
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-08-01-interpretation/
anchor: "Fidelity: the prediction produced by an explanation should agree with the original model as much as possible."
anchor_check: exact
quiz:
  q: Quali due obiettivi deve bilanciare una spiegazione di un modello black-box secondo Lilian Weng?
  a: La fedeltà, cioè l'accordo con le previsioni del modello originale, e l'interpretabilità, cioè la semplicità sufficiente a farsi capire da una persona.
deep: "Un vantaggio di questo approccio è l'indipendenza dall'implementazione: se il modello di base viene aggiornato di continuo, il motore di interpretazione costruito sopra non deve cambiare. Inoltre, senza il vincolo della trasparenza, il modello può avere più parametri e più non linearità (operazioni che non rispettano la proporzionalità tra ingresso e uscita), ed è così che le reti profonde hanno successo su input ricchi."
image_subjects:
  - en:Lilian Weng
image_miss: "voce inesistente: en:Lilian Weng"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-15T02:21:04.362Z
---

# Una buona spiegazione bilancia fedeltà e semplicità

Per spiegare un modello black-box (di cui non si conosce il funzionamento interno) si estraggono informazioni dal modello addestrato, senza guardarne i dettagli. Lilian Weng indica due obiettivi da bilanciare. La fedeltà chiede che la previsione data dalla spiegazione concordi il più possibile con quella del modello originale. L'interpretabilità chiede che la spiegazione sia abbastanza semplice da essere capita da una persona. ==I due obiettivi tirano in direzioni opposte==: una spiegazione molto fedele tende a diventare complessa, una molto semplice tende a perdere fedeltà. Il metodo BETA, per esempio, ottimizza insieme fedeltà, assenza di ambiguità e leggerezza dell'insieme di regole.
