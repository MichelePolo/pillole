---
id: da9814-v3-03-il-costo-delle-persone-domina-quello
lang: it
kind: concetto
topics:
  - economia
  - tecnologia
subtopics:
  - altro
  - architettura-software
source:
  id: da9814d5561c
  lang: en
  title: In defense of simple architectures
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/simple-architectures/
anchor: The cost of our engineering team completely dominates the cost of the systems we operate
anchor_check: exact
quiz:
  q: Perché, per un'app che incassa dalle transazioni, l'ottimizzazione del calcolo conta meno?
  a: Perché il costo del team di ingegneri domina quello dei sistemi, e il carico di calcolo per unità di ricavo è basso.
image_subjects: []
image_miss: nessun soggetto adatto
deep: "Quando lo stipendio degli ingegneri pesa più dei server, ottimizzare il codice diventa soprattutto una questione di tempo umano. Un'app che incassa direttamente dalle transazioni può accettare codice poco efficiente, perché il carico di calcolo per ogni euro incassato resta basso. Una piattaforma che vive di pubblicità è in una situazione diversa: lì ogni millisecondo incide sul ricavo per utente, e conviene intervenire prima."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-21T09:56:47.905Z
---

# Il costo delle persone domina quello dei sistemi

Facendo i conti, il costo maggiore di un'azienda software non è quasi mai l'infrastruttura, ma lo stipendio degli ingegneri che la progettano e la mantengono. Per questo, secondo l'autore, pagare più CPU per un codice poco efficiente costa poco rispetto al tempo delle persone. ==Il costo del team tecnico supera quello dei sistemi che gestisce==. Questa conclusione non vale per tutti i modelli di business: un social network con enorme traffico pubblicitario dovrebbe ottimizzare molto prima. Per un'app che incassa direttamente dalle transazioni, invece, il carico di calcolo per unità di ricavo resta basso.
