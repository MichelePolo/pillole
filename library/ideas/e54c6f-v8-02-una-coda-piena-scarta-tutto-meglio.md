---
id: e54c6f-v8-02-una-coda-piena-scarta-tutto-meglio
lang: it
kind: metodo
context: Code di rete e random early drop
topics:
  - tecnologia
  - matematica
subtopics:
  - architettura-software
  - probabilita-statistica
source:
  id: e54c6f146e81
  lang: en
  title: Suspicious discontinuities
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/discontinuities/
anchor: A class of solutions to this problem are random early drop and its variants
anchor_check: exact
quiz:
  q: In che modo il random early drop attenua il comportamento discontinuo di una coda piena?
  a: Dà a ogni elemento una probabilità di essere scartato che dipende dal riempimento della coda, invece di scartare tutto solo a coda piena.
warnings:
  - occhiello di 9 parole (avviso oltre 8)
deep: "Luu applica lo stesso schema al voto nei link aggregator (siti che raccolgono link e li ordinano con i voti degli utenti), con polarità invertita: finire in prima pagina o no dipende da un solo voto di differenza, e il traffico cambia di colpo, come se un link venisse scartato da una coda con N-1 voti e non con N. Ricorda anche che la randomizzazione riduce l'errore di quantizzazione (dovuto all'arrotondamento dei numeri a meno cifre) quando si abbassa la precisione nel machine learning."
image_subjects:
  - en:Random early detection
  - en:Network congestion
  - en:Queueing theory
image:
  key: 6cf6e783691f292fafb0f94d.webp
  w: 800
  h: 925
  credit: helix84
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Random_Early_Detection_algorithm_en.svg
  article: en:Random early detection
  subject: Schema dell'algoritmo Random Early Detection
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-14T02:21:04.619Z
---

# Una coda piena scarta tutto: meglio una probabilità graduale

Una coda semplice (la fila in cui pacchetti o richieste attendono di essere elaborati), in rete o nell'hardware, ha un comportamento discontinuo: quando è piena scarta ogni nuovo elemento, quando non lo è li accetta tutti. Questo può penalizzare i carichi a raffiche (bursty), che usano poca banda in media ma arrivano a ondate. La famiglia di soluzioni nota come random early detection o random early drop (scarto casuale anticipato, prima che la coda sia piena) assegna a ogni elemento in arrivo una probabilità di essere scartato, calcolata in base a quanto è piena la coda e, a volte, ad altri fattori. ==La probabilità cresce gradualmente con il riempimento==, così il passaggio brusco tra accettare e scartare viene smussato. Secondo l'ingegnere informatico Dan Luu, la randomizzazione può smussare anche altre soglie.
