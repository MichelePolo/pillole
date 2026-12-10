---
id: 674676-v6-01-un-benchmark-molto-usato-finisce-per
lang: it
kind: concetto
context: Benchmark di processori e schede grafiche
topics:
  - tecnologia
subtopics:
  - altro
source:
  id: 674676bf321e
  lang: en
  title: How do cars do in out-of-sample crash testing?
  site: danluu.com
  url: https://danluu.com/car-safety/
anchor: Any time you have a benchmark that gets taken seriously, some people will start gaming the benchmark.
anchor_check: exact
quiz:
  q: Nel caso dei benchmark di processori e schede grafiche, perché può convenire ottimizzare il punteggio invece del prodotto?
  a: Perché barare sul test costa molto meno che migliorare davvero il prodotto, quindi il ritorno dell'operazione è più alto.
deep: "Il meccanismo è economico: barare sul test costa meno che migliorare il prodotto, quindi l'incentivo esiste ogni volta che un numero conta per le vendite. Il controllo pratico è rieseguire il test cambiando leggermente le condizioni. Se il risultato crolla con piccole variazioni, il dato misura il test più che la realtà."
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T14:47:25.725Z
---

# Un benchmark molto usato finisce per essere aggirato

Quando un benchmark viene preso sul serio, chi produce il sistema ha un incentivo a ottimizzare il punteggio del test invece del prodotto. Ottimizzare il numero costa spesso molto meno che migliorare davvero il prodotto, quindi il rischio è concreto. La fonte ricorda il caso di Sun, che con una modifica del compilatore riscrisse il kernel di un sotto-benchmark di SPECfp e ottenne un guadagno enorme su quel test. Anche alcuni produttori di schede grafiche hanno inserito nei driver codice che riconosceva il benchmark e abbassava la qualità dell'immagine per ottenere punteggi più alti. ==Un punteggio, da solo, non dice quanto il sistema sia davvero buono.==
