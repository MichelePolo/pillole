---
id: e626e5-v5-02-gli-errori-di-implementazione-pesano-piu
lang: it
kind: concetto
context: John D. Cook, sulla sicurezza reale della crittografia
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
source:
  id: e626e5749b1c
  lang: en
  title: Goldilocks and Elliptic Curve Cryptography
  author: John D. Cook
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/06/ed448/
anchor: Implementation flaws are a far greater security risk than mathematical weaknesses
anchor_check: exact
quiz:
  q: Nella crittografia a curve ellittiche, secondo John D. Cook, quale rischio pesa più della debolezza matematica?
  a: Le implementazioni difettose, cioè il codice scritto male, che hanno spesso compromesso sistemi RSA ritenuti sicuri.
image_subjects:
  - en:RSA cryptosystem
  - en:Elliptic-curve cryptography
image_miss: "voce senza immagine libera: en:RSA cryptosystem, e voce senza immagine libera: it:RSA (crittografia) · en:Elliptic-curve cryptography: immagine già usata da un'idea della stessa fonte"
deep: Il punto debole sta spesso nel passaggio dalla teoria al programma. RSA, con le dimensioni di chiave raccomandate, è rimasto inviolato sul piano matematico ma molte volte è stato compromesso da implementazioni deboli. Scegliere una curva significa quindi valutare quanto sia difficile implementarla bene, non soltanto il numero di bit dichiarato. Un algoritmo solido sulla carta può risultare fragile nell'uso reale.
deep_from: idea
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-07T11:10:12.334Z
---

# Gli errori di implementazione pesano più della matematica

Secondo John D. Cook, nella crittografia con curve ellittiche il rischio maggiore non è che la matematica si rompa, ma che il codice venga scritto male. RSA, con le dimensioni di chiave raccomandate, è rimasto inviolato per via matematica, eppure è stato compromesso molte volte a causa di implementazioni deboli. Un algoritmo può quindi essere solido sulla carta e vulnerabile nella pratica. Chi sceglie una curva dovrebbe valutare anche quanto sia difficile implementarla in modo sicuro, non solo quanti bit di sicurezza dichiari.
