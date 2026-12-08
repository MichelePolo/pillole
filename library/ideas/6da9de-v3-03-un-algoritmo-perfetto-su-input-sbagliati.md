---
id: 6da9de-v3-03-un-algoritmo-perfetto-su-input-sbagliati
lang: it
kind: concetto
topics:
  - tecnologia
  - matematica
subtopics:
  - architettura-software
  - teoria-dei-giochi
source:
  id: 6da9dee34fd1
  lang: en
  title: Neural algorithmic reasoning
  author: Petar Veličković
  site: The Gradient
  url: https://thegradient.pub/neural-algorithmic-reasoning/
anchor: It doesn’t matter if the algorithm is provably correct, if we execute it on the wrong inputs!
anchor_check: exact
quiz:
  q: Perché la correttezza dimostrata di un algoritmo può non bastare in un'applicazione reale?
  a: Perché se l'algoritmo viene eseguito su input sbagliati o semplificati male, il risultato può essere inutile anche se è corretto.
image_subjects:
  - en:Vehicle routing problem
  - en:Shortest path problem
deep: Un algoritmo dimostrato corretto garantisce soltanto che l'operazione sia eseguita bene sull'input che riceve. Se la traduzione dal mondo reale ai dati di ingresso scarta qualcosa, l'errore non compare nella dimostrazione né nel codice, ma nel passaggio precedente. Chi valuta un sistema di instradamento dovrebbe guardare prima come il traffico viene descritto e solo dopo la velocità del calcolo.
deep_from: idea
image:
  key: 8dc3afc5685bc23a4677ab72.webp
  w: 800
  h: 800
  credit: Zootos
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Illustration_of_the_Vehicle_Routing_Problem.svg
  article: en:Vehicle routing problem
  subject: Schema del problema di instradamento dei veicoli
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-08T09:06:54.676Z
---

# Un algoritmo perfetto su input sbagliati resta sbagliato

Un algoritmo classico è corretto dimostrabilmente, ma richiede input precisi, spesso semplificazioni del mondo reale. Quando l'operazione di traduzione dai dati reali all'input dell'algoritmo perde informazioni, il risultato può essere impeccabile e inutile. Nei problemi di instradamento, per esempio, il traffico reale è rumoroso e dinamico. ==La correttezza di un algoritmo non garantisce la correttezza della sua applicazione.== Il problema dell'input è spesso più difficile di quello dell'algoritmo.
