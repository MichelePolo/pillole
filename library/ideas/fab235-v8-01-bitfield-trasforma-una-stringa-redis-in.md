---
id: fab235-v8-01-bitfield-trasforma-una-stringa-redis-in
lang: it
kind: concetto
context: Redis 3.2.0, il comando BITFIELD
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: fab23525f6f9
  lang: en
  title: Redis 3.2.0 is out!
  site: antirez.com
  url: http://antirez.com/news/104
anchor: The new BITFIELD command allows to use a Redis string as a bit array composed of many integers with user specified size and offset.
anchor_check: exact
quiz:
  q: Nel comando BITFIELD di Redis 3.2.0, come viene trattata una stringa?
  a: Come un array di bit formato da interi di dimensione e offset scelti dall'utente, che si possono incrementare e decrementare come contatori, con controllo sull'overflow.
deep: L'idea è nata dalla spinta di Yoav Steinberg, che l'ha sostenuta fino a motivare antirez, l'autore dell'annuncio, a scrivere l'implementazione. Lo stesso antirez la definisce una «folle» idea. Gli interi possono quindi avere larghezza diversa nella stessa stringa, e il comando è documentato nella pagina dei comandi di redis.io.
image_subjects:
  - en:Redis
  - it:Redis
  - en:Bit array
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · voce senza immagine libera: en:Bit array, e voce senza immagine libera: it:Bit array"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-29T02:20:21.547Z
---

# BITFIELD trasforma una stringa Redis in contatori

Nella versione 3.2.0 di Redis, un database in memoria basato su coppie chiave-valore, il comando BITFIELD permette di usare una stringa come un array di bit, cioè una sequenza di bit letta come tanti numeri interi, di cui l'utente sceglie la dimensione in bit e la posizione di partenza (offset). Questi interi, piccoli o grandi, supportano incrementi e decrementi, quindi possono fare da contatori, e si può controllare con precisione che cosa accade in caso di overflow, cioè quando un valore esce dall'intervallo rappresentabile. ==Una singola stringa diventa così un insieme di contatori di dimensione scelta dall'utente.==
