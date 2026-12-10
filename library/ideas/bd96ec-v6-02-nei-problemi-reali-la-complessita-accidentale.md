---
id: bd96ec-v6-02-nei-problemi-reali-la-complessita-accidentale
lang: it
kind: storia
context: Dan Luu, sulla complessità accidentale
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: bd96ec284464
  lang: en
  title: Against essential and accidental complexity
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/essential-complexity/
anchor: I've personally never worked on a non-trivial problem that isn't completely dominated by accidental complexity
anchor_check: exact
quiz:
  q: Nell'esempio di Dan Luu sull'analisi di metriche con Presto, che cosa occupava la maggior parte della sua mente?
  a: Più di cento cose per ciascuno strumento, tra limiti arbitrari, bug e workaround, più i dettagli sui problemi dei dati, mentre la parte concettuale era minima.
deep: "Luu fa notare che, se la domanda si potesse rispondere con una riga di comando su dati locali, quasi tutto il lavoro scomparirebbe. Alcuni compiti esistono solo per un'arbitraria particolarità degli strumenti e non servirebbero affatto senza di essa. Il criterio che propone è quindi pratico: chiedersi quanta della fatica sia dovuta alla domanda e quanta allo strumento."
image_subjects:
  - en:Dan Luu
  - en:Accidental complexity
  - en:Fred Brooks
image_miss: "voce inesistente: en:Dan Luu · voce senza immagine libera: en:No Silver Bullet · en:Fred Brooks: immagine già usata da un'idea della stessa fonte"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-08T13:22:51.073Z
---

# Nei problemi reali la complessità accidentale domina

Nei compiti quotidiani di ingegneria, secondo Dan Luu, quasi tutta la complessità è accidentale, cioè dovuta a strumenti, limiti e stranezze tecniche, non al problema concettuale. Nel suo esempio di analisi di metriche su grande scala, limiti arbitrari del motore di query Presto, bug, workaround e problemi dei dati occupano la mente dell'ingegnere, che per Presto e per ggplot tiene a mente più di cento cose ciascuno. La parte essenziale, cioè la domanda da porre, è così piccola da essere difficile da stimare.
