---
id: 87ed01-v3-06-il-calcolo-nascosto-puo-aiutare-senza
lang: it
kind: concetto
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 87ed01723e4f
  lang: en
  title: Why We Think
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2025-05-01-thinking/
anchor: thinking tokens or pause tokens in above experiments do not carry any extra information or add many new parameters
anchor_check: exact
quiz:
  q: Perché i token di pausa possono migliorare le prestazioni pur non contenendo informazione?
  a: Perché aumentano il calcolo e i cicli di elaborazione disponibili al modello prima della risposta.
image_subjects:
  - en:Large language model
image_miss: "en:Large language model: immagine già usata da 58 idee"
deep: "Un token che non porta parole, usato come pausa, può migliorare le prestazioni semplicemente perché offre al modello più calcolo. Ne discende che una parte del vantaggio non sta nel ragionamento scritto, ma nel tempo di elaborazione in sé. Il beneficio però non è automatico: il modello deve essere addestrato con quei token, e il risultato cambia a seconda del compito."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-05T07:14:27.418Z
---

# Il calcolo nascosto può aiutare senza parole

Secondo l'autore, token di pausa o di pensiero, che non portano informazione linguistica, possono migliorare le prestazioni perché aumentano il calcolo disponibile al modello. Questo mostra che una parte del beneficio dipende dal tempo di elaborazione in sé e non solo dal contenuto del ragionamento scritto. Il limite è che il modello deve essere addestrato con questi token, e che il risultato dipende dal tipo di compito.
