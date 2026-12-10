---
id: 8a21c0-v6-02-davanti-all-incertezza-conviene-provare-l
lang: it
kind: metodo
context: Lilian Weng, sugli algoritmi UCB
topics:
  - matematica
subtopics:
  - probabilita-statistica
source:
  id: 8a21c0acfb00
  lang: en
  title: The Multi-Armed Bandit Problem and Its Solutions
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-01-23-multi-armed-bandit/
anchor: actions with higher uncertainty are favored because they can provide higher information gain.
anchor_check: exact
quiz:
  q: Nell'algoritmo UCB, perché un'opzione provata pochissime volte riceve un bonus alto?
  a: Perché l'incertezza sul suo valore è ancora grande, quindi potrebbe nascondere un'opzione migliore di quelle già note.
deep: Il limite superiore nasce dalla disuguaglianza di Hoeffding, che vale per qualunque distribuzione limitata tra zero e uno, senza ipotesi preliminari. Se invece si conosce la forma della distribuzione, come nel caso gaussiano, il limite può essere più stretto e preciso. Il prezzo di questa prudenza è che l'algoritmo esplora anche opzioni che si rivelano poi mediocri.
image_subjects:
  - en:Multi-armed bandit
  - it:Intervallo di confidenza
  - it:Apprendimento per rinforzo
image:
  key: 2e618d23390eb006d2dcdf4f.webp
  w: 800
  h: 800
  credit: FRuDIxAFLG
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Normal_distribution_50%25_CI_illustration.svg
  article: en:Confidence interval
  subject: Intervalli di confidenza al 50%
  bg: "#ffffff"
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T14:47:25.714Z
---

# Davanti all'incertezza, conviene provare l'opzione ignota

Quando un'opzione è poco conosciuta, la stima attuale del suo valore è poco affidabile. Gli algoritmi UCB (Upper Confidence Bounds) affrontano il problema dando a ogni azione un limite superiore che cresce con l'incertezza: un'opzione provata poche volte riceve un bonus alto e viene scelta per capire se potrebbe essere la migliore. Man mano che i tentativi si accumulano, il bonus si riduce e la scelta si basa sempre più sui dati. ==Il punto è essere ottimisti dove si sa poco==, non dove si sa già molto.
