---
id: 9d22cc-v6-01-una-dimostrazione-puo-essere-controllata-da
lang: it
kind: metodo
context: Il linguaggio Lean per la matematica
topics:
  - matematica
  - tecnologia
subtopics:
  - logica-fondamenti
source:
  id: 9d22cc987802
  lang: it
  title: Forse l'AI ha risolto l'ennesimo difficilissimo problema matematico
  site: Il Post
  url: https://www.ilpost.it/2026/12/09/due-ai-problema-matematico-poincare/
anchor: un linguaggio di programmazione che permette di esprimere gli enunciati matematici in modo che un computer possa provare che ogni passaggio logico è valido
anchor_check: exact
quiz:
  q: Che cosa permette di fare un linguaggio come Lean applicato a una dimostrazione matematica?
  a: Permette a un computer di verificare che ogni passaggio logico sia valido, senza dover controllare a mano ogni riga.
deep: "Il limite è che il programma verifica la correttezza formale, non dice se la dimostrazione risponde alla domanda giusta: l'enunciato deve comunque essere scritto nel modo corretto. La fonte sottolinea che la verifica in Lean permette ai matematici di confermare o smentire in prima approssimazione un risultato. Una dimostrazione di OpenAI non formalizzata in Lean, invece, non era ancora stata verificata al momento dell'articolo."
image_subjects:
  - en:Lean (proof assistant)
  - it:Dimostrazione automatica
  - en:Automated theorem proving
image:
  key: 6196585deb6f771ba95fb6c8.webp
  w: 800
  h: 384
  credit: Lean
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Lean_logo2.svg
  article: en:Lean (proof assistant)
  subject: Logo di Lean
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T14:47:25.403Z
---

# Una dimostrazione può essere controllata da un computer

Un enunciato matematico può essere scritto in un linguaggio formale, cioè in una forma che un programma sa leggere. Il programma controlla poi passo dopo passo che ogni deduzione segua dalle precedenti secondo le regole della logica. Se il codice viene accettato, la dimostrazione risulta corretta senza che si debba fidarsi del suo autore. Nel caso citato dalla fonte, due dimostrazioni sulla congettura di Poincaré in quattro dimensioni liscia sono state formalizzate in Lean, il linguaggio che permette questo controllo. ==La verifica meccanica diventa così una prova indipendente.==
