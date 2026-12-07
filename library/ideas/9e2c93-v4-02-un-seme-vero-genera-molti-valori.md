---
id: 9e2c93-v4-02-un-seme-vero-genera-molti-valori
lang: it
kind: metodo
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
source:
  id: 9e2c9359861c
  lang: en
  title: Redis 6.0.0 GA is out!
  author: Salvatore Sanfilippo (antirez)
  site: antirez.com
  url: http://antirez.com/news/132
anchor: Redis seeds an internal key at startup from /dev/urandom, and later uses the HMAC in counter mode in order to generate the other random numbers
anchor_check: exact
quiz:
  q: Perché conviene seminare il generatore una sola volta invece di leggere ogni volta la sorgente di casualità?
  a: Perché la sorgente di sistema è lenta, mentre espandere la semina con HMAC è veloce e produce valori ancora difficili da indovinare.
image_subjects:
  - en:Redis
  - en:Cryptographically secure pseudorandom number generator
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · voce senza immagine libera: en:Cryptographically secure pseudorandom number generator, e voce senza immagine libera: it:Generatore di numeri pseudocasuali crittograficamente sicuro"
deep: "Leggere ogni volta la sorgente di casualità del sistema è lento e raro, mentre una semina vera può alimentare un'espansione deterministica. All'avvio la chiave interna si inizializza con dati da /dev/urandom, poi un HMAC con SHA256 in modalità contatore produce i valori successivi. Il risultato è difficile da indovinare e veloce da generare, adatto a creare identificativi di sessione in quantità. La distinzione conta: separare la fonte rara dalla sua espansione."
deep_from: idea
prompt_version: v4
model: claude-haiku-5-5
created: 2026-12-03T00:37:50.211Z
---

# Un seme vero genera molti valori imprevedibili

Per ottenere stringhe casuali imprevedibili non serve leggere ogni volta la sorgente di casualità del sistema. Il metodo è questo: all'avvio si inizializza una chiave interna con dati da /dev/urandom, poi si usa un HMAC basato su SHA256 in modalità contatore per produrre i numeri successivi. ==Una sola semina vera basta a generare molti valori difficili da indovinare==, e la generazione resta veloce, quindi può essere chiamata quante volte serve, per esempio per creare identificativi di sessione. Il punto è separare la fonte di casualità, lenta e rara, dalla sua espansione deterministica.
