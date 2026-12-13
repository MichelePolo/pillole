---
id: f40166-v8-02-il-testo-come-interfaccia-universale-genera
lang: it
kind: concetto
context: Dan Luu, il testo come interfaccia
topics:
  - tecnologia
subtopics:
  - architettura-software
  - storia-informatica
source:
  id: f40166e31d07
  lang: en
  title: The growth of command line options, 1979-Present
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/cli-complexity/
anchor: But, with plain text, the formatting and the content are intermingled
anchor_check: exact
quiz:
  q: Perché, secondo Dan Luu, il principio di McIlroy di usare flussi di testo come interfaccia universale porta a più opzioni nei comandi?
  a: Perché nel testo contenuto e formattazione sono mescolati, quindi i comandi aggiungono opzioni di formato oppure l'utente deve interpretare la struttura dei dati da sé.
deep: "Secondo Luu dire che «testo» sia un formato universale equivale a dire che lo sia «binario»: alcuni comandi non riescono già oggi a leggere l'output di altri perché i formati differiscono, e `wc -w`, che conta le parole, non gestisce bene Unicode, lo standard che codifica i caratteri di tutte le lingue. Come alternativa cita PowerShell, l'ambiente a riga di comando di Microsoft, che passa oggetti strutturati e risparmia all'utente di tenere a mente i metadati."
warnings:
  - occhiello di 9 parole (avviso oltre 8)
image_subjects:
  - en:Unix philosophy
  - en:Pipeline (Unix)
  - it:Unix
image:
  key: 120b0dc945bfae20149e4b15.webp
  w: 800
  h: 760
  credit: XcepticZP (new layout), TuukkaH (original diagram)
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Pipeline.svg
  article: en:Pipeline (Unix)
  subject: Schema di una pipeline Unix
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-13T02:20:19.320Z
---

# Il testo come interfaccia universale genera nuove opzioni

Dan Luu osserva che, paradossalmente, una causa dell'aumento delle opzioni nei comandi Unix è un precetto di Doug McIlroy, tra i padri di Unix: scrivere programmi che trattano flussi di testo, perché il testo è un'interfaccia universale. Se i comandi si scambiassero dati strutturati, cioè divisi in campi con un nome e un tipo, la formattazione potrebbe essere lasciata a un passaggio finale. Nel testo semplice invece contenuto e formattazione sono mescolati, e separarli richiede di analizzare (fare il parsing di) ciò che si legge. Per comodità i comandi aggiungono perciò opzioni di formato, oppure l'utente deve conoscere la struttura dei dati e passarla a strumenti come `cut`, `awk` o `sed`. ==La complessità non sparisce, passa dallo strumento all'utente.==
