---
id: a8dc6b-v4-03-confrontare-esempi-nuovi-con-quelli-noti
lang: it
kind: concetto
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: a8dc6bf17c71
  lang: en
  title: "Meta-Learning: Learning to Learn Fast"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-11-30-meta-learning/
anchor: To learn a good kernel is crucial to the success of a metric-based meta-learning model.
anchor_check: exact
quiz:
  q: Da che cosa dipende soprattutto il successo di un modello di meta-learning basato su metriche?
  a: Dipende dalla capacità di apprendere una buona funzione di similarità, quindi una buona rappresentazione dei dati.
image_subjects:
  - en:Few-shot learning
  - en:Siamese neural network
  - en:Embedding
image_miss: "en:Few-shot learning: immagine già usata da un'idea della stessa fonte · voce senza immagine libera: en:Siamese neural network · voce senza immagine libera: en:Embedding, e voce senza immagine libera: it:Immersione (matematica)"
deep: "In questi modelli la classificazione avviene per vicinanza: il nuovo caso pesa le etichette dei pochi esempi noti in base alla distanza. Reti siamesi e prototipali usano questa logica, e il loro esito dipende dal modo in cui i dati vengono rappresentati come numeri. Un buon confronto richiede quindi una rappresentazione che separi bene le categorie, prima ancora della funzione di similarità."
deep_from: idea
prompt_version: v4
model: claude-haiku-5-5
created: 2026-12-01T19:28:32.333Z
---

# Confrontare esempi nuovi con quelli noti

Molti modelli di few-shot learning classificano un nuovo esempio confrontandolo con i pochi esempi di supporto. Una funzione di similarità, come quella usata nelle reti siamesi o nelle reti prototipali, pesa le etichette dei casi noti in base alla vicinanza. Il punto chiave è che la qualità dell'embedding, cioè della rappresentazione numerica dei dati, determina quanto bene funziona il confronto.
