---
id: d9e14b-v8-03-dimostrare-riemann-non-rompe-la-crittografia
lang: it
kind: concetto
context: Zaccagnini, Riemann e la sicurezza di RSA
topics:
  - matematica
  - tecnologia
subtopics:
  - teoria-dei-numeri
  - privacy-sicurezza
source:
  id: d9e14b1a1142
  lang: it
  title: "Dialogo sui numeri primi: Giornata undicesima, nella quale si discute delle recenti novità - Maddmaths!"
  author: Alessandro Zaccagnini
  site: maddmaths.simai.eu
  url: https://maddmaths.simai.eu/divulgazione/rubriche/dialogo-numeri-primi/dialogo-sui-numeri-primi-11/
anchor: Sapere che la Congettura di Riemann è vera non ha conseguenze pratiche, nemmeno sulla crittografia.
anchor_check: exact
quiz:
  q: Perché, secondo Salviati nel Dialogo sui numeri primi, la dimostrazione della congettura di Riemann non mette in pericolo RSA?
  a: "Perché dà solo una prova rigorosa che certi algoritmi terminano in un certo tempo, e gli algoritmi funzionavano bene anche senza: il pericolo viene semmai dalla potenza di calcolo usata per ottenerla."
deep: "Salviati distingue due piani: il risultato matematico, che non ha risvolti pratici, e i mezzi usati per ottenerlo. La stessa potenza di calcolo può essere applicata a qualsiasi problema, compresi altri sistemi crittografici molto diffusi. Sagredo aggiunge che nulla esclude di impiegarla anche per armi sempre più perfezionate, praticamente senza controllo."
prompt_version: v8
model: claude-sonnet-5-5
created: 2027-01-02T02:20:23.734Z
---

# Dimostrare Riemann non rompe la crittografia

Nel Dialogo sui numeri primi di Alessandro Zaccagnini, Salviati sostiene che sapere vera la congettura di Riemann non ha conseguenze pratiche, nemmeno sulla crittografia. Cambia una cosa sola: si avrebbe una dimostrazione rigorosa che certi algoritmi terminano entro un certo tempo, mentre gli algoritmi hanno sempre funzionato bene anche senza. RSA, un sistema di cifratura la cui sicurezza dipende dalla difficoltà di scomporre un intero in fattori primi, non è dunque minacciato dalla verità della congettura. ==Il rischio sta altrove==: chi dispone della potenza di calcolo per arrivare a quel traguardo potrebbe usarla per cercare algoritmi di fattorizzazione (metodi per scomporre un numero nei suoi fattori) migliori.
