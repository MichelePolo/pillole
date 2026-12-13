---
id: 7d0007-v8-03-gli-eeg-sintetici-separano-alzheimer-e
lang: it
kind: metodo
context: Harihar Rengan, Alzheimer e depressione nell'EEG
topics:
  - biologia
  - ai
subtopics:
  - neuroscienze
  - altro
source:
  id: 7d0007210ba9
  lang: en
  title: "From high-school project to clinical design: screening for Alzheimer's disease"
  author: Tami Freeman
  site: Physics World
  url: https://physicsworld.com/a/from-high-school-project-to-clinical-design-screening-for-alzheimers-disease/
anchor: created synthetic EEGs by adding a random level of Alzheimer’s using existing priors
anchor_check: exact
quiz:
  q: Come hanno addestrato il modello EEG di AlziDetect a distinguere l'Alzheimer dalla depressione, pur con pochi dati specifici sulla malattia?
  a: Hanno preso EEG di persone sane e hanno aggiunto un livello casuale di Alzheimer in base alle differenze note in letteratura, creando EEG sintetici su cui addestrare il modello.
deep: Il ripiego sui dati sintetici nasce dalla scarsità di EEG specifici di Alzheimer. Il gruppo aveva notato in letteratura una lacuna proprio sulle differenze tra Alzheimer e depressione. Il metodo, ammettono, non è accurato al 100 per cento; l'EEG costa però molto meno di una risonanza o di una PET (tomografia a emissione di positroni).
image_subjects:
  - en:Electroencephalography
  - en:Depression (mood)
image:
  key: 814f565733eba519a8c22547.webp
  w: 800
  h: 850
  credit: wellcomeimages.org
  license: CC BY 4.0
  page: https://commons.wikimedia.org/wiki/File:A_man_diagnosed_as_suffering_from_melancholia_with_strong_su_Wellcome_L0026693.jpg
  article: en:Depression (mood)
  subject: Uomo affetto da melanconia
  focus:
    x: 0.48
    y: 0.26
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-13T02:20:19.395Z
---

# EEG sintetici per distinguere Alzheimer e depressione

Un tracciato EEG (elettroencefalogramma, registrazione dell'attività elettrica del cervello) mescola molti fattori: un'anomalia può dipendere dall'Alzheimer, ma anche da depressione o da una giornata di tristezza, e il cervello è troppo complesso per separarli in una singola persona. Per addestrare un modello a distinguerli, Harihar Rengan e gli altri fondatori di AlziDetect, start-up nata da un progetto di studenti delle superiori, sono partiti dal dataset SEED, con EEG di persone sane che guardano video pensati per suscitare emozioni. Hanno poi creato EEG sintetici aggiungendo un livello casuale di Alzheimer, in base alle differenze descritte in letteratura. Su questi dati sintetici, su cui hanno poi addestrato il modello, l'Alzheimer risulta avere un picco in una regione e la depressione in un'altra: un risultato ottenuto su dati costruiti a partire dalla letteratura, non su pazienti con Alzheimer.
