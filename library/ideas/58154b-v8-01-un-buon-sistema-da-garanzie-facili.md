---
id: 58154b-v8-01-un-buon-sistema-da-garanzie-facili
lang: it
kind: concetto
context: Salvatore Sanfilippo (antirez), l'obiettivo di Disque
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 58154bf75a1e
  lang: en
  title: Disque 1.0 RC1 is out!
  site: antirez.com
  url: http://antirez.com/news/100
anchor: if it fails certain tests, this translates directly to some bug to fix, that means to end with a better system.
anchor_check: exact
quiz:
  q: Perché, secondo Sanfilippo, offrire garanzie precise aiuta a migliorare una coda di messaggi come Disque?
  a: "Perché le garanzie si possono testare: un test che fallisce indica direttamente un bug da correggere, e ciò porta a un sistema migliore."
deep: Sanfilippo spera che Disque venga verificato a fondo da Aphyr con Jepsen, il suo strumento di test per i sistemi distribuiti. Riconosce però che la semplicità operativa vera richiederà mesi, forse anni, di iterazioni nel mondo reale, e che la prima versione candidata, molto modificata nelle ultime settimane, contiene un numero non trascurabile di bug.
prompt_version: v8
model: claude-sonnet-5-5
created: 2027-01-02T02:20:23.647Z
---

# Un buon sistema dà garanzie facili da ragionare

Salvatore Sanfilippo (antirez), l'autore di Disque, una coda di messaggi (un sistema che smista messaggi tra programmi diversi) distribuita (che gira su più computer collegati in rete), indica come obiettivo di progetto un'esperienza d'uso buona. Significa offrire, nell'ambito dei messaggi, garanzie precise e semplici da ragionare, insieme a una semplicità operativa estrema. Un sistema con garanzie dichiarate ha anche un vantaggio pratico: poiché si possono mettere alla prova, un test fallito corrisponde direttamente a un bug da correggere. ==Le garanzie esplicite rendono verificabile il sistema==, e correggere gli errori che emergono porta a un sistema migliore.
