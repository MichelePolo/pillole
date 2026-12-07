---
id: f9ea67-v5-03-il-timestamp-per-slot-invalida-la
lang: it
kind: metodo
context: Ben Malec, l'invalidazione pigra per slot
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: f9ea670eb762
  lang: en
  title: Client side caching in Redis 6
  author: Salvatore Sanfilippo (antirez)
  site: antirez.com
  url: http://antirez.com/news/130
anchor: do a lazy eviction, by checking if the key you cached has a timestamp which is older than the timestamp of the invalidation received for the slot
anchor_check: exact
quiz:
  q: Nello schema di Ben Malec per la cache lato client, come si capisce che una chiave in cache è diventata obsoleta?
  a: "Si confronta il timestamp con cui la chiave è stata memorizzata con quello dell'ultima invalidazione del suo slot: se è più vecchia, va richiesta di nuovo al server."
warnings:
  - occhiello di 11 parole (avviso oltre 8)
image_subjects:
  - it:Redis
  - en:Redis
image_miss: "voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
deep: "Invece di cancellare subito le voci invalidate, il client rimanda il controllo al momento in cui serve davvero una chiave. Così il costo della verifica si distribuisce sulle letture e non arriva tutto insieme alla notifica. Il meccanismo si regge su un confronto semplice: una chiave memorizzata prima dell'invalidazione del suo slot non è più affidabile, e viene richiesta di nuovo al server solo quando la si incontra."
deep_from: idea
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-06T10:31:02.466Z
---

# Il timestamp per slot invalida la cache in modo pigro

Nello schema proposto da Ben Malec, che raggruppa le chiavi in slot e notifica le invalidazioni slot per slot, il client registra quando ha memorizzato ogni chiave e, quando riceve un'invalidazione per uno slot, ricorda il momento di quell'invalidazione. Quando usa una chiave in cache, confronta i due tempi: se la chiave è più vecchia dell'invalidazione del suo slot, la considera obsoleta e la richiede di nuovo al server. Così il client non deve cancellare subito ogni voce, ma verifica la validità solo al momento dell'uso.
