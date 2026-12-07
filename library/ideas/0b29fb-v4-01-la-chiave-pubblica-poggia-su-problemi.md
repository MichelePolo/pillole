---
id: 0b29fb-v4-01-la-chiave-pubblica-poggia-su-problemi
lang: it
kind: concetto
topics:
  - tecnologia
  - matematica
subtopics:
  - privacy-sicurezza
  - teoria-dei-numeri
source:
  id: 0b29fbf4fe63
  lang: en
  title: Prepper Cryptography
  author: John D. Cook
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/02/prepper-cryptography/
anchor: depend on the difficulty of one of two mathematical problems
anchor_check: exact
quiz:
  q: Su quali problemi matematici si basano RSA ed ECC?
  a: Sulla fattorizzazione di interi e sul logaritmo discreto.
image_subjects:
  - en:RSA (cryptosystem)
  - en:Elliptic-curve cryptography
  - en:Shor's algorithm
deep: RSA ed ECC reggono perché calcolare la fattorizzazione o il logaritmo discreto è troppo difficile per i computer attuali. Un calcolatore quantistico sufficientemente potente attaccherebbe questi problemi con un metodo diverso, ma la sicurezza potrebbe cadere anche per una scoperta matematica che renda i problemi facili con le macchine comuni. Il pericolo dipende quindi dalla struttura dei problemi stessi, e chi affida loro la riservatezza dei messaggi deve metterlo in conto.
deep_from: idea
image:
  key: b91bacd9308617eacb3f579c.webp
  w: 800
  h: 889
  credit: "derivative work: Pbroks13 Elliptic_curve_simple.png: Created by Sean κ. + 23:33, 27 May 2005 (UTC)"
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Elliptic_curve_simple.svg
  article: en:Elliptic-curve cryptography
  bg: "#ffffff"
  subject: Curva ellittica non singolare
  subject_by: model
prompt_version: v4
model: claude-haiku-5-5
created: 2026-12-03T00:37:50.212Z
---

# La chiave pubblica poggia su problemi matematici

I metodi a chiave pubblica più diffusi, come RSA ed ECC, si basano sulla difficoltà di due problemi: la fattorizzazione di interi e il logaritmo discreto. Un computer quantistico abbastanza potente li romperebbe, ma secondo l'autore ==questi sistemi potrebbero cedere anche grazie a una scoperta matematica==, senza alcun hardware nuovo. Il rischio nasce quindi dalla natura stessa di questi problemi, non solo dall'arrivo delle nuove macchine. Chi usa questi sistemi per scambiarsi chiavi deve considerare entrambe le minacce quando valuta quanto possa durare la protezione dei propri messaggi.
