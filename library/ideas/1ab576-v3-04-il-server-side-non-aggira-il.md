---
id: 1ab576-v3-04-il-server-side-non-aggira-il
lang: it
kind: concetto
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
source:
  id: 1ab576a158e7
  lang: it
  title: "Shopify cresce, ma i dati delle vendite si perdono: il nodo del tracking"
  author: Matteo Zambon
  site: Agenda Digitale
  url: https://www.agendadigitale.eu/mercati-digitali/shopify-cresce-ma-i-dati-delle-vendite-si-perdono-il-nodo-del-tracking/
anchor: Il server-side non aggira il consenso
anchor_check: exact
quiz:
  q: Come misura le conversioni il Consent Mode di chi ha rifiutato i cookie?
  a: Stima le conversioni non osservabili con modelli statistici, adeguando i tag alla scelta fatta sul banner.
image_subjects:
  - en:General Data Protection Regulation
image_miss: "en:General Data Protection Regulation: immagine già usata da 9 idee"
deep: "La tesi dell'autore è che la misurazione lato server non serva a ottenere dati che il banner ha escluso, e che i tag debbano rispettare la scelta fatta. Da qui la conseguenza: chi rifiuta i cookie non viene seguito di nascosto, e i numeri mancanti si ricostruiscono con stime, non recuperando dati esclusi. Il vincolo di partenza resta la privacy, e la misurazione si adatta a esso."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-11T10:12:51.155Z
---

# Il server-side non aggira il consenso dell'utente

Secondo l'autore, il tracciamento server-side non è un modo per aggirare le scelte di privacy. Per chi rifiuta i cookie si usa il Consent Mode, con cui i tag di Google si adeguano alla scelta fatta sul banner. Le conversioni non osservabili vengono stimate con modelli statistici, nel rispetto del GDPR. ==La privacy resta il vincolo di partenza, e la misurazione si adatta a esso==, non il contrario.
