---
id: 9bdf9e-v8-02-l-algoritmo-di-shor-colpisce-chiavi
lang: it
kind: concetto
context: L'algoritmo di Shor (1994)
topics:
  - tecnologia
  - fisica
subtopics:
  - privacy-sicurezza
  - meccanica-quantistica
source:
  id: 9bdf9ec13a03
  lang: it
  title: Crittografia, intelligenza artificiale e computer quantistici
  author: Rocco De Nicola
  site: Scienza in rete
  url: https://www.scienzainrete.it/articoli/crittografia-intelligenza-artificiale-computer-quantistici/
anchor: Il problema riguarda dunque lo scambio di chiavi e le firme digitali, non la cifratura simmetrica.
anchor_check: exact
quiz:
  q: Quali parti della crittografia mette in pericolo l'algoritmo di Shor e quali no?
  a: Mette in pericolo lo scambio di chiavi e le firme digitali, cioè i sistemi a chiave pubblica; la cifratura simmetrica e le funzioni hash non sono vulnerabili, e contro Grover bastano chiavi più lunghe.
deep: "L'algoritmo riconduce entrambi i problemi alla ricerca del periodo di una funzione e usa l'interferenza tra le componenti di una sovrapposizione di stati per far emergere gli esiti che lo rivelano. Le conseguenze dipendono dalla chiave: con quella di decifratura si leggono i messaggi, con quella di firma si producono firme accettate come valide, e se cede lo scambio di chiavi si risale alla chiave simmetrica e al contenuto."
image_subjects:
  - en:Shor's algorithm
  - en:Peter Shor
  - en:Quantum computing
image:
  key: d26b45762796c778be216006.webp
  w: 759
  h: 977
  credit: International Centre for Theoretical Physics
  license: CC BY 3.0
  page: https://commons.wikimedia.org/wiki/File:Peter_Shor_2017_Dirac_Medal_Award_Ceremony.png
  article: en:Peter Shor
  subject: Peter Shor
  focus:
    x: 0.59
    y: 0.19
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-14T02:21:04.598Z
---

# L'algoritmo di Shor colpisce chiavi pubbliche e firme

Nel 1994 Peter Shor dimostrò che un computer quantistico potrebbe risolvere sia la fattorizzazione sia il logaritmo discreto con un numero di passi che cresce in modo polinomiale con il numero di bit, molto più lentamente che con i metodi classici. Il bersaglio sono quindi i sistemi a chiave pubblica, in cui ogni utente ha una chiave pubblica e una privata: lo scambio di chiavi e le firme digitali. La cifratura simmetrica, con una sola chiave condivisa, e le funzioni hash, che trasformano un dato in un'impronta di lunghezza fissa, non sono vulnerabili a Shor. L'algoritmo di Grover accelera la ricerca per tentativi, ma ==basta usare chiavi più lunghe==: AES con chiavi da 256 bit conserva un ampio margine.
