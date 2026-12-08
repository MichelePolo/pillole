---
id: a870d5-v4-01-gli-acl-proteggono-i-dati-dagli
lang: it
kind: concetto
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
  - architettura-software
source:
  id: a870d5c4fd20
  lang: en
  title: Redis 6 RC1 is out today
  author: Salvatore Sanfilippo (antirez)
  site: antirez.com
  url: http://antirez.com/news/131
anchor: If your worker can only do BRPOPLPUSH, the chance of the new developer adding for debugging a FLUSHALL that ends in production code for error and creates a nightmare for 5 hours, is lower.
anchor_check: exact
quiz:
  q: Perché limitare i comandi che un client può eseguire riduce i rischi per i dati?
  a: Perché un processo che può fare solo operazioni necessarie non può causare danni con comandi distruttivi introdotti per errore.
image_subjects:
  - en:Redis
  - it:Salvatore Sanfilippo
  - en:Access control list
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · pagina di disambiguazione: it:Salvatore Sanfilippo · voce senza immagine libera: en:Access-control list, e voce senza immagine libera: it:Lista di controllo degli accessi"
deep: Un programma che può eseguire solo alcuni comandi non può distruggere dati per errore, anche quando uno sviluppatore lascia nel codice un'istruzione pericolosa. Il limite protegge quindi dai bug prima ancora di qualunque altro rischio. Applicare il minimo privilegio significa dare a ogni processo solo ciò che gli serve, e così un errore resta confinato invece di arrivare ai dati reali.
deep_from: idea
prompt_version: v4
model: claude-haiku-5-5
created: 2026-12-06T08:01:51.281Z
---

# Gli ACL proteggono i dati dagli errori dei programmatori

Gli ACL di Redis servono a limitare le operazioni che ogni client può eseguire. Salvatore Sanfilippo, detto antirez, creatore di Redis, sottolinea che l'isolamento serve soprattutto a difendere i dati dai bug delle applicazioni: se un processo può usare solo alcuni comandi, è molto meno probabile che un comando distruttivo, aggiunto per errore durante il debug, finisca in produzione. ==La sicurezza migliore è togliere ai programmi i poteri che non servono==. Il principio vale ben oltre Redis.
