---
id: cd59f7-v4-03-il-vae-privilegia-rappresentazioni-disentangled
lang: it
kind: concetto
topics:
  - ai
  - psicologia
subtopics:
  - modelli-linguistici
  - apprendimento-memoria
source:
  id: cd59f7ee3fdb
  lang: en
  title: From Autoencoder to Beta-VAE
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-08-12-vae/
anchor: a higher $\beta$ encourages more efficient latent encoding and further encourages the disentanglement
anchor_check: exact
quiz:
  q: Che effetto ha aumentare il coefficiente β nel β-VAE?
  a: Aumenta il vincolo sul collo di bottiglia latente, favorendo rappresentazioni in cui ogni variabile corrisponde a un fattore indipendente, a costo di una possibile perdita di qualità nella ricostruzione.
image_subjects:
  - en:Variational autoencoder
  - en:Autoencoder
image_miss: "en:Variational autoencoder: immagine già usata da un'idea della stessa fonte · en:Autoencoder: immagine già usata da un'idea della stessa fonte"
deep: "Il coefficiente β agisce come una pressione sulla capacità: più alto è, più la rappresentazione deve essere essenziale. Ne deriva un effetto preciso, cioè variabili che si separano per fattore, come il colore dei capelli o gli occhiali in un volto. Il costo si paga nella ricostruzione, che può diventare meno fedele, quindi la scelta di β è un compromesso tra ordine e dettaglio."
deep_from: idea
prompt_version: v4
model: claude-haiku-5-5
created: 2026-12-06T08:01:51.277Z
---

# Il β-VAE spinge ogni variabile latente verso un solo fattore

Nel β-VAE il termine di divergenza KL viene moltiplicato per un coefficiente β. Con β maggiore di 1 il vincolo sul collo di bottiglia latente si fa più forte e limita la capacità della rappresentazione. Questo spinge ogni variabile latente a rispondere a un solo fattore generativo indipendente, per esempio il colore dei capelli o la presenza di occhiali in un volto. Il prezzo è un possibile compromesso con la qualità della ricostruzione.
