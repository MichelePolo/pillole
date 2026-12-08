---
id: c5f2c4-v3-02-una-riduzione-traduce-un-problema-in
lang: it
kind: metodo
topics:
  - matematica
  - tecnologia
subtopics:
  - logica-fondamenti
  - architettura-software
source:
  id: c5f2c46b813c
  lang: it
  title: Super Mario è (computazionalmente) difficile - Maddmaths!
  author: Massimo Martone
  site: maddmaths.simai.eu
  url: https://maddmaths.simai.eu/comunicare/radice-pop/super-mario-e-computazionalmente-difficile/
anchor: tradurre qualunque formula di 3-SAT in un livello di Super Mario
anchor_check: exact
quiz:
  q: Cosa succede se esiste un metodo veloce per risolvere un problema a cui un altro è stato ridotto?
  a: Il metodo veloce risolve rapidamente anche il problema di partenza, perché la risposta si trasferisce attraverso la traduzione.
image_subjects:
  - en:Reduction (complexity)
  - en:Computational complexity theory
deep: "Una riduzione funziona come un ponte: porta le domande di un problema dentro un altro terreno senza cambiarne la risposta. Il vantaggio si trasmette all'indietro perché un risolutore veloce per il gioco vale automaticamente anche per il problema originale. Per questo costruire un gioco adatto a rappresentare una difficoltà equivale a trasferirla, e la complessità del gioco diventa la misura di quella del problema di partenza."
deep_from: idea
image:
  key: 90097cf694bfa24d7472c155.webp
  w: 800
  h: 457
  credit: ~ Booya Bazooka
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:3SAT_reduced_too_VC.svg
  article: en:Reduction (complexity)
  subject: Riduzione da 3-SAT alla copertura di vertici
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-23T10:53:54.645Z
---

# Una riduzione traduce un problema in un altro

Una riduzione è un modo di trasformare ogni istanza di un problema in un'istanza di un altro problema, in modo che la risposta coincida. Se si conosce una riduzione da un problema difficile a un gioco, qualunque metodo capace di risolvere rapidamente il gioco diventa automaticamente un metodo rapido anche per il problema di partenza. Il ragionamento dell'articolo si regge interamente su questo passaggio: ==la difficoltà si trasferisce dal problema originale al livello costruito per rappresentarlo==.
