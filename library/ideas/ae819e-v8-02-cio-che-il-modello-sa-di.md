---
id: ae819e-v8-02-cio-che-il-modello-sa-di
lang: it
kind: concetto
context: Simon Willison e la memoria di ChatGPT
topics:
  - ai
subtopics:
  - modelli-linguistici
  - sicurezza-allineamento
source:
  id: ae819e39d3f5
  lang: en
  title: GPT-6.3 Astra is a beast at video creation and 3D modeling
  author: Simon Willison
  site: Simon Willison’s Weblog
  url: https://simonwillison.net/2026/Dec/13/astra-is-a-beast/
anchor: the ChatGPT memory feature had injected notes about pelicans on bicycles
anchor_check: exact
quiz:
  q: Nell'esperimento di Simon Willison con GPT-6.3 Astra, perché il modello ha inserito un pellicano in bicicletta, il suo test abituale?
  a: "Perché la funzione di memoria di ChatGPT aveva inserito nella conversazione, senza che lui lo chiedesse, note sulle conversazioni precedenti: non era conoscenza appresa nell'addestramento."
deep: "Interrogato sul perché del pellicano, il modello ha risposto che era un omaggio voluto: sapeva da conversazioni passate che quel soggetto è il benchmark (test di confronto) preferito dell'utente. Le note iniettate comprendevano anche una lista, lunga in modo allarmante, di altri elementi di contesto personale, inseriti senza alcuna richiesta da parte sua."
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - en:ChatGPT
  - en:Simon Willison
image:
  key: 4efc93679d137bfe82cdbf4c.webp
  w: 800
  h: 889
  credit: Paul Downey from Berkhamsted, UK
  license: CC BY 2.0
  page: https://commons.wikimedia.org/wiki/File:Simon_Willison_(2929211382)_(cropped).jpg
  article: en:Simon Willison
  subject: Simon Willison
  focus:
    x: 0.46
    y: 0.52
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-14T02:21:04.641Z
---

# Ciò che il modello sa di te può venire dalla memoria

Nel video di Astra compariva un pellicano in bicicletta, il test abituale con cui Simon Willison mette alla prova i modelli di intelligenza artificiale, chiedendo loro di disegnarlo scrivendo codice. Per un attimo Willison ha pensato che il modello avesse imparato il suo test durante l'addestramento, cioè che fosse finito nei pesi (i parametri numerici in cui il modello conserva ciò che ha appreso). Invece la funzione di memoria di ChatGPT aveva inserito nella conversazione, in modo invisibile e senza che lui lo chiedesse, note tratte dalle conversazioni precedenti. ==Quando un modello sembra conoscere un tuo dettaglio, può trattarsi di contesto iniettato dalla memoria e non di conoscenza interiorizzata.== Willison dichiara di continuare a non apprezzare questa funzione.
