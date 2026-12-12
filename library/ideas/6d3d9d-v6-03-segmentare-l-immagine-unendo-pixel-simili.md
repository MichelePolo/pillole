---
id: 6d3d9d-v6-03-segmentare-l-immagine-unendo-pixel-simili
lang: it
kind: metodo
context: Felzenszwalb e Huttenlocher, la segmentazione su grafo
topics:
  - matematica
  - tecnologia
subtopics:
  - geometria-topologia
  - architettura-software
source:
  id: 6d3d9dca0d80
  lang: en
  title: "Object Detection for Dummies Part 1: Gradient Vector, HOG, and SS"
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-10-29-object-recognition-part-1/
anchor: segmenting an image into similar regions using a graph-based approach
anchor_check: exact
quiz:
  q: Nella segmentazione su grafo di Felzenszwalb, quando due componenti vengono unite?
  a: Quando il peso dell'arco che le collega è piccolo rispetto alle differenze interne delle due componenti.
deep: "Il parametro k regola la dimensione delle regioni: con valori più alti si ottengono componenti più grandi. In una foto del 2013 del cestista Manu Ginobili, usata come esempio, la stessa tecnica con k=100 isola la chiazza calva, mentre con k=1000 le regioni diventano più grandi e grossolane. L'algoritmo è anche la fase di inizializzazione della Selective Search, che lo usa come punto di partenza per proporre regioni candidate."
image_subjects:
  - en:Image segmentation
  - en:Pixel
image_miss: "revisione delle immagini della notte del 12 dicembre 2026: non pertinente o illeggibile"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T18:19:23.779Z
---

# Segmentare l'immagine unendo pixel simili

La segmentazione di Felzenszwalb tratta l'immagine come un grafo in cui ogni pixel è un vertice e gli archi pesano la differenza tra pixel vicini. Si parte con ogni pixel in una componente separata e, ordinando gli archi per peso crescente, si uniscono due componenti quando il peso dell'arco che le collega è piccolo rispetto alle loro differenze interne. In questo modo le regioni simili si fondono e quelle diverse restano separate, con una segmentazione che si adatta alla struttura dell'immagine.
