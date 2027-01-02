---
id: 997c07-v8-04-correggere-un-bug-in-fretta-ha
lang: it
kind: storia
context: Il post mortem su Redis 4.0.3, 4.0.4 e 4.0.5
topics:
  - tecnologia
subtopics:
  - altro
source:
  id: 997c07939236
  lang: en
  title: Redis PSYNC2 bug post mortem
  site: antirez.com
  url: http://antirez.com/news/115
anchor: "I rushed too much trying to deliver a fix for issue #4483."
anchor_check: exact
quiz:
  q: Nella sequenza dei rilasci Redis 4.0.3, 4.0.4 e 4.0.5, che cosa ha reso necessari tre rilasci per una sola correzione?
  a: "La fretta: la 4.0.3 mancava della correzione principale per un commit non inviato, e la correzione della 4.0.4 introduceva un crash risolto solo dalla 4.0.5."
deep: Come rimedio, la prossima volta l'autore del post mortem intende lasciare più tempo all'ultima release candidate (la versione di prova prima del rilascio) delle nuove versioni maggiori, anche a costo di ritardare. In caso di bug critico preferisce dedicare tempo a capire che cosa succede e a valutare i problemi che la stessa correzione può causare.
warnings:
  - occhiello di 9 parole (avviso oltre 8)
image_subjects:
  - en:Redis
  - en:Software bug
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · en:Software bug: immagine già usata da 3 idee"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-18T02:21:06.476Z
---

# Correggere un bug in fretta ha moltiplicato i rilasci

Il post mortem (l'analisi dopo un guasto) sul bug di PSYNC2 (il protocollo di replicazione) in Redis ricostruisce una catena di errori. Per sistemare in fretta il bug critico, la versione 4.0.3 uscì senza la correzione più importante: una modifica fusa sul computer di casa non era mai stata inviata al repository. La 4.0.4 la includeva, ma portava un nuovo crash, risolto con la 4.0.5. Tra le cause l'articolo indica la fretta, senza verificare gli effetti della correzione e i commit (le singole modifiche registrate nel codice) del rilascio, e una versione 4.0 dichiarata stabile troppo presto per la complessità di PSYNC2. Aggiornare Redis è un'attività pianificata, e nessuno vuole farlo due volte.
