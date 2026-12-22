---
id: 45a6ab-v8-02-3sat-traduce-in-se-ogni-problema
lang: it
kind: concetto
context: Richard Karp e il problema 3SAT
topics:
  - matematica
subtopics:
  - logica-fondamenti
source:
  id: 45a6ab484b57
  lang: en
  title: Disproof of a Flagship Hypothesis Leaves Computer Scientists Reeling
  author: Erica Klarreich
  site: Quanta Magazine
  url: https://www.quantamagazine.org/disproof-of-a-flagship-hypothesis-leaves-computer-scientists-reeling-20261221/
anchor: So a fast algorithm for 3SAT — if one exists — would also solve all the other problems in NP.
anchor_check: exact
quiz:
  q: Che cosa implicherebbe un algoritmo veloce, cioè polinomiale, per il problema 3SAT?
  a: Risolverebbe in modo efficiente tutti i problemi di NP, perché ciascuno si può tradurre in 3SAT.
deep: "I ricercatori traducono spesso altri problemi in 3SAT per risolverli, e hanno costruito programmi potenti che risolvono in modo efficiente la maggior parte dei rompicapo SAT del mondo reale; esiste perfino una gara annuale. Nessuno però ha mai creato un risolutore garantito polinomiale per ogni caso possibile. Se 3SAT non ha un risolutore veloce, allora P è diverso da NP: è ciò che i più credono, ma nessuno lo dimostra."
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-22T02:20:24.657Z
---

# 3SAT traduce in sé ogni problema di NP

Il problema SAT si può immaginare così: ci sono interruttori accesi o spenti e un elenco di regole, del tipo «se l'interruttore 17 è spento e il 22 è acceso, il 152 deve essere acceso». Si chiede se esista una configurazione che rispetta tutte le regole; quando ogni regola coinvolge al massimo tre interruttori, si parla di 3SAT. Nel 1972 Richard Karp dimostrò che 3SAT è NP-completo: ogni problema di NP si può tradurre in modo efficiente in un problema 3SAT. ==Un algoritmo veloce per 3SAT risolverebbe quindi tutti gli altri problemi di NP.== Per questo, dice Virginia Vassilevska Williams, 3SAT è come un linguaggio universale.
