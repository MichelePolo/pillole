---
id: 8afd95-v8-02-una-restrizione-di-sicurezza-puo-escludere
lang: it
kind: concetto
context: Simon Willison, il blocco di Anthropic
topics:
  - ai
subtopics:
  - sicurezza-allineamento
  - ai-e-lavoro
source:
  id: 8afd950883a7
  lang: en
  title: Claude 5.6 Sonnet and Opus, provided Anthropic will let them work for you
  author: Simon Willison
  site: Simon Willison’s Weblog
  url: https://simonwillison.net/2026/Dec/21/claude-5-6/
anchor: They’re framing this as a safety issue, but it’s hard not to see this as them pulling up the ladder behind them
anchor_check: exact
quiz:
  q: Quale doppia lettura dà Simon Willison del blocco di Anthropic sulla ricerca sul pretraining?
  a: Anthropic lo presenta come una misura di sicurezza, ma per Willison impedisce anche ai ricercatori esterni di usare Claude per recuperare terreno, mentre i modelli interni restano senza limiti.
deep: "Willison colloca la questione nel miglioramento ricorsivo di sé (RSI, recursive self-improvement): modelli che contribuiscono a migliorare i modelli successivi. Scrive che Anthropic ottiene già aumenti significativi nella propria ricerca grazie all'assistenza del modello. Chi sviluppa il modello ne trae quindi un vantaggio che chi sta fuori non può replicare."
image_subjects:
  - it:Anthropic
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
created: 2026-12-22T02:20:24.532Z
---

# Una restrizione di sicurezza può escludere i concorrenti

Anthropic presenta il blocco della ricerca sul pretraining (addestramento iniziale dei modelli linguistici) come una misura di sicurezza. Simon Willison, autore del blog che lo commenta, osserva però che ha anche un altro effetto: i ricercatori esterni non possono usare Claude per recuperare terreno. I modelli di ricerca interni di Anthropic, invece, non hanno questi limiti. Secondo McCandlish gli stessi rischi valgono per l'azienda: quando i suoi modelli aiutano a trovare un compute multiplier, cioè un algoritmo che dà più potenza a parità di calcolo, cerca di proteggerlo, di testare ciò che costruisce e di rallentare quando serve. ==Per Willison è difficile non vedervi qualcuno che tira su la scala dopo essere salito.==
