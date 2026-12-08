---
id: be620b-v6-02-redis-serve-gopher-leggendo-le-sue
lang: it
kind: metodo
context: Redis, il protocollo Gopher integrato
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: be620bd40b7d
  lang: en
  title: "Gopher: a present for Redis"
  site: antirez.com
  url: http://antirez.com/news/127
anchor: I hijacked the inline protocol, and specifically two kind of inline requests that were anyway illegal
anchor_check: exact
quiz:
  q: Nell'implementazione Gopher di Redis, come fa il server a capire che una richiesta è destinata a Gopher e non a un comando normale?
  a: Le richieste che iniziano con una barra non corrispondono a nessun comando Redis, quindi vengono servite come pagine Gopher.
deep: "Il vantaggio pratico è che modificare una chiave cambia subito il contenuto del sito, mentre la replica copia un intero sito Gopher e il file RDB ne crea un archivio completo. Il limite è che le strutture dati di Redis non vengono tradotte nei tipi Gopher, perché la fonte la giudica complessa e inutile: il contenuto è semplicemente testo indicizzato per chiave."
image_subjects:
  - en:Redis
  - it:Redis
  - en:Gopher (protocol)
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · en:Gopher (protocol): immagine già usata da un'idea della stessa fonte"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-08T13:22:51.034Z
---

# Redis serve Gopher leggendo le sue chiavi

Il protocollo inline di Redis accetta comandi in testo semplice. Per far funzionare Gopher non è stato creato un sistema nuovo: sono state usate due richieste che Redis già considerava illegali, la riga vuota e quelle che iniziano con una barra. Poiché nessun comando Redis inizia con una barra, una richiesta come '/foo' viene servita come pagina Gopher se esiste una chiave con lo stesso nome. Le richieste RESP normali restano invariate. ==Il codice aggiunto è di circa cento righe.==
