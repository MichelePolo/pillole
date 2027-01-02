---
id: e63a1e-v8-03-le-celle-lstm-permettono-alle-reti
lang: it
kind: concetto
context: Le reti ricorrenti e le celle LSTM
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: e63a1e66232d
  lang: en
  title: An Overview of Deep Learning for Curious People
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-06-21-overview/
anchor: It is smart enough to learn for how long it should memorize the old information, when to forget, when to make use of the new data
anchor_check: exact
quiz:
  q: Quale limite delle reti ricorrenti semplici risolve la cella LSTM?
  a: "Il rischio di perdere le dipendenze a lungo termine: la cella impara per quanto conservare le informazioni, quando dimenticarle e come combinarle con il nuovo ingresso."
deep: "La cella LSTM ha una struttura interna molto più complessa del neurone semplice: impara anche quando usare i dati nuovi e come combinarli con la memoria vecchia. Andrej Karpathy (ricercatore di intelligenza artificiale) ne ha mostrato la forza con un modello a livello di carattere: senza conoscere alcun vocabolario inglese, ha imparato le relazioni tra caratteri per formare parole e poi frasi, con buoni risultati anche con pochi dati."
image_subjects:
  - it:Long short-term memory
  - en:Long short-term memory
  - it:Rete neurale ricorrente
image:
  key: 39a37d50ecec6e08ed9c30ad.webp
  w: 800
  h: 434
  credit: Tokenzero
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Long_short-term_memory_(LSTM)_cell.svg
  article: en:Long short-term memory
  subject: Cella di una rete LSTM
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-17T02:23:40.899Z
---

# Le celle LSTM permettono alle reti di ricordare a lungo

Una rete neurale ricorrente (RNN) elabora una sequenza un elemento alla volta e passa lo stato aggiornato al passo successivo, così può gestire contesti sparsi nel tempo. Ma i semplici neuroni che combinano linearmente ingresso e stato precedente perdono facilmente le dipendenze a lungo termine: se una frase inizia con «Alice lavora presso…», il modello può dimenticare il nome e sbagliare il pronome più avanti. Per questo i ricercatori hanno creato la cella LSTM (long short-term memory), ==capace di imparare per quanto tempo conservare un'informazione e quando dimenticarla==.
