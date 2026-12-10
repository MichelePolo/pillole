---
id: 536828-v6-02-il-controllo-formale-non-sostituisce-gli
lang: it
kind: metodo
context: Lean, il controllo formale delle dimostrazioni
topics:
  - matematica
subtopics:
  - logica-fondamenti
source:
  id: 536828afd3a0
  lang: it
  title: L'AI mette le sue mani anche sulla Congettura di Poincaré (in 4D) - Maddmaths!
  author: Redazione
  site: maddmaths.simai.eu
  url: https://maddmaths.simai.eu/news-2/lai-mette-le-sue-mani-anche-sulla-congettura-di-poincare/
anchor: nessuno ha ancora confermato che il controllo funzioni
anchor_check: exact
quiz:
  q: Nella verifica di una dimostrazione con Lean, perché un controllo formale non basta da solo?
  a: Perché controlla solo ciò che è stato formalizzato, dipende dal corretto funzionamento del programma e non sostituisce la lettura degli specialisti.
deep: "Il rischio è pratico: un programma come Lean controlla le regole del linguaggio in cui la dimostrazione è scritta, quindi un errore può nascondersi nel modo in cui il problema è tradotto in formule. Nel caso discusso, il controllo non aveva ancora conferme indipendenti, e nessun topologo aveva controllato i manoscritti. Una dimostrazione importante passa di solito da più verifiche diverse, umane e meccaniche, prima di essere accettata dalla comunità."
image_subjects:
  - en:Lean (proof assistant)
  - en:Automated theorem proving
image_miss: "en:Lean (proof assistant): immagine già usata da 3 idee · voce senza immagine libera: en:Automated theorem proving, e voce senza immagine libera: it:Dimostrazione automatica di teoremi"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T14:47:25.532Z
---

# Il controllo formale non sostituisce gli specialisti

Una dimostrazione matematica può essere scritta in un linguaggio come Lean, che controlla ogni passo in modo meccanico. Questo tipo di verifica, però, non chiude la questione da solo: un controllo formale verifica soltanto ciò che è stato formalizzato, e il suo risultato dipende dal fatto che il programma funzioni correttamente. ==Il controllo formale non sostituisce gli specialisti==, che leggono il ragionamento, ne cercano le falle e ne valutano il senso. Nel caso discusso, la verifica in Lean riguardava solo l'esistenza di una sfera esotica e seguiva una strada diversa da quella degli articoli, quindi non copriva le oltre 450 pagine dei manoscritti.
