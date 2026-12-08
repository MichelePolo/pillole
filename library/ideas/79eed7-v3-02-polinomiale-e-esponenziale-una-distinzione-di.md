---
id: 79eed7-v3-02-polinomiale-e-esponenziale-una-distinzione-di
lang: it
kind: concetto
topics:
  - matematica
  - tecnologia
subtopics:
  - probabilita-statistica
  - architettura-software
source:
  id: 79eed7982051
  lang: it
  title: L'Exponential Time Hypothesis è falsa - Maddmaths!
  author: AILAxMaddMaths!
  site: maddmaths.simai.eu
  url: https://maddmaths.simai.eu/ailaxmaddmaths/lexponential-time-hypothesis-e-falsa/
anchor: quello polinomiale sarà più veloce, indipendentemente dai valori di c e a
anchor_check: near
quiz:
  q: Perché un algoritmo polinomiale batte sempre uno esponenziale per input grandi?
  a: Perché la crescita esponenziale supera qualunque crescita polinomiale quando n diventa grande, indipendentemente dalle costanti in gioco.
image_subjects:
  - it:Complessità computazionale
  - en:Computational complexity theory
image_miss: "voce senza immagine libera: it:Teoria della complessità computazionale, e voce senza immagine libera: en:Computational complexity theory · voce senza immagine libera: en:Computational complexity theory, e voce senza immagine libera: it:Teoria della complessità computazionale"
deep: Un algoritmo polinomiale cresce come una potenza fissa della dimensione dell'input, mentre uno esponenziale cresce come una base maggiore di uno elevata a n. Per n abbastanza grande il polinomiale vince, qualunque siano le costanti in gioco, perché la crescita esponenziale finisce per superarlo. La regola però non dice quanto grande debba essere n perché la differenza si veda. Con dimensioni realistiche questa distinzione può quindi restare solida in teoria e poco utile in pratica.
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-24T12:37:02.261Z
---

# Polinomiale ed esponenziale: una distinzione di crescita

Un algoritmo è polinomiale se garantisce la risposta in al più n elevato a una costante c, ed è esponenziale se richiede circa a elevato a n operazioni, con a maggiore di 1. Per n grande l'algoritmo polinomiale è più veloce qualunque siano le costanti, perché la crescita esponenziale finisce sempre per superare quella polinomiale. L'autore avverte però che il sentirsi tranquilli su questa regola dipende da quanto grande deve essere n perché la differenza emerga, cosa che in pratica può rendere la distinzione poco utile.
