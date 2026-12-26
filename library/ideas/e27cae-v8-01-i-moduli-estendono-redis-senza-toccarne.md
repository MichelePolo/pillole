---
id: e27cae-v8-01-i-moduli-estendono-redis-senza-toccarne
lang: it
kind: concetto
context: Redis 4.0, il sistema dei moduli
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: e27cae6f7e6d
  lang: en
  title: The first release candidate of Redis 4.0 is out
  site: antirez.com
  url: http://antirez.com/news/110
anchor: all this is done with an higher level abstract API completely separated from the core
anchor_check: exact
quiz:
  q: Nel sistema di moduli di Redis 4.0, perché un modulo scritto per una versione dovrebbe funzionare con le versioni successive?
  a: Perché usa un'API astratta di alto livello, separata dal nucleo di Redis.
deep: Tra i moduli citati ci sono Neural Redis, un tipo di dato che contiene una rete neurale (modello che impara dagli esempi) addestrabile dentro Redis stesso, scritto da chi firma l'annuncio, e comandi di rate limiting (limitazione della frequenza delle richieste) scritti in Rust. Altri sviluppatori hanno realizzato database a grafo, indici secondari, moduli per serie temporali e per la ricerca testuale completa.
image_subjects:
  - it:Redis
  - en:Redis
image_miss: "voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-23T02:20:45.633Z
---

# I moduli estendono Redis senza toccarne il nucleo

Redis 4.0 introduce un sistema di moduli: estensioni che possono definire nuovi tipi di dati persistiti su disco (nei formati RDB e AOF) o comandi che non bloccano il server. Tutto passa da un'API (interfaccia di programmazione) astratta di alto livello, separata dal nucleo, quindi un modulo scritto oggi dovrebbe continuare a funzionare con le versioni successive. Il nucleo resta limitato a ciò che serve alla maggior parte degli utenti, mentre il resto vive nei moduli. ==Chi vuole costruire un servizio di rete può riusare l'infrastruttura di Redis==, cioè il protocollo e i client già scritti, invece di riscrivere un server da zero.
