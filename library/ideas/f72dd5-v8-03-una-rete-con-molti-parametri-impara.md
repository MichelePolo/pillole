---
id: f72dd5-v8-03-una-rete-con-molti-parametri-impara
lang: it
kind: dato
context: Moscerini virtuali che «giocano a Doom»
topics:
  - ai
  - biologia
subtopics:
  - neuroscienze
  - modelli-linguistici
source:
  id: f72dd5df20a0
  lang: en
  title: Is our optimism about the fly connectome warranted?
  author: Ben de Bivort
  site: "The Transmitter: Neuroscience News and Perspectives"
  url: https://www.thetransmitter.org/connectomics/is-our-optimism-about-the-fly-connectome-warranted/
anchor: Networks with completely random wiring can do the same.
anchor_check: exact
quiz:
  q: Perché un moscerino virtuale addestrato a giocare a Doom con una rete tarata sul suo connettoma dice poco sulla biologia?
  a: Perché una rete con molti parametri liberi impara il compito anche con cablaggio casuale o di un'altra specie, quindi il merito è dell'addestramento e non del cablaggio.
deep: "Perché una simulazione dica qualcosa sul cervello, i parametri appresi devono essere pochi e vincolati a valori biologicamente plausibili. Questi modelli stanno così in un angolo particolare: molti parametri misurati e pochi liberi, l'opposto dei modelli linguistici, che hanno enormi quantità di parametri appresi."
image_subjects:
  - en:Doom (1993 video game)
  - en:Recurrent neural network
  - en:Backpropagation
image:
  key: 9abb958c66fb1ce306a8f42e.webp
  w: 800
  h: 267
  credit: fdeloche
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Recurrent_neural_network_unfold.svg
  article: it:Rete neurale ricorrente
  subject: Schema di una rete neurale ricorrente
  focus:
    x: 0.81
    y: 0.22
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-15T02:21:04.413Z
---

# Una rete con molti parametri impara con qualsiasi cablaggio

Molte simulazioni di connettomi (mappe dei collegamenti tra neuroni) inizializzano una rete neurale ricorrente, cioè una rete i cui nodi usano come input i propri valori precedenti, con il cablaggio misurato. La collegano a un corpo virtuale tramite un «decoder», che traduce l'attività in movimento, e poi addestrano tutto con la backpropagation, il metodo che regola i parametri. Il problema è che una rete con abbastanza parametri modificabili impara quasi qualsiasi compito, qualunque sia il cablaggio di partenza. Un connettoma di C. elegans (un piccolo verme), con un decoder da 1.000 parametri, ha imparato a camminare come un moscerino, e lo stesso vale per reti con cablaggio casuale. ==Per Ben de Bivort, i video di moscerini che giocano a Doom (sparatutto in prima persona) dicono molto sulla backpropagation e quasi nulla sulla biologia.==
