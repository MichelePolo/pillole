---
id: dd6e31-v3-05-i-sistemi-semplici-devono-restare-semplici
lang: it
kind: concetto
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: dd6e31229501
  lang: en
  title: We are destroying software
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/145
anchor: simple things should be simple to accomplish, in any system
anchor_check: exact
quiz:
  q: Che cosa intende l'autore quando dice che i sistemi devono saper scalare verso il basso?
  a: Che anche i compiti semplici devono restare semplici da svolgere, in qualunque sistema.
image_subjects:
  - en:Scalability
  - en:Software architecture
image_miss: "tolta in revisione: illeggibile in una card"
deep: Il criterio che conta è la distanza tra il compito più semplice e il modo in cui il sistema lo affronta. Se un'architettura complessa costringe a passare da molti livelli per un'operazione elementare, la potenza aggiunta si paga in attrito quotidiano. Scalare verso l'alto e restare utilizzabili in piccolo sono due capacità distinte, e la seconda si perde senza che nessuno se ne accorga.
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-19T10:28:35.956Z
---

# I sistemi semplici devono restare semplici da usare

Un buon sistema deve rendere facili le cose semplici, qualunque sia la sua dimensione. Quando l'architettura cresce al punto da non permettere più di svolgere compiti elementari in modo diretto, il software perde una parte del suo valore. ==La scalabilità non dovrebbe mai costare la semplicità dei casi d'uso base==. L'autore critica i sistemi che non sanno più scalare verso il basso, cioè adattarsi a usi piccoli e immediati.
