---
id: 9dc881-v3-03-ispezionare-cosa-guarda-il-modello-aiuta
lang: it
kind: metodo
topics:
  - ai
subtopics:
  - sicurezza-allineamento
source:
  id: 9dc881aa2545
  lang: en
  title: Why Doesn’t My Model Work?
  author: Michael Lones
  site: The Gradient
  url: https://thegradient.pub/why-doesnt-my-model-work/
anchor: An easier approach is just to look at your model, and see what information it’s using to make its decisions
anchor_check: exact
quiz:
  q: Perché, secondo l'autore, osservare su cosa si concentra il modello è utile?
  a: Perché permette di individuare se il modello basa le decisioni su dettagli irrilevanti, come lo sfondo, e quindi di prevederne la scarsa generalizzazione.
warnings:
  - corpo di 58 parole (60-120)
image_subjects:
  - en:Saliency map
  - en:Explainable artificial intelligence
deep: "Un'accuratezza alta può nascondere una scorciatoia: la rete potrebbe riconoscere uno sfondo tipico invece dell'oggetto da individuare. Esaminare le zone che la rete considera rilevanti serve a vedere questo errore prima che produca decisioni sbagliate fuori dal campione di prova. È un controllo che può costare meno dell'addestramento avversariale, e che dice qualcosa sulla capacità del modello di reggere condizioni nuove."
deep_from: idea
image:
  key: 9447e3b9fdd44c80b62de177.webp
  w: 800
  h: 300
  credit: Mariusthart
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Saliencymap_example.jpg
  article: en:Saliency map
  subject: Mappa di salienza di Marburg
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-07T08:54:21.408Z
---

# Ispezionare cosa guarda il modello aiuta a scoprire i fallimenti

Invece di affidarsi solo ai numeri, conviene verificare quali informazioni il modello usa davvero per decidere. Le tecniche di spiegabilità, come le mappe di salienza, possono mostrare se la rete si concentra sullo sfondo anziché sull'oggetto di interesse. Secondo l'autore, questo controllo è spesso più economico dell'addestramento avversariale e permette di capire in anticipo se il modello generalizzerà.
