---
id: d9e14b-v8-01-riemann-dice-quanto-sbaglia-la-stima
lang: it
kind: concetto
context: Zaccagnini, la formula di Gauss e Riemann
topics:
  - matematica
subtopics:
  - teoria-dei-numeri
  - probabilita-statistica
source:
  id: d9e14b1a1142
  lang: it
  title: "Dialogo sui numeri primi: Giornata undicesima, nella quale si discute delle recenti novità - Maddmaths!"
  author: Alessandro Zaccagnini
  site: maddmaths.simai.eu
  url: https://maddmaths.simai.eu/divulgazione/rubriche/dialogo-numeri-primi/dialogo-sui-numeri-primi-11/
anchor: la formula di Gauss si allontana dal valore esatto dei numeri primi fino ad \(N\) di una quantità
anchor_check: exact
quiz:
  q: In termini di accuratezza della formula di Gauss per contare i numeri primi, a che cosa equivale la congettura di Riemann?
  a: A dire che l'errore della formula di Gauss, in valore assoluto, non supera la radice di N per il logaritmo di N, a meno di una costante abbastanza grande.
deep: Riemann non enunciò la congettura come proprietà dei numeri primi ma della funzione zeta, dicendo che gli sembrava probabile senza saperla dimostrare. Eulero, un secolo prima, aveva legato primi e zeta solo per valori reali della variabile maggiori di 1. Riemann la studiò invece con variabile complessa (una variabile che assume valori complessi, cioè con parte reale e immaginaria), e scoprì che la posizione dei suoi zeri, i punti in cui si annulla, limita l'errore della stima di Gauss.
prompt_version: v8
model: claude-sonnet-5-5
created: 2027-01-02T02:20:23.731Z
---

# Riemann dice quanto sbaglia la stima di Gauss

Alla fine del Settecento Legendre e Gauss proposero due formule per stimare quanti numeri primi non superano un intero N molto grande. Quella di Gauss è molto più accurata, ma non esatta. Che il rapporto tra il valore vero e la stima tenda a 1 fu dimostrato solo alla fine dell'Ottocento, da de la Vallée Poussin e Hadamard. Restava da capire quanto in fretta ci si avvicini. Nel Dialogo sui numeri primi di Alessandro Zaccagnini si ricorda che von Koch mostrò un'equivalenza: la congettura di Riemann sugli zeri della funzione zeta (una funzione che collega i numeri primi a una somma infinita) equivale a dire che ==l'errore della formula di Gauss non supera la radice di N per il logaritmo di N==, a meno di una costante abbastanza grande.
