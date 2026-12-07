---
id: f5a8a3-v3-02-le-decisioni-fuori-distribuzione-richiedono-giudizio
lang: it
kind: concetto
topics:
  - ai
subtopics:
  - agenti
  - modelli-linguistici
source:
  id: f5a8a3aaa7bf
  lang: en
  title: There's no point at which turning your brain off will work
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/brain-off/
anchor: A place where it's more obvious you need to make decisions is when the agent runs into something that's out of distribution.
anchor_check: exact
quiz:
  q: Perché un agente LLM può comportarsi male davanti a un problema fuori distribuzione?
  a: Perché le sue risposte si basano su ciò che ha visto in addestramento; davanti a situazioni insolite può dare spiegazioni plausibili ma errate, mentre una persona ragionevole ragiona meglio.
image_subjects:
  - en:Out-of-distribution generalization
  - it:Gioco da tavolo
deep: "Quando un problema somiglia poco a ciò su cui un sistema è stato addestrato, la risposta può suonare convincente pur essendo sbagliata, e chi conosce la materia se ne accorge subito. Ne segue che la fiducia nell'output non va lasciata al sistema: bisogna riconoscere il momento in cui il caso esce dal perimetro noto. Chi ragiona con attenzione, anche senza esperienza diretta, tende invece a fermarsi e a verificare."
deep_from: idea
image:
  key: 38e74745f19f2419d1d83701.webp
  w: 800
  h: 554
  credit: Helgi Halldórsson from Reykjavík, Iceland
  license: CC BY-SA 2.0
  page: https://commons.wikimedia.org/wiki/File:Games_%26_Puzzles_(6038332050).jpg
  article: it:Gioco da tavolo
  subject: Negozio di giochi Spilavinir
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-05T07:14:27.509Z
---

# Le decisioni fuori distribuzione richiedono giudizio umano

Gli agenti falliscono quando incontrano problemi insoliti rispetto ai dati di addestramento, come giochi da tavolo moderni poco diffusi. In questi casi forniscono spiegazioni che suonano plausibili ma sono sbagliate per chi conosce davvero il gioco. Un essere umano ragionevole, anche senza esperienza precedente, può muoversi meglio. Per ottenere buoni risultati oggi bisogna riconoscere questi casi e gestirli a mano.
