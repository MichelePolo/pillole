---
id: aec3e5-v8-01-la-modalita-protetta-spiega-l-errore
lang: it
kind: concetto
context: Salvatore Sanfilippo (antirez), la modalità protetta di Redis
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
  - architettura-software
source:
  id: aec3e5f54673
  lang: en
  title: Clarifications on the Incapsula Redis security report
  site: antirez.com
  url: http://antirez.com/news/118
anchor: The idea of protected mode is to listen to every address, but if the connection is not local, the server replies with an error explaining *why* it is not working as expected
anchor_check: exact
quiz:
  q: Che cosa fa la modalità protetta di Redis quando riceve una connessione non locale?
  a: Risponde con un errore che spiega perché non funziona, cosa fare e quali rischi comporta disattivare la protezione.
deep: "Il messaggio nasce anche da un altro problema: chi non capisce la causa tende a risolvere nel modo peggiore, impostando l'ascolto su tutti gli indirizzi con «bind *» e tornando alla situazione iniziale. L'errore elenca quindi quattro vie d'uscita e avverte di non rendere l'istanza accessibile da internet."
image_subjects:
  - it:Redis
  - en:Redis
  - en:Denial-of-service attack
image_miss: "voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · licenza non ammessa (LGPL): Stachledraht_DDos_Attack.svg"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T00:35:20.744Z
---

# La modalità protetta spiega l'errore invece di rifiutare

Redis, un database in memoria usato come cache di rete, nella versione 3 ascoltava su tutti gli indirizzi IP: bastava aprire la porta per esporlo. La regola classica è usare impostazioni predefinite sicure, ma per una cache di rete significa una configurazione che di solito non funziona subito. Per questo antirez, l'autore di Redis, ha introdotto la ==protected mode==, la modalità protetta. Il server continua ad ascoltare ovunque, ma se la connessione non è locale risponde con un errore che spiega perché non funziona, quali soluzioni esistono (password, indirizzi specifici) e quali rischi comporta disattivare la protezione. Meglio di un semplice «connessione rifiutata».
