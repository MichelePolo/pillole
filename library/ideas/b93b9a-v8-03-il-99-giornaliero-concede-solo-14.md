---
id: b93b9a-v8-03-il-99-giornaliero-concede-solo-14
lang: it
kind: dato
context: ACN, il livello di servizio atteso
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
  - infrastrutture
source:
  id: b93b9aceeb57
  lang: it
  title: NIS2, quali incidenti segnalare dal 1° gennaio e come evitare sanzioni
  author: Francesco Capparelli
  site: Agenda Digitale
  url: https://www.agendadigitale.eu/sicurezza/nis2-quali-incidenti-segnalare-dal-1-gennaio-e-come-evitare-sanzioni/
anchor: lascia un margine di indisponibilità di quattordici minuti e ventiquattro secondi
anchor_check: exact
quiz:
  q: Nell'esempio della guida ACN di un servizio di prenotazione online con disponibilità del 99 per cento su base giornaliera, perché si può accorgersi della violazione prima della fine della giornata?
  a: "Perché l'1 per cento di ventiquattro ore lascia solo 14 minuti e 24 secondi di indisponibilità: superato quel margine l'impegno non può più essere rispettato."
deep: Conta anche che cosa si misura. Controllare solo la disponibilità della pagina iniziale del sito può dare statistiche ineccepibili senza dire se l'utente, scelti giorno e ora, riesce a prenotare. Un fornitore che garantisce per contratto la disponibilità mensile dell'infrastruttura può inoltre aver adempiuto il contratto mentre il livello atteso è violato. Capparelli suggerisce di partire dalla Business Impact Analysis, l'analisi dell'impatto di un fermo sull'operatività aziendale.
prompt_version: v8
model: claude-sonnet-5-5
created: 2027-01-02T02:20:23.639Z
---

# Il 99% giornaliero concede solo 14 minuti di guasto

Tra i criteri con cui l'ACN (Agenzia per la cybersicurezza nazionale) riconosce un incidente significativo (un incidente tale da rendere obbligatoria la notifica) c'è la violazione dei livelli di servizio attesi (le soglie di funzionamento che il servizio deve rispettare), che l'organizzazione deve definire e documentare da sé. La guida dell'ACN porta l'esempio di un servizio di prenotazione online con disponibilità del 99 per cento su base giornaliera (la percentuale è solo un esempio). Su ventiquattro ore l'1 per cento corrisponde a un tempo di indisponibilità massimo: ==il margine è di soli 14 minuti e 24 secondi==. Oltre quel limite l'impegno è violato, anche se il resto della giornata è impeccabile. Per questo si può sapere di averlo disatteso con molte ore di anticipo rispetto al calcolo di fine giornata.
