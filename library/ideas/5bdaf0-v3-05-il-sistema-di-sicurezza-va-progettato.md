---
id: 5bdaf0-v3-05-il-sistema-di-sicurezza-va-progettato
lang: it
kind: concetto
topics:
  - ai
  - tecnologia
subtopics:
  - sicurezza-allineamento
  - architettura-software
source:
  id: 5bdaf053b66c
  lang: en
  title: Reducing Toxicity in Language Models
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2021-03-21-lm-toxicity/
anchor: The conversation experience would be drastically disrupted with too many false positives.
anchor_check: exact
quiz:
  q: Quale rischio principale corre un classificatore di sicurezza usato su input e output?
  a: Troppi falsi positivi possono interrompere gravemente l'esperienza di conversazione.
image_subjects:
  - en:Chatbot
  - en:Large language model
  - en:Computer security
deep: "La sicurezza di un chatbot non dipende da un solo componente, ma da più livelli che si controllano a vicenda: filtri su ciò che entra e su ciò che esce, risposte predefinite quando il contenuto è pericoloso, dati raccolti da chi prova a farlo sbagliare, e regole per i temi delicati. Ogni livello ha però un costo, perché un classificatore troppo sensibile blocca anche richieste innocue."
deep_from: idea
image:
  key: ad1f455c2b81670705861cbb.webp
  w: 751
  h: 487
  credit: Autore sconosciuto
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:ELIZA_conversation.png
  article: en:Chatbot
  bg: "#23272a"
  subject: Conversazione con il chatbot ELIZA
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-17T10:51:32.377Z
---

# Il sistema di sicurezza va progettato per livelli

Un chatbot sicuro non si affida al solo modello linguistico. Secondo Xu e colleghi, serve un insieme di strategie: un classificatore che controlla sia l'input sia l'output, risposte predefinite quando viene rilevato contenuto non sicuro, addestramento su dati raccolti da persone che cercano di far sbagliare il sistema, e gestione dei temi sensibili. Il limite principale di questo approccio è che un classificatore con troppi falsi positivi rovina l'esperienza di conversazione.
