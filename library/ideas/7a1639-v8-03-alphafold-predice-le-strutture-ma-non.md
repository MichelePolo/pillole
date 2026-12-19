---
id: 7a1639-v8-03-alphafold-predice-le-strutture-ma-non
lang: it
kind: concetto
context: Gregor Greslehner, i limiti di AlphaFold
topics:
  - biologia
  - ai
subtopics:
  - genetica
  - modelli-linguistici
source:
  id: 7a1639c52606
  lang: en
  title: AI is a good scientific tool – no more, but also no less
  author: Gregor Greslehner
  site: Aeon
  url: https://aeon.co/essays/ai-is-a-good-scientific-tool-no-more-but-also-no-less
anchor: the picture of a perfect 1:1 correspondence between a protein’s amino acid sequence and its three-dimensional shape is overly simplistic and, in many instances, violated.
anchor_check: exact
quiz:
  q: Perché secondo Greslehner AlphaFold, pur predicendo bene le strutture, non ha risolto il problema del ripiegamento delle proteine?
  a: Perché è stato progettato solo per predire la forma dalla sequenza e non spiega come e perché le proteine si ripiegano; ha inoltre punti ciechi, e la corrispondenza uno a uno tra sequenza e struttura non sempre vale.
deep: "La dinamica conta: secondo Greslehner, in base al tempo che i tRNA (molecole che portano gli amminoacidi alla catena in crescita) impiegano ad aggiungere un amminoacido, perfino sequenze identiche possono ripiegarsi in modo diverso. Le predizioni vanno comunque verificate sperimentalmente, perché questi strumenti tendono ad «allucinare», cioè a produrre risultati plausibili ma sbagliati. Restano comunque buone ipotesi di partenza, e alcuni progetti per determinare una singola struttura sono diventati superflui."
image_subjects:
  - en:AlphaFold
  - en:Protein folding
  - en:Nobel Prize in Chemistry
image_miss: "en:AlphaFold: immagine già usata da un'idea della stessa fonte · en:Protein folding: immagine già usata da un'idea della stessa fonte · licenza non ammessa (PD-US): Nobel_Prize.png"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T00:35:20.872Z
---

# AlphaFold predice le strutture ma non risolve il ripiegamento

AlphaFold prevede con grande accuratezza la forma tridimensionale delle proteine a partire dalla sequenza di amminoacidi, e i suoi ideatori hanno vinto metà del Nobel per la chimica 2024. Ma Gregor Greslehner sostiene che non abbia risolto il problema del ripiegamento, cioè come e perché le proteine assumano quella forma. Lo strumento è stato progettato solo per la parte predittiva, e ha punti ciechi: proteine multimeriche (formate da più catene) e transmembrana (che attraversano la membrana della cellula), modificazioni dopo la sintesi, aiuto dei chaperoni (proteine che assistono il ripiegamento), proteine intrinsecamente non strutturate (prive di una forma fissa), dinamica del ripiegamento. ==Il rapporto uno a uno tra sequenza e forma è una semplificazione.==
