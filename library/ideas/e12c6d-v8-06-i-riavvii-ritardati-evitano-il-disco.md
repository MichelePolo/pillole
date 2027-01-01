---
id: e12c6d-v8-06-i-riavvii-ritardati-evitano-il-disco
lang: it
kind: dato
context: Redlock, i riavvii ritardati e l'fsync
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: e12c6d262055
  lang: en
  title: Is Redlock safe?
  site: antirez.com
  url: http://antirez.com/news/101
anchor: This means it’s possible to process hundreds of thousands locks per second with a few Redis instances, which is something impossible to obtain with other systems.
anchor_check: exact
quiz:
  q: In Redlock, quale alternativa all'fsync a ogni operazione permette di evitare il disco?
  a: "I riavvii ritardati dei nodi: un nodo caduto resta fermo per un certo tempo prima di tornare, così non serve persistere ogni lock su disco."
deep: Il riavvio ritardato richiede comunque di saper attendere un intervallo di tempo più o meno definito, cioè la stessa assunzione sugli orologi già discussa per il modello semisincrono (in cui i processi contano il tempo a velocità simile).
image_subjects:
  - en:Redis
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2027-01-01T02:19:54.053Z
---

# I riavvii ritardati evitano il disco e danno velocità

Per essere sicuro che un lock sopravviva al riavvio di un nodo, ci sono due strade. La prima è configurare ogni nodo Redis (un archivio di dati che tiene le informazioni in memoria) con fsync, cioè la scrittura forzata su disco, a ogni operazione: quando il client riceve la risposta, il lock è già persistito, come fanno la maggior parte dei sistemi con garanzie forti. La seconda, opzionale, è il riavvio ritardato: un nodo caduto resta fermo abbastanza a lungo prima di tornare. Secondo antirez ==Redlock (l'algoritmo di lock distribuito di antirez) può così rinunciare del tutto al disco==, e con poche istanze Redis gestire centinaia di migliaia di lock al secondo, cosa impossibile con altri sistemi.
