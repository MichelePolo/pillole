---
id: cd59f7-v4-02-l-elbo-e-un-limite-inferiore
lang: it
kind: concetto
topics:
  - ai
  - matematica
subtopics:
  - probabilita-statistica
  - modelli-linguistici
source:
  id: cd59f7ee3fdb
  lang: en
  title: From Autoencoder to Beta-VAE
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-08-12-vae/
anchor: the "lower bound" part in the name comes from the fact that KL divergence is always non-negative
anchor_check: exact
quiz:
  q: Perché minimizzare la funzione di perdita del VAE equivale a massimizzare un limite inferiore?
  a: Perché la perdita è il negativo di un limite inferiore della log-verosimiglianza, e la divergenza KL non è mai negativa, quindi massimizzare il limite spinge verso una buona stima della probabilità dei dati.
image_subjects:
  - en:Evidence lower bound
  - en:Variational autoencoder
image_miss: "voce senza immagine libera: en:Evidence lower bound · en:Variational autoencoder: immagine già usata da un'idea della stessa fonte"
deep: "Dietro la perdita c'è una garanzia precisa: la divergenza KL non scende sotto zero, quindi l'ELBO resta al di sotto della log-verosimiglianza. Abbassare la perdita significa alzare questo limite inferiore, senza calcolare la probabilità esatta. Il modello lavora quindi con una stima per difetto, ma ottimizzabile, della probabilità di generare dati reali."
deep_from: idea
prompt_version: v4
model: claude-haiku-5-5
created: 2026-12-06T08:01:51.277Z
---

# L'ELBO è un limite inferiore alla verosimiglianza

Il VAE non può calcolare direttamente la probabilità dei dati, perché richiederebbe di sommare su tutti i valori possibili della variabile latente. Si introduce quindi una distribuzione approssimata e si ottimizza una funzione di perdita che è il negativo dell'evidence lower bound. Poiché la divergenza KL non è mai negativa, questa quantità sta sempre sotto la log-verosimiglianza dei dati: minimizzare la perdita equivale a massimizzare un limite inferiore della probabilità di generare dati reali.
