---
id: 34b26e-v6-01-i-commenti-migliori-spiegano-il-perche
lang: it
kind: concetto
context: Redis, il commento sul backlog di replica
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 34b26e97dad4
  lang: en
  title: "Writing system software: code comments."
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/124
anchor: Many comments don't explain what the code is doing.
anchor_check: exact
quiz:
  q: Nel codice di Redis, che cosa spiegano i commenti più utili, che le sole chiamate di funzione non mostrano?
  a: Il perché, cioè il motivo per cui un'operazione va fatta in quel punto o in quel modo, come il cambio degli ID di replica quando si libera il backlog.
deep: Il valore del commento sul perché emerge quando il codice sembra ovvio. Nel controllo che rifiuta SYNC quando c'è output in sospeso, antirez spiega che il buffer del client accumula le modifiche durante l'handshake di replica e può essere duplicato per altre repliche. Il commento trasforma una regola opaca in un ragionamento che il lettore può verificare, e chi cambia il codice sa che cosa rischia.
image_subjects:
  - en:Redis
  - en:Code comment
image:
  key: ec910a39ec6376995eb694ed.webp
  w: 800
  h: 574
  credit: Dreftymac
  license: CC BY-SA 2.5
  page: https://commons.wikimedia.org/wiki/File:Code_comments.svg
  article: en:Comment (computer programming)
  subject: Codice Java con commenti colorati
  bg: "#ffffff"
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T08:22:36.531Z
---

# I commenti migliori spiegano il perché

Molti commenti non dicono che cosa fa il codice, ma perché lo fa. Il codice può mostrare con chiarezza le chiamate di funzione, eppure restare oscuro sul motivo per cui un'operazione va fatta in quel punto o in quel modo. Nel caso del backlog di Redis, la chiamata che libera il backlog cambia anche gli ID di replica, e senza commento non è chiaro il motivo: il vecchio master, dopo la promozione di una sua replica, potrebbe ricevere scritture senza aggiornare l'offset e, tornato replica, risincronizzarsi con dati incoerenti. ==Il commento sul perché protegge il lettore futuro da una modifica apparentemente innocua.==
