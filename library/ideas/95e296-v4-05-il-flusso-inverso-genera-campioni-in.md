---
id: 95e296-v4-05-il-flusso-inverso-genera-campioni-in
lang: it
kind: concetto
topics:
  - ai
  - matematica
subtopics:
  - modelli-linguistici
  - probabilita-statistica
source:
  id: 95e296d541c5
  lang: en
  title: Flow-based Deep Generative Models
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-10-13-flow-models/
anchor: Computations of the individual elements
anchor_check: exact
quiz:
  q: Perché IAF è veloce nella generazione mentre MAF è lento?
  a: In IAF gli elementi si calcolano indipendentemente e in parallelo, mentre in MAF la generazione procede in sequenza.
image_subjects:
  - en:Flow-based generative model
image_miss: "voce senza immagine libera: en:Flow-based generative model"
deep: "Il vantaggio di velocità non è gratuito: scegliere dove collocare la lentezza significa decidere quale operazione usare più spesso. Chi genera campioni in gran numero guadagna dal passaggio unico, mentre chi deve confrontare la probabilità di dati già esistenti paga il prezzo della sequenza. Il modello sceglie quindi quale delle due direzioni privilegiare."
deep_from: idea
prompt_version: v4
model: claude-haiku-5-5
created: 2026-12-03T00:37:50.157Z
---

# Il flusso inverso genera campioni in parallelo

Nel modello IAF la trasformazione autoregressiva viene invertita rispetto a MAF. Il risultato è che la generazione di nuovi campioni può avvenire in un solo passaggio, perché ogni elemento si calcola indipendentemente dagli altri. Il prezzo è pagato nella stima della densità di un dato già noto, che richiede di recuperare i valori in ordine sequenziale. Esiste quindi un compromesso tra velocità di generazione e velocità di valutazione della probabilità.
