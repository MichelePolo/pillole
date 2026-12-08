---
id: ebc737-v5-02-il-gradiente-si-calcola-senza-derivare
lang: it
kind: concetto
context: Il teorema del gradiente di politica
topics:
  - ai
  - matematica
subtopics:
  - agenti
  - probabilita-statistica
source:
  id: ebc73787cbe5
  lang: en
  title: Policy Gradient Algorithms
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-04-08-policy-gradient/
anchor: It provides a nice reformation of the derivative of the objective function to not involve the derivative of the state distribution
anchor_check: exact
quiz:
  q: Perché il teorema del gradiente di politica è utile quando l'ambiente è sconosciuto?
  a: Perché il gradiente non richiede la derivata della distribuzione degli stati, che dipenderebbe dall'ambiente ignoto.
warnings:
  - occhiello di 9 parole (avviso oltre 8)
image_subjects:
  - en:Richard S. Sutton
  - en:Reinforcement learning
deep: Senza il teorema, per calcolare il gradiente bisognerebbe modellare come il cambiamento della politica altera gli stati visitati, cosa spesso impossibile con un ambiente ignoto. Con il risultato, il gradiente diventa una media pesata di Q per il gradiente del logaritmo della politica. Ne segue che il problema, da intrattabile, diventa stimabile, ed è questo a rendere praticabili quasi tutti gli algoritmi successivi.
deep_from: idea
image:
  key: b63a847c17cf4f5751358daf.webp
  w: 800
  h: 811
  credit: Xuthoria
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:SD_2025_-_Richard_Sutton_01_(cropped).jpg
  article: en:Richard S. Sutton
  focus:
    x: 0.47
    y: 0.47
  subject: Richard S. Sutton
  subject_by: model
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-07T11:41:55.076Z
---

# Il gradiente si calcola senza derivare la distribuzione degli stati

Il teorema del gradiente di politica mostra che la derivata del rendimento atteso si può riscrivere senza conoscere come un aggiornamento della politica cambia la distribuzione degli stati visitati, che di solito dipende da un ambiente ignoto. Il gradiente diventa una media, pesata sulla distribuzione degli stati, di Q per il gradiente del logaritmo della politica. È questo risultato a rendere praticabili quasi tutti gli algoritmi successivi.
