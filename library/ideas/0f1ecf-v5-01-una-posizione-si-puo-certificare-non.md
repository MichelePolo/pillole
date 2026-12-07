---
id: 0f1ecf-v5-01-una-posizione-si-puo-certificare-non
lang: it
kind: metodo
context: Verifica quantistica della posizione al NIST
topics:
  - tecnologia
  - fisica
subtopics:
  - privacy-sicurezza
  - meccanica-quantistica
source:
  id: 0f1ecf572eac
  lang: en
  title: Quantum position verification could help outwit hackers
  author: Isabelle Dumé
  site: Physics World
  url: https://physicsworld.com/a/quantum-position-verification-could-help-outwit-hackers/
anchor: the problem with all these classical methods is that such signals can, in principle, be spoofed
anchor_check: exact
quiz:
  q: Nel protocollo di verifica quantistica della posizione sviluppato al NIST, perché i segnali dei metodi classici come radar e lidar non bastano a garantire dove si trova un interlocutore?
  a: Perché i segnali classici possono essere intercettati e manipolati per sembrare provenire da un altro luogo, mentre il protocollo usa fotoni entangled e tempi di andata e ritorno per certificare la posizione.
image_subjects:
  - en:National Institute of Standards and Technology
  - en:Quantum entanglement
image:
  key: 11ec43103fcbd9ca6c2d07b1.webp
  w: 701
  h: 440
  credit: Gail Porter
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:NIST_AML_building.jpg
  article: it:National Institute of Standards and Technology
  subject: National Institute of Standards and Technology
deep: "La differenza rispetto a una semplice dichiarazione sta nel fatto che la posizione non si accetta sulla parola: il soggetto deve superare un controllo che lega tempi e correlazioni. Se il tempo di andata e ritorno non torna, o se le correlazioni non violano la disuguaglianza, la prova cade. La fiducia si sposta così dal soggetto ai bit casuali e alle leggi della fisica quantistica, che un segnale ingannevole non può falsificare."
deep_from: idea
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-06T10:31:02.500Z
---

# Una posizione si può certificare, non solo dichiarare

Un segnale radar, lidar o di eco può essere intercettato e manipolato per sembrare arrivato da un altro luogo. Lo studio del NIST, guidato dal fisico Krister Shalm, propone un'alternativa: due stazioni fidate, distanti 195 metri, inviano bit casuali a un soggetto di cui non si fidano e che dichiara di trovarsi tra loro. Una stazione gli manda anche un fotone entangled con uno che tiene per sé: il soggetto lo misura in base ai bit ricevuti e restituisce il risultato. Se le correlazioni violano una disuguaglianza di Bell e il tempo di andata e ritorno è coerente, le stazioni possono stabilire dove si trova davvero. ==La posizione diventa così verificabile==, non soltanto dichiarata.
