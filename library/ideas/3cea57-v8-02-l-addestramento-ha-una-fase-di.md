---
id: 3cea57-v8-02-l-addestramento-ha-una-fase-di
lang: it
kind: concetto
context: Tishby e Shwartz-Ziv, le due fasi dell'addestramento
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 3cea57e75b80
  lang: en
  title: Anatomize Deep Learning with Information Theory
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-09-28-information-bottleneck/
anchor: Tishby believes that “the most important part of learning is actually forgetting”.
anchor_check: exact
quiz:
  q: Nella teoria di Tishby sull'addestramento delle reti profonde, che cosa accade nella seconda fase?
  a: Gli strati nascosti comprimono la rappresentazione dell'input, dimenticando i dettagli irrilevanti per la previsione.
deep: "Le simulazioni non usavano regolarizzazione, cioè tecniche che frenano l'adattamento eccessivo ai dati. Le due fasi si vedono anche nei gradienti, le correzioni che aggiornano i pesi della rete: nelle prime epoche, i primi passaggi completi sui dati, la loro media è circa mille volte la loro deviazione standard. Poi l'errore si stabilizza e i gradienti diventano molto più rumorosi, tanto più quanto lo strato è lontano dall'uscita, perché il rumore si amplifica mentre le correzioni risalgono dall'uscita verso l'ingresso."
image_subjects:
  - en:Information bottleneck method
  - en:Naftali Tishby
  - en:Deep learning
image:
  key: ee36293c37af23172d84b33e.webp
  w: 800
  h: 1068
  credit: Prof. Naftali Tishbi
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Tali_Tishbi_2008.jpg
  article: en:Naftali Tishby
  subject: Naftali Tishby
  focus:
    x: 0.46
    y: 0.47
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-13T02:20:19.346Z
---

# Per Tishby l'addestramento prima apprende, poi comprime

Secondo Naftali Tishby e Ravid Shwartz-Ziv, l'addestramento di una rete neurale profonda attraversa due fasi. Nella prima la rete impara a rappresentare i dati in ingresso e a ridurre l'errore di generalizzazione, cioè l'errore su dati mai visti. Nella seconda gli strati nascosti, quelli tra ingresso e uscita, comprimono la rappresentazione dell'input e dimenticano i dettagli irrilevanti. Nelle loro simulazioni, se si segna ogni strato come un punto su un piano secondo quanto rivela dell'input e dell'etichetta (la risposta corretta), si vede che la compressione compare dopo che l'errore di generalizzazione è diventato molto piccolo. Per Tishby ==la parte più importante dell'apprendimento è in realtà dimenticare==.
