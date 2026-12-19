---
id: 997c07-v8-01-ripristinare-tutto-lo-stato-di-replica
lang: it
kind: concetto
context: Redis 4.0, il riavvio delle repliche con PSYNC2
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: 997c07939236
  lang: en
  title: Redis PSYNC2 bug post mortem
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/115
anchor: failing to restore certain bits of the state, does not result in evident bugs most of the times
anchor_check: exact
quiz:
  q: Perché, nel riavvio di una replica con PSYNC2 di Redis, un pezzo di stato ripristinato male è difficile da scoprire?
  a: "Perché spesso non provoca bug evidenti: l'errore emerge solo in condizioni specifiche, e i test di integrazione lo individuano con difficoltà."
deep: "Un esempio è il database selezionato dalla replica: se non viene ricostruito correttamente, il difetto si manifesta soltanto quando ci sono scritture in database Redis diversi. La funzione, inoltre, è stata aggiunta all'ultimo momento e non faceva parte del documento di progetto originale: non è stata quindi esaminata con la stessa attenzione del resto della specifica."
image_subjects:
  - it:Redis
  - en:Redis
image_miss: "voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-18T02:21:06.473Z
---

# Ripristinare tutto lo stato di replica è insidioso

Con PSYNC2, il protocollo di replicazione di Redis 4.0, una replica riavviata può chiedere al master (il server da cui copia i dati) solo le differenze accumulate durante la disconnessione, perché il file RDB (l'istantanea dei dati su disco) contiene anche i metadati di replicazione. Il problema è che ricostruire tutto lo stato della replica dopo un riavvio è più complicato di quanto sembri. ==Uno stato ripristinato male spesso non produce bug evidenti==, e i test di integrazione, cioè quelli che provano più componenti insieme, lo individuano con difficoltà: l'errore compare solo quando si verificano condizioni specifiche.
