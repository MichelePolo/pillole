---
id: 4ceb83-v3-03-calibrare-a-mano-il-simulatore-e
lang: it
kind: concetto
topics:
  - tecnologia
subtopics:
  - infrastrutture
source:
  id: 4ceb83900555
  lang: en
  title: Domain Randomization for Sim2Real Transfer
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2019-05-05-domain-randomization/
anchor: Unfortunately, calibration is expensive.
anchor_check: exact
quiz:
  q: Perché la calibrazione accurata del simulatore non basta a garantire il trasferimento alla realtà?
  a: Perché è costosa e i parametri fisici della macchina variano nel tempo per temperatura, usura e altri fattori.
image_subjects:
  - en:System identification
  - en:Simulation
  - en:Calibration
deep: Il simulatore fedele richiede una taratura che non si esaurisce con il primo lavoro. I parametri fisici di una stessa macchina si spostano con temperatura, umidità, posizionamento e usura, quindi un modello calibrato oggi può risultare impreciso domani. La conseguenza è che l'accuratezza della simulazione va rinnovata nel tempo, e questo rende il metodo più oneroso di quanto appaia a prima vista.
deep_from: idea
image:
  key: 256abaaab847890dd2a61a32.webp
  w: 800
  h: 574
  credit: U.S. Army photo by Spc. Jennifer McFadden
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Vehicle_simulator.jpg
  article: it:Simulazione
  subject: Simulatore di guida per veicoli pesanti
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-27T10:59:26.997Z
---

# Calibrare a mano il simulatore è costoso e fragile

L'identificazione di sistema costruisce un modello matematico del sistema fisico, cioè il simulatore, tramite una calibrazione accurata. L'autrice sottolinea che questa calibrazione è costosa e che i parametri fisici di una stessa macchina cambiano nel tempo con temperatura, umidità, posizionamento e usura. Per questo, rendere il simulatore fedele alla realtà richiede un lavoro continuo che non regge bene al cambiamento.
