---
id: 45a6ab-v8-04-un-algoritmo-subesponenziale-per-3sat-usa
lang: it
kind: metodo
context: Gli algoritmi di OpenAI e Anthropic per 3SAT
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
anchor: It outputs the permanent you want when x = 0.
anchor_check: exact
quiz:
  q: Come l'approccio di OpenAI per 3SAT usa l'interpolazione polinomiale per calcolare il permanente di una matrice?
  a: Cerca un polinomio che vale il permanente voluto in x = 0 e passa per valori facili da calcolare in altri punti; da questi lo ricostruisce e lo valuta in 0.
deep: "Gli algoritmi non si limitano a decidere se un'istanza di 3SAT abbia soluzione: ne contano anche le soluzioni, un problema che O'Donnell definisce molto più difficile. Gli ingredienti erano noti da tempo, ma sono migliaia, e come il modello di OpenAI abbia trovato la combinazione giusta è per Daniel Lokshtanov la parte che sembra disumana. L'algoritmo di Anthropic ha punti in comune con questo, ma anche differenze importanti."
image_subjects:
  - en:Boolean satisfiability problem
  - en:Polynomial interpolation
  - en:Permanent (mathematics)
image_miss: "voce senza immagine libera: en:Boolean satisfiability problem, e voce senza immagine libera: it:Soddisfacibilità booleana · voce senza immagine libera: en:Polynomial interpolation, e voce senza immagine libera: it:Interpolazione polinomiale · voce senza immagine libera: en:Permanent (mathematics), e voce senza immagine libera: it:Permanente (matematica)"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-22T02:20:24.657Z
---

# Un algoritmo subesponenziale per 3SAT usa l'interpolazione polinomiale

OpenAI e Anthropic hanno presentato separatamente algoritmi per 3SAT (il problema di soddisfare un insieme di regole logiche) in tempo subesponenziale. Secondo Ryan O'Donnell, quello di OpenAI traduce 3SAT nel calcolo del permanente di una matrice, una semplice combinazione aritmetica dei suoi elementi, problema anch'esso privo di algoritmi subesponenziali noti. L'algoritmo cerca un polinomio che per x = 0 dà il permanente voluto e che per altri valori di x passa per «isole di facilità», dove il permanente è facile da calcolare. Con l'interpolazione polinomiale (trovare la funzione polinomiale che passa per punti dati), come due punti bastano a trovare una retta, quei valori ricostruiscono l'intero polinomio, che si valuta in 0. ==Il risultato si traduce poi di nuovo in una risposta su 3SAT.==
