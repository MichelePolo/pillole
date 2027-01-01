---
id: 23c1fb-v8-03-l-architettura-dei-calcolatori-insegna-a
lang: it
kind: concetto
context: Dan Luu, architettura dei calcolatori e compromessi
topics:
  - tecnologia
subtopics:
  - architettura-software
  - storia-informatica
source:
  id: 23c1fbfdc4b8
  lang: en
  title: Programming book recommendations and anti-recommendations
  site: danluu.com
  url: https://danluu.com/programming-books/
anchor: the real value is learning how to reason about tradeoffs between performance and other factors, whether that's power, cost, size, weight, or something else
anchor_check: exact
quiz:
  q: Secondo Dan Luu, qual è il vero valore dello studio dell'architettura dei calcolatori?
  a: Imparare a ragionare sui compromessi tra prestazioni e altri fattori come energia, costo, dimensioni e peso, e a fare calcoli a spanne che evitano perdite inutili di prestazioni.
deep: "Il libro di Hennessy e Patterson, Computer Architecture: A Quantitative Approach, insegna a progettare sistemi con vincoli multipli, per esempio prestazioni, costo totale di proprietà (tutte le spese di acquisto e gestione nel tempo) ed energia. Le edizioni recenti comprendono un capitolo sui data center, con domande come quanto si spende per energia, distribuzione elettrica e raffreddamento, e quale effetto hanno macchine a basso consumo sulla latenza delle risposte."
image_subjects:
  - en:Computer architecture
image:
  key: 767ad8998f7ca05574307b21.webp
  w: 800
  h: 719
  credit: Amila Ruwan 20
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Computer_architecture_block_diagram.png
  article: en:Computer architecture
  subject: Schema a blocchi dell'architettura dei calcolatori
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2027-01-01T02:19:54.045Z
---

# L'architettura dei calcolatori insegna a ragionare sui compromessi

Secondo Dan Luu, il valore principale dello studio dell'architettura dei calcolatori non sono i dettagli tecnici, utili solo nelle ottimizzazioni di basso livello, ma il modo di ragionare sui compromessi tra prestazioni e altri fattori come consumo di energia, costo, dimensioni o peso. Chi ha questa formazione tende a fare calcoli a spanne che evitano di buttare via un fattore 2, 10 o 100 di prestazioni senza motivo. Luu dice di conoscere più sistemi di produzione in grandi aziende che rinunciano a un fattore da 10 a 100, su scale in cui un guadagno di 2 basterebbe a pagare lo stipendio di un vicepresidente.
