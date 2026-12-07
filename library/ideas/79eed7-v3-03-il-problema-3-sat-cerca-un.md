---
id: 79eed7-v3-03-il-problema-3-sat-cerca-un
lang: it
kind: concetto
topics:
  - matematica
  - tecnologia
subtopics:
  - logica-fondamenti
  - architettura-software
source:
  id: 79eed7982051
  lang: it
  title: L'Exponential Time Hypothesis è falsa - Maddmaths!
  author: AILAxMaddMaths!
  site: maddmaths.simai.eu
  url: https://maddmaths.simai.eu/ailaxmaddmaths/lexponential-time-hypothesis-e-falsa/
anchor: Il problema 3-SAT consiste nel decidere se, data una 3-CNF, questa ha un assegnamento che la renda vera
anchor_check: near
quiz:
  q: Che cosa rende un problema come 3-SAT difficile da risolvere ma facile da verificare?
  a: Trovare un assegnamento soddisfacente richiede in apparenza una ricerca estesa, mentre per controllare un assegnamento proposto basta verificare i vincoli uno per uno.
image_subjects:
  - en:Boolean satisfiability problem
  - it:Problema di soddisfacibilità booleana
image_miss: "voce senza immagine libera: en:Boolean satisfiability problem, e voce senza immagine libera: it:Soddisfacibilità booleana · voce senza immagine libera: it:Soddisfacibilità booleana, e voce senza immagine libera: en:Boolean satisfiability problem"
deep: In 3-SAT trovare un assegnamento di vero e falso che soddisfi tutte le clausole può richiedere di esplorare un numero enorme di combinazioni, mentre controllare una proposta è immediato. Questa asimmetria è ciò che caratterizza la classe NP e spiega perché il problema è tanto studiato. Un risultato su di esso non resta isolato, perché molti altri problemi si lasciano ricondurre a lui. Per chi si occupa di algoritmi, è un banco di prova dove la difficoltà di cercare e la facilità di verificare si incontrano.
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-24T12:37:02.262Z
---

# Il problema 3-SAT cerca un assegnamento di verità

Data una formula logica in forma normale congiuntiva con al più tre letterali per clausola, il problema chiede se esista un assegnamento di vero e falso alle variabili che la renda vera. È un problema di tipo puzzle: è difficile trovare la soluzione, ma è facile verificare che una proposta soddisfi i vincoli. Questa combinazione di difficoltà nel cercare e facilità nel controllare è tipica dei problemi della classe NP, e rende 3-SAT un rappresentante centrale di molti problemi.
