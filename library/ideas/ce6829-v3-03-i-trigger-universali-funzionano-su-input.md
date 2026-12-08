---
id: ce6829-v3-03-i-trigger-universali-funzionano-su-input
lang: it
kind: concetto
topics:
  - ai
subtopics:
  - modelli-linguistici
  - sicurezza-allineamento
source:
  id: ce68292451aa
  lang: en
  title: Adversarial Attacks on LLMs
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2023-10-25-adv-attack-llm/
anchor: they probably exploit biases effectively in the training data that gets baked into the global model behavior
anchor_check: near
quiz:
  q: Perché i trigger universali possono trasferirsi tra modelli diversi?
  a: Probabilmente perché sfruttano distorsioni dei dati di addestramento presenti in modo simile nei modelli.
image_subjects:
  - en:Adversarial machine learning
  - en:Large language model
image_miss: "voce senza immagine libera: en:Adversarial machine learning, e voce senza immagine libera: it:Adversarial machine learning · en:Large language model: immagine già usata da un'idea della stessa fonte"
deep: Un trigger che funziona su input diversi e su modelli diversi lascia pensare che non dipenda dal singolo testo, ma da qualcosa di radicato nel modello. Il collegamento è con distorsioni dei dati di addestramento, assorbite nel comportamento complessivo. La vulnerabilità non sarebbe allora un difetto di un prompt, ma una traccia dei dati da cui il modello ha imparato. Resta però un'ipotesi, quella che l'autore giudica più plausibile.
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-06T09:31:46.878Z
---

# I trigger universali funzionano su input diversi

Gli Universal Adversarial Triggers sono brevi sequenze di token che, concatenate come prefisso o suffisso a qualsiasi input, orientano il modello verso una risposta voluta. Sono indipendenti dall'input e trasferibili tra modelli con embedding e tokenizzazione diversi, il che suggerisce che sfruttino distorsioni presenti nei dati di addestramento, incorporate nel comportamento globale del modello. Secondo l'autore, è questa la ragione più plausibile della loro efficacia.
