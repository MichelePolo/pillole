---
id: 577b33-v8-01-gli-accessi-non-allineati-dipendono-dall
lang: it
kind: concetto
context: Antirez, Redis e gli accessi non allineati
topics:
  - tecnologia
subtopics:
  - architettura-software
  - storia-informatica
source:
  id: 577b33911ade
  lang: en
  title: "Redis on the Raspberry Pi: adventures in unaligned lands"
  site: antirez.com
  url: http://antirez.com/news/111
anchor: many processor architectures were historically not able to load or store memory words in addresses not multiple of the word size
anchor_check: exact
quiz:
  q: Perché un programma che funziona su x86 può andare in crisi su un'altra architettura per gli accessi non allineati alla memoria?
  a: Perché x86 gestisce gli accessi non allineati in modo trasparente e ormai veloce, mentre altre architetture generano eccezioni o risultati strani.
deep: "Nei processori ARM fino alla versione 5 un accesso non allineato dava risultati inattesi: la documentazione ufficiale dice che l'istruzione LDR restituisce un risultato ruotato invece di un vero caricamento non allineato. L'ARM v6 del Raspberry Pi originale gestisce le parole singole non allineate, con una penalità di prestazioni, ma le istruzioni su più parole generano un'eccezione."
image_subjects:
  - en:Data structure alignment
  - en:X86
image:
  key: c1ecd0627da25dca5819e3b6.webp
  w: 800
  h: 450
  credit: © Raimond Spekking / CC BY-SA 4.0 (via Wikimedia Commons)
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Pentium_II_300_Deschutes_-_SL2W8-4428.jpg
  article: it:Architettura x86
  subject: Processore Pentium II
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-22T02:20:24.668Z
---

# Gli accessi non allineati dipendono dall'architettura del processore

Molti processori hanno storicamente richiesto che una parola di memoria si leggesse o scrivesse solo a indirizzi multipli della sua dimensione: con parole da 4 byte, l'indirizzo 0x4 o 0x8 va bene, 0x7 no. Il risultato di un accesso non allineato può essere un'eccezione o un comportamento strano. Nelle CPU x86 l'accesso è permesso, e un tempo costava il doppio del lavoro, perché la parola attraversava il confine tra due parole. Secondo Salvatore Sanfilippo (antirez), i processori x86 recenti lo hanno ottimizzato al punto che di solito è veloce quanto un accesso allineato. ==Un codice che funziona su x86 può quindi rompersi su altre architetture.==
