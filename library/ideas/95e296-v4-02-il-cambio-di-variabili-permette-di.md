---
id: 95e296-v4-02-il-cambio-di-variabili-permette-di
lang: it
kind: metodo
topics:
  - matematica
subtopics:
  - probabilita-statistica
source:
  id: 95e296d541c5
  lang: en
  title: Flow-based Deep Generative Models
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-10-13-flow-models/
anchor: The function f is invertible, so z=f^{-1}(x)
anchor_check: near
quiz:
  q: Che cosa serve per calcolare la densità di una variabile ottenuta da un'altra con una trasformazione invertibile?
  a: Serve la densità della variabile originale moltiplicata per il valore assoluto del determinante dello Jacobiano dell'inversa.
image_subjects:
  - en:Jacobian matrix and determinant
image_miss: "voce senza immagine libera: en:Jacobian matrix and determinant, e voce senza immagine libera: it:Matrice jacobiana"
deep: "La conseguenza pratica è che la probabilità non si perde nella trasformazione: cambia solo la scala con cui è distribuita. Dove lo spazio si dilata, la densità diminuisce; dove si contrae, aumenta. Chi conosce la formula del cambio di variabile dell'integrale ritrova qui la stessa logica, applicata però a una distribuzione intera."
deep_from: idea
prompt_version: v4
model: claude-haiku-5-5
created: 2026-12-03T00:37:50.156Z
---

# Il cambio di variabili permette di trasformare densità di probabilità

Se una variabile z ha una densità nota e la si trasforma con una funzione invertibile x = f(z), la densità di x si ricava moltiplicando la densità originale per il valore assoluto del determinante dello Jacobiano dell'inversa. Il determinante misura quanto la trasformazione dilata o contrae lo spazio. Questa regola è il fondamento matematico di tutti i modelli a flusso, perché collega in modo esatto la probabilità prima e dopo la trasformazione.
