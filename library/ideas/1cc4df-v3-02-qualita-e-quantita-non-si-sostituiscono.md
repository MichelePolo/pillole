---
id: 1cc4df-v3-02-qualita-e-quantita-non-si-sostituiscono
lang: it
kind: concetto
topics:
  - ai
subtopics:
  - ai-e-lavoro
source:
  id: 1cc4df7eb2c7
  lang: en
  title: "Learning with not Enough Data Part 3: Data Generation"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2022-04-15-data-gen/
anchor: A lot of high-quality data > A lot of noisy data > A little high quality data.
anchor_check: exact
quiz:
  q: Secondo l'autrice, quale ordine di preferenza vale tra dati rumorosi abbondanti e pochi dati di alta qualità?
  a: Molti dati rumorosi valgono più di pochi dati di alta qualità, ma meno di molti dati di alta qualità.
image_subjects:
  - en:Training, validation, and test data sets
  - en:Data annotation
image_miss: "voce senza immagine libera: en:Training, validation, and test data sets, e voce senza immagine libera: it:Training e test set · voce senza immagine libera: en:Data annotation"
deep: "Il costo spinge verso le etichette generate da un modello linguistico, che costano molto meno di quelle umane. Secondo l'autrice, però, la qualità umana resta superiore nel lungo periodo quando il budget lo consente. La gerarchia proposta mette molti dati di alta qualità sopra molti dati rumorosi, e questi sopra pochi dati di alta qualità: la quantità da sola non compensa. Il valore reale dipende comunque dal compito e dalle risorse disponibili."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-09T09:56:12.690Z
---

# Qualità e quantità non si sostituiscono facilmente

Secondo l'autrice, i dati etichettati con un modello linguistico costano molto meno di quelli annotati da esseri umani, ma nel lungo periodo i dati umani restano superiori quando si può spendere di più. La gerarchia proposta è: molti dati di alta qualità superano molti dati rumorosi, che a loro volta superano pochi dati di alta qualità. Il valore reale dipende però dal compito e dal budget disponibile.
