---
id: 85dacf-v6-02-buffer-troppo-piccoli-o-troppo-grandi
lang: it
kind: dato
context: Dan Luu, sulla configurazione dei buffer JVM
topics:
  - tecnologia
subtopics:
  - infrastrutture
source:
  id: 85dacff3090a
  lang: en
  title: A simple way to get more value from metrics
  site: danluu.com
  url: https://danluu.com/metrics-analytics/
anchor: The buffer was too small, resulting in poor performance, sometimes catastrophically poor when under high load.
anchor_check: exact
quiz:
  q: Perché un buffer di dimensione fissa, come il survivor space della JVM, può sbagliare in entrambe le direzioni?
  a: Se è troppo piccolo peggiorano le prestazioni, soprattutto sotto carico; se è troppo grande si spreca memoria, quindi denaro.
deep: Nel caso descritto, un percentile alto di utilizzo del survivor space indica un sottodimensionamento, mentre un percentile molto basso sotto carico di picco indica un sovradimensionamento. In un caso la RAM sprecata da un solo servizio bastava a pagare lo stipendio dell'autore per un decennio. Lo stesso schema di query si applica a utilizzo di memoria, CPU e frequenza della GC.
image_subjects:
  - en:Java virtual machine
  - en:Garbage collection (computer science)
image:
  key: dbeaf9c4b2d55b944c7c65fe.webp
  w: 800
  h: 485
  credit: Michelle Ridomi
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:JvmSpec7.png
  article: en:Java virtual machine
  subject: Specifica della Java Virtual Machine
  bg: "#ffffff"
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T18:19:23.751Z
---

# Buffer troppo piccoli o troppo grandi costano sempre

Nei grandi servizi della JVM di Twitter, il survivor space è un buffer di dimensione fissa, e può essere sbagliato in due direzioni. Se è troppo piccolo, le prestazioni peggiorano, a volte in modo catastrofico sotto carico. Se è troppo grande, la memoria viene sprecata, e quindi denaro. Dan Luu nota che lo stesso problema vale per molti altri parametri di configurazione, e che è possibile individuarlo confrontando i dati di tutti i servizi invece di controllarne uno alla volta.
