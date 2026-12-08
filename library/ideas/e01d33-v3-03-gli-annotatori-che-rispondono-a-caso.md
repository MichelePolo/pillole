---
id: e01d33-v3-03-gli-annotatori-che-rispondono-a-caso
lang: it
kind: metodo
topics:
  - ai
  - economia
subtopics:
  - ai-e-lavoro
  - teoria-dei-giochi
source:
  id: e01d339bfba6
  lang: en
  title: Thinking about High-Quality Human Data
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2024-02-05-human-data-quality/
anchor: some annotators may behave as “spammers” to optimize the volume of tasks completed for higher pay
anchor_check: exact
quiz:
  q: Come si può ridurre l'influenza degli annotatori che rispondono a caso?
  a: Assegnando meno peso alle loro risposte, in base al loro accordo con esperti o con gli altri annotatori.
image_subjects:
  - en:Crowdsourcing
  - it:Crowdsourcing
  - en:Amazon Mechanical Turk
deep: Quando il compenso cresce con il numero di compiti completati, rispondere a caso diventa un modo razionale per guadagnare di più, e a rimetterci è la qualità del dataset. Per individuarli si possono confrontare le risposte con esempi verificati da esperti, oppure misurare quanto ciascuno concorda con gli altri. Il modello MACE stima la probabilità che un annotatore faccia spam, cioè risponda a caso, offrendo un criterio per pesare i contributi.
deep_from: idea
image:
  key: 93ebfcb5e033b018b9db3058.webp
  w: 800
  h: 778
  credit: Testbirds GmbH
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Crowdtesting.jpg
  article: en:Crowdsourcing
  focus:
    x: 0.43
    y: 0.38
  subject: Schema di crowdtesting
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-05T09:37:00.784Z
---

# Gli annotatori che rispondono a caso vanno individuati

Quando la paga dipende dal numero di compiti completati, alcuni annotatori producono risposte casuali per guadagnare di più. Per contrastarli si possono pesare i contributi in base all'accordo con un insieme di esempi verificati da esperti, oppure in base all'accordo con il resto dei partecipanti. Il modello MACE stima la probabilità che ciascun annotatore stia facendo lo spam, cioè risponda a caso.
