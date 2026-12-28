---
id: a85008-v8-01-media-mediana-e-meta-campo-di
lang: it
kind: concetto
context: Teng Zhang, la r-varianza di un polinomio
topics:
  - matematica
subtopics:
  - probabilita-statistica
source:
  id: a85008435eff
  lang: en
  title: Connecting statistics and complex analysis
  author: "John D. Cook"
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/19/r-variance/
anchor: The value of c that defines the 2-variance is the mean of the data z1, z2, …, zn.
anchor_check: exact
quiz:
  q: "Se la distanza dai dati si misura sommando gli scarti in valore assoluto, quale valore è il più vicino a tutti?"
  a: "La mediana."
deep: "Se i dati sono numeri complessi, cioè punti del piano, con la norma 2 il centro resta la media. Con la norma 1 diventa la mediana geometrica, il punto che rende minima la somma delle distanze; con la norma infinito è il centro del cerchio più piccolo che contiene tutti i punti."
image_subjects:
  - it:Media (statistica)
  - it:Mediana (statistica)
  - it:Deviazione standard
image_miss: "immagine troppo piccola (212 px): Moda.jpg · immagine troppo piccola (212 px): Moda.jpg · immagine troppo piccola (225 px): Standard_deviation_illustration.gif"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-26T02:20:16.047Z
---

# Media, mediana e punto medio nascono dalla stessa ricerca del minimo

Dati alcuni numeri, si può cercare il valore più vicino a tutti, ma il risultato dipende da come si misura la distanza. Se si sommano i quadrati degli scarti (norma 2) è la media, se si sommano gli scarti in valore assoluto (norma 1) è la mediana, se conta solo lo scarto più grande (norma infinito) è il punto medio tra massimo e minimo. La distanza minima che resta misura la dispersione: con la norma 2 è proporzionale alla deviazione standard, con la norma infinito è metà dell'intervallo tra massimo e minimo. ==Indici di centro e di dispersione diversi nascono così dalla stessa minimizzazione.== Nell'articolo di Teng Zhang questa distanza minima, calcolata sugli zeri di un polinomio, si chiama r-varianza.
