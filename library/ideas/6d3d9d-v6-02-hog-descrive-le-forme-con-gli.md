---
id: 6d3d9d-v6-02-hog-descrive-le-forme-con-gli
lang: it
kind: metodo
context: Dalal e Triggs, il descrittore HOG
topics:
  - ai
  - tecnologia
subtopics:
  - agenti
  - altro
source:
  id: 6d3d9dca0d80
  lang: en
  title: "Object Detection for Dummies Part 1: Gradient Vector, HOG, and SS"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-10-29-object-recognition-part-1/
anchor: The Histogram of Oriented Gradients (HOG) is an efficient way to extract features
anchor_check: exact
quiz:
  q: Nel descrittore HOG, come viene assegnata la magnitudo di un gradiente la cui direzione cade tra due intervalli?
  a: Viene divisa proporzionalmente tra i due intervalli vicini, invece di finire tutta nell'intervallo più vicino.
deep: "La scelta di ignorare il segno del gradiente, cioè di usare 0-180 gradi invece di 0-360, è pratica e deriva da esperimenti empirici. La suddivisione proporzionale rende l'istogramma più stabile quando l'immagine subisce piccole deformazioni. Il metodo non usa reti neurali: le caratteristiche sono scelte a mano, e il classificatore impara solo sopra di esse."
image_subjects:
  - en:Histogram of oriented gradients
  - en:Object detection
image_miss: "immagine troppo piccola (120 px): Pedestrian_gradient.jpg · en:Object detection: immagine già usata da 3 idee"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T18:19:23.775Z
---

# HOG descrive le forme con gli orientamenti dei bordi

L'Histogram of Oriented Gradients trasforma un'immagine in un vettore di caratteristiche utile per riconoscere oggetti. L'immagine viene divisa in celle di 8x8 pixel e, in ogni cella, la magnitudo dei gradienti viene sommata in 9 intervalli di direzione tra 0 e 180 gradi. Un gradiente tra due intervalli viene diviso proporzionalmente tra i due. Infine i blocchi di celle vengono normalizzati e concatenati in un unico vettore, che poi può essere dato a un classificatore come una SVM.
