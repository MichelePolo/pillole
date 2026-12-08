---
id: dd6e31-v3-03-le-dipendenze-eccessive-rendono-il-software
lang: it
kind: concetto
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: dd6e31229501
  lang: en
  title: We are destroying software
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/145
anchor: an absurd chain of dependencies, making everything bloated and fragile
anchor_check: exact
quiz:
  q: Quale effetto hanno le catene di dipendenze secondo l'autore?
  a: Rendono il software gonfio e fragile, perché ogni dipendenza aggiunge codice e possibili guasti.
image_subjects:
  - en:Dependency hell
  - en:Software bloat
image_miss: "voce senza immagine libera: en:Dependency hell · voce senza immagine libera: en:Software bloat, e voce senza immagine libera: it:Software bloat"
deep: "Ogni dipendenza sembra un piccolo acquisto, ma il costo si paga nel tempo, quando qualcosa si rompe in un punto che nessuno ha scelto direttamente. Chi aggiunge una libreria porta con sé il suo codice, con i suoi aggiornamenti e i suoi guasti. La questione riguarda la somma delle scelte, non il singolo pacchetto: il problema non è usare librerie, ma lasciarne crescere il numero senza controllo."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-19T10:28:35.955Z
---

# Le dipendenze eccessive rendono il software fragile

Una catena di dipendenze assurdamente lunga rende il software gonfio e fragile. Ogni libreria aggiunta porta con sé il proprio codice, i propri aggiornamenti e i propri possibili guasti, e il sistema diventa più difficile da capire e da mantenere. Secondo l'autore, ==la fragilità nasce dall'accumulo di dipendenze più che dalla singola scelta==. Il problema non è usare librerie in sé, ma lasciare che il loro numero cresca senza controllo.
