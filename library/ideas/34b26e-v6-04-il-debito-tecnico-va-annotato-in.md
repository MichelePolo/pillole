---
id: 34b26e-v6-04-il-debito-tecnico-va-annotato-in
lang: it
kind: concetto
context: Redis, le stream e la compattazione rimandata
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 34b26e97dad4
  lang: en
  title: "Writing system software: code comments."
  site: antirez.com
  url: http://antirez.com/news/124
anchor: A better idea was instead to write, in the design comment at the top of the file, why we are currently not performing GC.
anchor_check: exact
quiz:
  q: Nelle stream di Redis, perché la compattazione dei dati cancellati non è ancora implementata?
  a: Perché non ci si aspetta che gli utenti cancellino la maggior parte della cronologia di una stream.
deep: "Il rischio dei TODO sparsi è perdere il filo: chi torna sul codice dopo mesi non sa quale condizione far scattare la compattazione né dove intervenire. La fonte cita un caso concreto: le normative sulla privacy possono imporre di cancellare dati dalla cronologia, e cancellazioni di massa su una stream cambiano il comportamento della memoria. Conviene comunque cercare periodicamente i marcatori, per capire se il problema esiste ancora."
image_subjects:
  - en:Redis
  - en:Technical debt
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · voce senza immagine libera: en:Technical debt, e voce senza immagine libera: it:Debito tecnico"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T08:22:36.533Z
---

# Il debito tecnico va annotato in testa

Un TODO nel codice dice che qualcosa va sistemato, ma non perché si è rimandato né a quali condizioni. Nelle stream di Redis, l'eliminazione di elementi al centro marca solo le voci, che vengono recuperate quando un nodo macro è vuoto; la compattazione non è ancora implementata perché oggi nessuno cancella la maggior parte della cronologia. La fonte suggerisce di scrivere in testa al file il motivo del rinvio e i punti di ingresso per il futuro intervento: ==un commento di design dura più di un TODO sparso.==
