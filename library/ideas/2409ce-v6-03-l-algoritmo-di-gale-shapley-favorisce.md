---
id: 2409ce-v6-03-l-algoritmo-di-gale-shapley-favorisce
lang: it
kind: concetto
context: Gale e Shapley, algoritmo di accettazione differita
topics:
  - matematica
  - economia
subtopics:
  - teoria-dei-giochi
  - probabilita-statistica
source:
  id: 2409ce0aeed8
  lang: en
  title: Formal Approaches to Social Procedures
  author: Jan van Eijck, Rineke Verbrugge, Dominik Klein
  site: plato.stanford.edu
  url: https://plato.stanford.edu/entries/social-procedures/
anchor: the Gale-Shapley matching algorithm is hugely favourable to the party that is doing the proposing
anchor_check: exact
quiz:
  q: Nell'algoritmo di Gale-Shapley, quale dei due gruppi ottiene il miglior abbinamento stabile possibile?
  a: Il gruppo che fa le proposte, perché ogni proposta viene fatta seguendo l'ordine delle proprie preferenze.
deep: "L'esempio classico è quello dei matrimoni, ma lo stesso schema è stato usato per abbinare studenti di tango con leader e follower e per assegnare studenti a tesi con relatori. Il fatto che lo stesso algoritmo funzioni in contesti così diversi mostra quanto la struttura formale possa essere separata dal problema sociale. Resta però un limite: i partecipanti possono manipolare il risultato dichiarando preferenze false."
image_subjects:
  - it:Algoritmo di Gale-Shapley
  - en:Stable marriage problem
  - en:Lloyd Shapley
image_miss: "voce inesistente: it:Algoritmo di Gale-Shapley · voce senza immagine libera: en:Stable matching problem, e voce senza immagine libera: it:Problema del matrimonio stabile · immagine troppo piccola (284 px): Shapley,_Lloyd_(1980).jpg"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T14:47:25.707Z
---

# L'algoritmo di Gale-Shapley favorisce chi propone

L'algoritmo di Gale-Shapley trova sempre un abbinamento stabile tra due insiemi di uguale grandezza, in cui nessuna coppia preferirebbe stare insieme invece che con il proprio partner attuale. Nel processo, chi fa le proposte scorre la propria lista in ordine di preferenza, mentre chi riceve può accettare una proposta e poi sostituirla con una migliore. Il risultato è che il gruppo che propone ottiene il miglior abbinamento stabile possibile per sé.
