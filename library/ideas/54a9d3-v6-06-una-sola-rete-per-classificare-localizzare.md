---
id: 54a9d3-v6-06-una-sola-rete-per-classificare-localizzare
lang: it
kind: storia
context: OverFeat, il modello integrato del 2013
topics:
  - ai
subtopics:
  - altro
source:
  id: 54a9d3380f68
  lang: en
  title: "Object Detection for Dummies Part 2: CNN, DPM and Overfeat"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-12-15-object-recognition-part-2/
anchor: Overfeat [paper][code] is a pioneer model of integrating the object detection
anchor_check: exact
quiz:
  q: In che modo OverFeat usa la stessa rete per classificare e localizzare gli oggetti?
  a: Classifica l'immagine con una finestra scorrevole e predice i riquadri con un regressore addestrato sugli stessi strati convoluzionali.
deep: Il regressore predice quattro valori, i bordi sinistro, destro, superiore e inferiore del riquadro, ed è specifico per ciascuna classe. Riusare gli stessi strati per tutti e tre i compiti riduce il costo di calcolo rispetto a sistemi separati. L'architettura è molto simile ad AlexNet, quindi il contributo sta soprattutto nell'integrazione dei compiti.
warnings:
  - corpo di 57 parole (60-120)
image_subjects:
  - en:OverFeat
  - en:Object detection
image_miss: "voce inesistente: en:OverFeat · en:Object detection: immagine già usata da un'idea della stessa fonte"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T08:22:36.416Z
---

# Una sola rete per classificare, localizzare e rilevare

OverFeat è stato tra i primi modelli a integrare classificazione, localizzazione e rilevamento in un'unica rete convoluzionale. Classifica l'immagine in molte posizioni e scale con una finestra scorrevole, e prevede i riquadri dell'oggetto con un regressore addestrato sugli stessi strati convoluzionali. Infine unisce i riquadri che si sovrappongono e hanno alta confidenza di riferirsi allo stesso oggetto.
