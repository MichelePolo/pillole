---
id: 2409ce-v6-02-un-ciclo-di-ritagli-rende-equa
lang: it
kind: metodo
context: La procedura di Banach-Knaster, analizzata da Rohit Parikh
topics:
  - filosofia
  - matematica
subtopics:
  - logica-fondamenti
  - teoria-dei-giochi
source:
  id: 2409ce0aeed8
  lang: en
  title: Formal Approaches to Social Procedures
  author: Jan van Eijck, Rineke Verbrugge, Dominik Klein
  site: plato.stanford.edu
  url: https://plato.stanford.edu/entries/social-procedures/
anchor: Continue to trim the piece until there are no further objections about the size.
anchor_check: exact
quiz:
  q: Nella procedura Banach-Knaster per dividere una torta tra tre o più persone, che cosa deve restare vero a ogni passo perché la divisione sia dimostrabilmente equa?
  a: Che la parte rimanente della torta resti abbastanza grande per il numero di persone ancora in gioco.
deep: "La dimostrazione di equità usa metodi presi dall'informatica teorica: si verifica che una proprietà, cioè che il resto della torta basti per k persone, sia preservata da ogni azione di ritaglio. Parikh ha usato una logica dei giochi per questo. Il metodo è utile anche oltre la torta, perché mostra come si possa dimostrare la correttezza di una procedura sociale come si fa con un algoritmo."
image_subjects:
  - en:Fair division
  - en:Hugo Steinhaus
  - it:Torta
image:
  key: 58a573e431d38fee3c3c29ef.webp
  w: 800
  h: 533
  credit: Fir0002
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Birthday_cake.jpg
  article: it:Torta
  subject: Torta di compleanno con candeline
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T14:47:25.707Z
---

# Un ciclo di ritagli rende equa la divisione della torta

Per dividere una torta tra tre o più persone in modo equo, si può usare una procedura in cui chi ha tagliato propone la propria fetta e gli altri possono obiettare, ritagliandone una porzione da restituire al resto. Il ciclo continua finché nessuno obietta, poi si passa a un gruppo più piccolo. Un'idea chiave è l'invariante: la parte rimanente resta sempre abbastanza grande per le persone che restano. ==Se questa proprietà si conserva a ogni passo, la divisione è equa==.
