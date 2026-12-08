---
id: 7a63f9-v3-02-un-equivarianza-costruita-batte-la-sola
lang: it
kind: concetto
topics:
  - ai
subtopics:
  - modelli-linguistici
  - altro
source:
  id: 7a63f933bcd6
  lang: en
  title: "Shape, Symmetries, and Structure: The Changing Role of Mathematics in Machine Learning Research"
  author: Henry Kvinge
  site: The Gradient
  url: https://thegradient.pub/shape-symmetry-structure/
anchor: we speculate that there may be a threshold on the ratio of symmetry complexity
anchor_check: exact
quiz:
  q: Quando, secondo l'ipotesi dell'autore, i modelli che imparano le simmetrie da soli superano quelli con equivarianza integrata?
  a: Quando la quantità di dati di addestramento è grande rispetto alla complessità delle simmetrie del compito.
image_subjects:
  - en:Symmetry (physics)
  - en:Data augmentation
  - en:Scaling law
deep: "Se la tesi è vera, il confine tra architetture su misura e semplice quantità di dati si gioca su una soglia, e i dataset grandi la spostano. Per chi progetta modelli, ne deriva che costruire le simmetrie nell'architettura conviene soprattutto con pochi dati. Il dettaglio decisivo è l'esperienza passata: la scala ha già sorpreso più volte gli esperti, e questo rende prudente attendersi che le soluzioni su misura perdano terreno."
deep_from: idea
image:
  key: 5bf2fc8a436b6fd32f49b17c.webp
  w: 800
  h: 800
  credit: Inductiveload
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Brillouin_Zone_(1st,_FCC).svg
  article: en:Symmetry (physics)
  bg: "#ffffff"
  subject: Zona di Brillouin del reticolo CFC
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-05T07:14:27.386Z
---

# Un'equivarianza costruita batte la sola scala?

L'autore ipotizza che esista una soglia nel rapporto tra complessità delle simmetrie e quantità di dati di addestramento. Sotto la soglia, i modelli con simmetrie integrate nell'architettura restano competitivi; sopra, i modelli che imparano le simmetrie da soli, con molti dati e augmentation, li superano. Il punto è che la scala ha sorpreso gli esperti più volte. Per questo prevede che le architetture su misura diventino meno necessarie quando i dataset crescono, salvo nei casi con simmetrie molto complesse.
