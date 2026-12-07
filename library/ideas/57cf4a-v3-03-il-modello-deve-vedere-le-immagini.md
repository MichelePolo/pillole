---
id: 57cf4a-v3-03-il-modello-deve-vedere-le-immagini
lang: it
kind: dato
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 57cf4a2ec0df
  lang: en
  title: Generalized Visual Language Models
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2022-06-09-vlm/
anchor: the most important configuration is to fuse visual information early on into the transformer layers
anchor_check: exact
quiz:
  q: Secondo gli esperimenti su VisualBERT, quale configurazione conta di più?
  a: Integrare le informazioni visive presto nei livelli del transformer e pre-addestrare sul dataset di didascalie.
image_subjects:
  - en:VisualBERT
  - en:BERT (language model)
  - en:Multimodal learning
image_miss: "voce inesistente: en:VisualBERT · voce senza immagine libera: en:BERT (language model), e voce senza immagine libera: it:BERT · voce senza immagine libera: en:Multimodal learning"
deep: Nel caso di VisualBERT, secondo gli esperimenti di ablazione riportati, l'effetto maggiore dipende dal punto in cui le informazioni visive entrano nei livelli del transformer, più che dal punto di partenza del modello. Un'integrazione precoce, unita al pre-addestramento su didascalie, pesa più dell'inizializzazione da BERT o dell'obiettivo frase-immagine, che incidono relativamente poco.
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-08T09:06:54.725Z
---

# Il modello deve vedere le immagini al momento giusto

Secondo gli esperimenti di ablazione riportati, la scelta più importante per VisualBERT è integrare le informazioni visive presto nei livelli del transformer e pre-addestrare il modello su un dataset di didascalie. Invece l'inizializzazione da un BERT pre-addestrato e l'obiettivo di predizione frase-immagine hanno effetti relativamente piccoli. Secondo l'autrice, il punto decisivo è quindi dove e quando la visione entra nel modello.
