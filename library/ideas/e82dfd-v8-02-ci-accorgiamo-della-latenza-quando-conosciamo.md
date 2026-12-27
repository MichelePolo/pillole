---
id: e82dfd-v8-02-ci-accorgiamo-della-latenza-quando-conosciamo
lang: it
kind: concetto
context: "Tablet e visori VR: soglie di latenza"
topics:
  - psicologia
  - tecnologia
subtopics:
  - bias-cognitivi
  - altro
source:
  id: e82dfd989ec5
  lang: en
  title: Terminal latency
  site: danluu.com
  url: https://danluu.com/term-latency/
anchor: But input-to-display latency is so bad for every application that most people just expect terrible latency.
anchor_check: exact
quiz:
  q: Nella teoria di Dan Luu, perché la latenza di stilo e visori VR dà più fastidio di quella di tastiera e mouse?
  a: Perché per tablet e VR esiste un riferimento a latenza minima (carta e penna, girare la testa), mentre le applicazioni sono tutte lente e ci si abitua a ritardi alti.
deep: "Luu scarta l'ipotesi che tastiera e mouse siano diversi dal tablet in modo da rendere la latenza meno percepibile. La trova poco plausibile: quando usa un terminale remoto che aggiunge decine di millisecondi, la scrittura gli sembra palesemente lenta. Aggiunge che nei test A/B (confronti tra due versioni) sulla latenza aggiuntiva le persone la notano, anche negli intervalli di cui parla l'articolo."
image_subjects:
  - en:Virtual reality headset
  - en:Tablet computer
image:
  key: 3e112facf9d18011a616d5d2.webp
  w: 800
  h: 533
  credit: Collision Conf
  license: CC BY 2.0
  page: https://commons.wikimedia.org/wiki/File:Collision_2024_-_VR5_3671_(53804364983).jpg
  article: en:Virtual reality headset
  subject: Visore per realtà virtuale
  focus:
    x: 0.43
    y: 0.31
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-27T02:20:21.231Z
---

# Ci accorgiamo della latenza quando conosciamo l'alternativa

Nella demo di Microsoft Research del 2012, un dispositivo simulava latenze arbitrarie su un tablet: a 100 ms, tipica dei tablet di consumo, l'esperienza è pessima; a 10 ms il ritardo si nota ma è accettabile; sotto 1 ms è buona come carta e penna. Con i visori VR (caschi per la realtà virtuale) 20 ms vanno bene, 50 ms sembrano lenti e 150 ms sono insopportabili. Dan Luu spiega perché non ci si lamenta altrettanto di tastiera e mouse: per tablet e VR conosciamo un riferimento a bassissima latenza, cioè la penna su carta e il girare la testa senza visore. Con le applicazioni, invece, quasi tutte hanno latenza alta, e ci aspettiamo quindi ritardi pessimi.
