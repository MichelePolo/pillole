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
  author: John
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/19/r-variance/
anchor: The value of c that defines the 2-variance is the mean of the data z1, z2, …, zn.
anchor_check: exact
quiz:
  q: Nella r-varianza degli zeri di un polinomio, che cosa cambia scegliendo r = 1 invece di r = 2 nel caso reale?
  a: Il valore costante che minimizza la distanza dai dati diventa la mediana invece della media, e la misura di dispersione è lo scarto assoluto medio dalla mediana.
deep: "La fonte precisa che la mediana è un minimizzatore della norma 1, ma può non essere l'unico: quando il numero di dati è pari, per esempio, più valori di c possono dare la stessa distanza minima. La definizione vale per r tra 0 e infinito, con una formula a parte per r = ∞."
warnings:
  - titolo di 12 parole (avviso oltre 10)
  - corpo di 121 parole (60-120)
image_subjects:
  - it:Media (statistica)
  - it:Mediana (statistica)
  - it:Deviazione standard
image_miss: "immagine troppo piccola (212 px): Moda.jpg · immagine troppo piccola (212 px): Moda.jpg · immagine troppo piccola (225 px): Standard_deviation_illustration.gif"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-26T02:20:16.047Z
---

# Media, mediana e metà campo di variazione sono casi di un'unica misura

Nel caso reale la r-varianza degli zeri di un polinomio (i valori che annullano il polinomio) è la distanza minima, misurata con la norma r (somma delle differenze assolute elevate a r, poi radice r-esima), tra il vettore dei dati (z1, …, zn) e un vettore costante (c, …, c). Il valore di c che realizza il minimo cambia con r. Per r = 2 è la media, e la 2-varianza è proporzionale alla deviazione standard (la radice della media dei quadrati degli scarti dalla media). Per r = 1 è la mediana, e la 1-varianza è lo scarto assoluto medio dalla mediana. Per r = ∞ è il punto medio tra massimo e minimo, e la ∞-varianza è metà del campo di variazione, cioè della differenza tra il valore più grande e il più piccolo. ==Indici di centro e di dispersione diversi nascono dalla stessa minimizzazione.==
