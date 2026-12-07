---
id: cd59f7-v4-01-il-riparametrizzazione-rende-addestrabile-il-campionamento
lang: it
kind: metodo
topics:
  - ai
  - matematica
subtopics:
  - modelli-linguistici
  - probabilita-statistica
source:
  id: cd59f7ee3fdb
  lang: en
  title: From Autoencoder to Beta-VAE
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-08-12-vae/
anchor: express the random variable z as a deterministic variable
anchor_check: missing
quiz:
  q: Perché la riparametrizzazione è necessaria per addestrare un VAE con il gradiente?
  a: Perché il campionamento è stocastico e non permette di propagare il gradiente; spostando la casualità in una variabile ausiliaria, il campionamento diventa una funzione deterministica dei parametri.
image_subjects:
  - en:Reparameterization trick
  - en:Variational autoencoder
deep: "Senza questo spostamento, il gradiente si fermerebbe davanti al campionamento e la rete non saprebbe in quale direzione correggere media e varianza. Isolare il rumore fuori dal percorso di calcolo lascia la parte deterministica derivabile, quindi ottimizzabile. Il metodo, come si nota, non è legato alla sola gaussiana: cambia la distribuzione, non la logica del trucco."
deep_from: idea
image:
  key: 53f902c403c45e809b63b9d0.webp
  w: 800
  h: 345
  credit: EugenioTL
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:VAE_Basic.png
  article: en:Variational autoencoder
  bg: "#ffffff"
  subject: Schema di autoencoder variazionale
  subject_by: model
prompt_version: v4
model: claude-haiku-5-5
created: 2026-12-06T08:01:51.276Z
---

# La riparametrizzazione rende addestrabile il campionamento casuale

Campionare un valore da una distribuzione è un processo casuale, quindi il gradiente non può attraversarlo. Il trucco della riparametrizzazione ==sposta la casualità in una variabile ausiliaria indipendente==: z viene calcolato come media più deviazione standard moltiplicata per un rumore gaussiano standard. In questo modo la rete impara media e varianza con la discesa del gradiente, mentre la casualità resta confinata nel rumore. Il metodo vale anche per distribuzioni diverse dalla gaussiana.
