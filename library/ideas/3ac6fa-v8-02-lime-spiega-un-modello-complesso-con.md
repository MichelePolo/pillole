---
id: 3ac6fa-v8-02-lime-spiega-un-modello-complesso-con
lang: it
kind: metodo
context: LIME, spiegazione locale di Ribeiro, Singh e Guestrin
topics:
  - ai
subtopics:
  - modelli-linguistici
  - sicurezza-allineamento
source:
  id: 3ac6fa09eb0e
  lang: en
  title: How to Explain the Prediction of a Machine Learning Model?
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-08-01-interpretation/
anchor: LIME, short for local interpretable model-agnostic explanation, can approximate a black-box model locally in the neighborhood of the prediction we are interested
anchor_check: exact
quiz:
  q: Come fa LIME a spiegare la previsione di un modello complesso su un singolo input?
  a: Perturba l'input, raccoglie le previsioni del modello sulle varianti e addestra un modello semplice, pesato per vicinanza, che approssima il modello originale solo in quell'intorno.
deep: "Il metodo è agnostico rispetto al modello: non ne richiede i dettagli interni. Il costo è che la spiegazione vale solo vicino al punto esaminato. Weng osserva che l'interpretazione locale dovrebbe essere più facile di quella globale, ma più difficile da mantenere, per via della maledizione della dimensionalità (il numero di casi necessari cresce con le dimensioni)."
image_subjects:
  - en:Local interpretable model-agnostic explanations
  - en:Lilian Weng
image_miss: "voce senza immagine libera: en:Explainable artificial intelligence, e voce senza immagine libera: it:Intelligenza artificiale spiegabile · voce inesistente: en:Lilian Weng"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-15T02:21:04.362Z
---

# LIME spiega un modello complesso con uno semplice locale

LIME (Local Interpretable Model-Agnostic Explanations, proposto da Ribeiro, Singh e Guestrin nel 2016) tratta il modello come una scatola chiusa e ne approssima il comportamento solo nell'intorno di una previsione. Prima converte l'input in una forma interpretabile: per un testo, un vettore che indica quali parole sono presenti; per un'immagine, quali gruppi di pixel simili (super-pixel) lo sono. Poi genera molte versioni perturbate (con alcune parti tolte a caso) dell'input, ottiene la previsione del modello per ciascuna e le pesa in base alla vicinanza all'originale. Su questi campioni addestra un modello semplice, come una regressione lasso (con penalità che azzera i coefficienti meno utili). ==Anche se il modello è complicatissimo, localmente basta una retta a descriverlo.==
