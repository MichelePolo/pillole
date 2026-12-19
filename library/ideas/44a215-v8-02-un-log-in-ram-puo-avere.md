---
id: 44a215-v8-02-un-log-in-ram-puo-avere
lang: it
kind: concetto
context: Redis Streams, il log reimmaginato in memoria
topics:
  - tecnologia
subtopics:
  - architettura-software
  - storia-informatica
source:
  id: 44a215c5a2e7
  lang: en
  title: "Streams: a new general purpose data structure in Redis."
  site: antirez.com
  url: http://antirez.com/news/114
anchor: Well, in our idealized log, we just say we want at max this number of entries, and the old ones will go away, and so forth.
anchor_check: exact
quiz:
  q: Quali due limiti di un log tradizionale su file superano gli stream di Redis, grazie all'astrazione in memoria?
  a: L'offset diventa logico e legato al tempo di inserimento, quindi le query per intervallo sono immediate, e la rimozione dei vecchi elementi si ottiene fissando un numero massimo di voci.
deep: Downs, in un messaggio via IRC, proponeva un tipo di dato in stile registro delle transazioni, in cui molti sottoscrittori potessero fare qualcosa di simile a Pub/Sub senza far crescere la memoria. Ogni sottoscrittore mantiene la propria posizione, invece di far duplicare a Redis i messaggi per ciascuno e tenere traccia di dove sia ogni consumatore.
warnings:
  - titolo di 12 parole (avviso oltre 10)
image_subjects:
  - en:Redis
  - it:Salvatore Sanfilippo
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · pagina di disambiguazione: it:Salvatore Sanfilippo"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-19T02:21:11.352Z
---

# Un log in RAM può avere offset logici e limite di lunghezza

Un log tradizionale è un file in cui si scrive in coda, ma ha due limiti: l'offset (la posizione di un dato nel file) è un numero di byte e non ha significato logico, e rimuovere i vecchi elementi è difficile. Salvatore Sanfilippo, partendo da un'idea dell'utente Timothy Downs, ha concepito per Redis un log astratto. Poiché i dati stanno in RAM, bastano pochi puntatori per ridefinire la struttura. Gli offset diventano logici e legati al momento di inserimento, e così le query per intervallo sono ==gratis==. Per eliminare il vecchio basta dichiarare un numero massimo di elementi: i più vecchi spariscono da soli.
