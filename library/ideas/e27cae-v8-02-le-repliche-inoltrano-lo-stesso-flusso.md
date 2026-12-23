---
id: e27cae-v8-02-le-repliche-inoltrano-lo-stesso-flusso
lang: it
kind: concetto
context: Redis 4.0, la replicazione PSYNC v2
topics:
  - tecnologia
subtopics:
  - infrastrutture
  - architettura-software
source:
  id: e27cae6f7e6d
  lang: en
  title: The first release candidate of Redis 4.0 is out
  site: antirez.com
  url: http://antirez.com/news/110
anchor: Now instead B just proxies, verbatim, what it receives from A to C, and C will do the same for D
anchor_check: exact
quiz:
  q: Nella replicazione PSYNC v2 di Redis 4.0, come riescono le repliche a riprendere con una resincronizzazione parziale dopo un failover?
  a: Ricevono tutte un flusso identico di byte, quindi possono etichettare la storia di replica e usare etichetta e offset per ripartire da un punto comune.
warnings:
  - titolo di 11 parole (avviso oltre 10)
deep: Anche il vecchio master, quando diventa replica, può ora fare PSYNC (il comando di resincronizzazione parziale) con il nuovo master. Dopo un riavvio pulito le repliche di solito riprendono senza copia completa, perché il file RDB ora conserva etichette e offset. L'obiettivo era far funzionare le resincronizzazioni parziali dopo qualunque cambio di topologia, purché le istanze abbiano una storia di replica comune. Ne beneficia anche Redis Cluster.
image_subjects:
  - it:Redis
  - en:Redis
image_miss: "voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-23T02:20:45.634Z
---

# Le repliche inoltrano lo stesso flusso e riprendono dopo un failover

Prima di Redis 4.0, dopo un failover (quando una replica viene promossa a master) le altre repliche non riuscivano a proseguire con una resincronizzazione parziale, cioè a riprendere da dove si erano interrotte. Dovevano ricopiare tutti i dati: generare un file RDB (un'istantanea del database), trasferirlo e caricarlo. Nella replica a catena A, B, C, D, B rigenerava per C un proprio flusso di comandi di scrittura. Ora B inoltra a C, byte per byte, ciò che riceve da A. ==Tutte le repliche ricevono un flusso identico di byte==, quindi possono etichettare una storia di replica e usare etichetta e offset (posizione nel flusso di byte) per ripartire da un punto comune.
