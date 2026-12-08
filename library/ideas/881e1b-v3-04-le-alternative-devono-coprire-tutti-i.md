---
id: 881e1b-v3-04-le-alternative-devono-coprire-tutti-i
lang: it
kind: metodo
topics:
  - matematica
subtopics:
  - probabilita-statistica
  - logica-fondamenti
source:
  id: 881e1b0d079f
  lang: it
  title: Teorema di Bayes
  author: Contributori ai progetti Wikimedia
  site: Wikimedia Foundation, Inc.
  url: https://it.wikipedia.org/wiki/Teorema_di_Bayes
anchor: Considerando un insieme di alternative A1,…,An che partizionano lo spazio degli eventi Ω
anchor_check: exact
quiz:
  q: Perché le ipotesi usate nel teorema devono formare una partizione dello spazio degli eventi?
  a: Perché così le probabilità a posteriori sommano a uno e il calcolo resta coerente.
image_subjects:
  - en:Bayes' theorem
image_miss: "en:Bayes' theorem: immagine già usata da un'idea della stessa fonte"
deep: "Una partizione completa significa che le ipotesi non si sovrappongono e non lasciano fuori nessun caso. Se manca anche una sola possibilità, la somma delle probabilità a posteriori non arriva a uno e l'aggiornamento produce numeri che non descrivono più la situazione. Vale anche per l'evento osservato: se la sua probabilità è zero, la formula non ha senso. Quando queste condizioni reggono, il calcolo resta coerente con se stesso."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-04T09:42:15.204Z
---

# Le alternative devono coprire tutti i casi possibili

Per applicare il teorema, le ipotesi considerate devono dividere lo spazio degli eventi in parti che non si sovrappongono e che coprono tutte le possibilità. Ogni evento osservato deve inoltre avere probabilità diversa da zero, altrimenti la probabilità condizionata non è definita. Questa condizione garantisce che la somma delle probabilità a posteriori sia uno e che il calcolo sia coerente. Senza una partizione completa, l'aggiornamento perde significato.
