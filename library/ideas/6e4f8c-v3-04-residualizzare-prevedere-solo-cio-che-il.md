---
id: 6e4f8c-v3-04-residualizzare-prevedere-solo-cio-che-il
lang: it
kind: concetto
topics:
  - economia
  - ai
subtopics:
  - macroeconomia
  - modelli-linguistici
source:
  id: 6e4f8c8087ce
  lang: en
  title: Financial Market Applications of LLMs
  author: Richard Dewey
  site: The Gradient
  url: https://thegradient.pub/financial-market-applications-of-llms/
anchor: it is often helpful to remove the common element when making predictions at the individual asset level
anchor_check: exact
quiz:
  q: Che cosa significa residualizzare un rendimento secondo il testo?
  a: Significa rimuovere la componente comune di mercato per prevedere solo la parte specifica di ciascun titolo.
image_subjects:
  - en:Residual neural network
  - en:Transformer (deep learning architecture)
deep: "Togliere la componente comune di mercato lascia nei rendimenti individuali solo ciò che il mercato non spiega, e così le previsioni diventano più precise e i dati meno correlati tra loro. Anche i transformer usano una logica affine nelle connessioni residuali: è più semplice apprendere lo scarto rispetto all'identità che l'intera trasformazione. Il filo comune è partire da ciò che è già noto e modellare solo la differenza."
deep_from: idea
image:
  key: 65682375d898be3e0054ed38.webp
  w: 800
  h: 1039
  credit: Cosmia Nebula
  license: CC0
  page: https://commons.wikimedia.org/wiki/File:ResBlock-stream.svg
  article: en:Residual neural network
  bg: "#ffffff"
  subject: Schema di un blocco residuale
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-05T09:37:00.748Z
---

# Residualizzare: prevedere solo ciò che il mercato non spiega

Nella finanza, i modelli a fattori separano il rendimento di un titolo in una componente comune di mercato e in una componente specifica. Rimuovere la parte comune rende le previsioni individuali più precise e i dati più indipendenti. Lo stesso principio compare nelle reti residuali dei transformer, dove è più facile apprendere lo scarto rispetto all'identità che la funzione intera. In entrambi i casi l'obiettivo è sfruttare la struttura per concentrarsi sulla novità.
