---
id: c39f45-v6-02-il-determinante-e-molto-piu-facile
lang: it
kind: dato
context: Determinante e permanente, il costo di calcolo
topics:
  - matematica
subtopics:
  - altro
source:
  id: c39f45be46e8
  lang: en
  title: Determinant, Permanent, Immanant
  author: John D. Cook
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/09/determinant-permanent-immanant/
anchor: The determinant can be computed in O(n³) time using Gaussian elimination with partial pivoting.
anchor_check: exact
quiz:
  q: Perché il determinante e il permanente, pur definiti in modo simile, hanno costi di calcolo così diversi?
  a: Il determinante ammette l'eliminazione gaussiana, che lo calcola in O(n³); per il permanente non esiste un'analoga scorciatoia e i metodi noti sono esponenziali.
deep: Il permanente è difficile da calcolare anche in pratica, non solo nella definizione. Le stime migliori erano O*(2^n), dove l'asterisco nasconde solo fattori polinomiali. Un recente risultato di Radu Curticapean l'ha migliorato di pochissimo, ma si tratta di un risultato galattico, cioè senza effetti pratici per problemi reali. Il confronto resta quindi tra un calcolo polinomiale e uno esponenziale.
image_subjects:
  - en:Gaussian elimination
  - it:Eliminazione gaussiana
  - it:Determinante
image_miss: "immagine troppo piccola (284 px): Gaussian_elimination_animated.gif · voce senza immagine libera: it:Metodo di eliminazione di Gauss, e immagine troppo piccola (284 px): Gaussian_elimination_animated.gif · pagina di disambiguazione: it:Determinante"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T08:22:36.543Z
---

# Il determinante è molto più facile da calcolare

Il determinante di una matrice n×n si calcola con l'eliminazione gaussiana con pivoting parziale in tempo O(n³), cioè cresce con il cubo della dimensione. La definizione diretta richiederebbe n! termini, impraticabile già per matrici modeste. Il permanente, pur definito quasi allo stesso modo, non ha un'analoga scorciatoia: i migliori algoritmi noti restano esponenziali, circa 2^n. ==La somiglianza nella definizione non implica una somiglianza nel costo di calcolo.==
