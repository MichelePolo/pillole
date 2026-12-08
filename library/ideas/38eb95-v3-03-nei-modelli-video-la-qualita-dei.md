---
id: 38eb95-v3-03-nei-modelli-video-la-qualita-dei
lang: it
kind: dato
topics:
  - ai
  - tecnologia
subtopics:
  - modelli-linguistici
  - infrastrutture
source:
  id: 38eb95b0e9e6
  lang: en
  title: Diffusion Models for Video Generation
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2024-04-12-diffusion-video/
anchor: a filtered, higher quality dataset leads to better model quality, even when this dataset is much smaller
anchor_check: exact
quiz:
  q: Perché un dataset video più piccolo ma filtrato può dare modelli migliori?
  a: Perché la qualità dei dati, con clip ben selezionate e didascalie accurate, pesa più della sola quantità.
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - en:Stable Video Diffusion
  - en:Text-to-video model
  - en:Diffusion model
image_miss: "voce inesistente: en:Stable Video Diffusion · formato non gestito (video/webm): OpenAI_-_This_is_Sora_2.webm · voce senza immagine libera: en:Diffusion model, e voce senza immagine libera: it:Modello di diffusione"
deep: Un dataset piccolo ma pulito cambia il modello più di quanto farebbe un dataset grande e disordinato. Chi lavora su questi sistemi deve quindi considerare il filtraggio come parte del progetto, non come una fase di pulizia accessoria. Scartare clip statiche o piene di scritte è una scelta che pesa sul risultato finale.
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-05T09:37:00.474Z
---

# Nei modelli video la qualità dei dati conta più della quantità

Il lavoro su Stable Video Diffusion mostra che la curatela del dataset incide molto sulle prestazioni del modello. Si tagliano i video in clip, si annotano, e si eliminano le clip con poco movimento, con troppo testo visibile o con scarso valore estetico. Gli esperimenti riportati indicano che un dataset più piccolo ma filtrato e di qualità superiore produce modelli migliori. Secondo l'autrice, quindi, la selezione dei dati è una leva decisiva quanto le dimensioni dell'addestramento.
