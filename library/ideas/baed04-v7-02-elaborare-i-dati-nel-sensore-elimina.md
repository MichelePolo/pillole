---
id: baed04-v7-02-elaborare-i-dati-nel-sensore-elimina
lang: it
kind: concetto
context: Hypervision, il sistema del Beijing Institute of Technology
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: baed04c1bbe7
  lang: en
  title: Seeing the invisible with a new approach to real-time hyperspectral imaging
  author: Muneeb Ali
  site: Physics World
  url: https://physicsworld.com/a/seeing-the-invisible-with-a-new-approach-to-real-time-hyperspectral-imaging/
anchor: instead of sending the captured data to a separate computer for processing, the researchers integrated the imaging sensor and a specialized computing chip into the same system.
anchor_check: exact
quiz:
  q: Nel sistema Hypervision, che cosa permette di ricostruire le immagini iperspettrali in tempo reale?
  a: L'integrazione nello stesso apparato del sensore e di un processore dedicato, che evita di trasferire i dati a un computer separato e così elimina i ritardi.
deep: La ricostruzione iperspettrale è il processo con cui algoritmi recuperano da dati grezzi un'immagine dettagliata di colori e riflettanza o emissione degli oggetti. Per questo, in un sistema aereo o su un veicolo, l'analisi in tempo reale non è possibile con una telecamera convenzionale, che deve inviare i dati a un computer esterno.
image_subjects:
  - en:Hyperspectral imaging
  - en:Beijing Institute of Technology
image:
  key: 273c8121a347e826267901a4.webp
  w: 800
  h: 533
  credit: N509FZ
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Main_gate_of_Beijing_Institute_of_Technology_main_campus_(20210523072112).jpg
  article: en:Beijing Institute of Technology
  subject: Ingresso dell'Istituto di tecnologia di Pechino
  subject_by: model
prompt_version: v7
model: claude-sonnet-5-5
created: 2026-12-12T02:20:11.509Z
---

# Elaborare i dati nel sensore elimina il ritardo di trasferimento

Nei sistemi iperspettrali tradizionali la telecamera cattura i dati e li invia a un computer separato, dove una rete neurale ricostruisce l'immagine. Il trasferimento di una grande quantità di dati introduce ritardi, e la ricostruzione richiede molte risorse di calcolo e molto tempo. I ricercatori del Beijing Institute of Technology, con il sistema Hypervision, hanno integrato nello stesso apparato il sensore, HyperspecI, e un processore dedicato, HyperN, che esegue la rete neurale. ==Portare il calcolo accanto al sensore==, con ottimizzazioni di hardware e software, permette di ricostruire le immagini iperspettrali a frequenza video.
