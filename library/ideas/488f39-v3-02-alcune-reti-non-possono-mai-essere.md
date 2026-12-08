---
id: 488f39-v3-02-alcune-reti-non-possono-mai-essere
lang: it
kind: dato
topics:
  - tecnologia
  - matematica
subtopics:
  - infrastrutture
  - teoria-dei-numeri
  - logica-fondamenti
source:
  id: 488f394ae9e8
  lang: en
  title: Network Researchers Nail Down Theory of ‘Perfect Resilience’
  author: Ben Brubaker
  site: Quanta Magazine
  url: https://www.quantamagazine.org/network-researchers-nail-down-theory-of-perfect-resilience-20261120/
anchor: perfect resilience isn’t always achievable
anchor_check: exact
quiz:
  q: Che cosa significa che un network non può essere reso perfettamente resiliente?
  a: Significa che, qualunque regola di instradamento si scelga, esiste almeno un modello di guasti che blocca alcuni pacchetti in un ciclo, pur restando possibile una connessione.
image_subjects:
  - en:Graph theory
  - en:Computer network
deep: "Un risultato negativo chiarisce più di molti esempi positivi, perché indica con precisione dove smette di valere una regola. Nel caso delle reti, sapere che esistono strutture in cui nessuna scelta di regole evita ogni guasto cambia la domanda: non serve più cercare la regola giusta, ma capire quanto spesso si incontrano queste reti. Il lavoro successivo ha cercato di descrivere per intero quando il limite si presenta."
deep_from: idea
image:
  key: 3ae05c5f6fd8aab439ebec53.webp
  w: 800
  h: 529
  credit: Michel Bakni
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Example_of_simple_undirected_graph_3.svg
  article: en:Graph theory
  bg: "#ffffff"
  subject: Grafo semplice non orientato
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-21T09:56:47.978Z
---

# Alcune reti non possono mai essere perfettamente resilienti

Nel 2012 i ricercatori hanno dimostrato che, con regole di instradamento basate solo su destinazione, link di arrivo e link guasti, esistono reti per cui nessuna scelta di regole evita tutti i guasti. Esiste sempre una configurazione di guasti che fa finire alcuni pacchetti in un ciclo. La questione aperta era quanto fossero rare queste reti. La risposta è che il limite non riguarda un caso isolato, ma una classe strutturata di reti, e questo ha guidato la ricerca successiva sulla caratterizzazione completa del fenomeno.
