---
id: 24e080-v8-01-a-parita-di-listino-il-costo
lang: it
kind: dato
context: Astra 6.3 contro Claude Fable 5.2
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: "24e080121541"
  lang: it
  title: Modelli AI, la classifica dopo Astra 6.3
  author: Redazione
  site: Agenda Digitale
  url: https://www.agendadigitale.eu/intelligenza-artificiale-ai/soluzioni/modelli-ai-la-classifica-dopo-astra-6-3/
anchor: Secondo Artificial Analysis, Fable usa circa 230mila token di uscita in più rispetto ad Astra max per prova
anchor_check: exact
quiz:
  q: Perché due modelli AI con la stessa tariffa per milione di token possono avere costi per prova molto diversi?
  a: Perché uno consuma molti più token, compresi quelli di ragionamento interno, per arrivare al risultato, e la spesa dipende dai token consumati.
deep: Secondo Artificial Analysis, Fable usa circa 230mila token di uscita in più rispetto ad Astra max per prova, e questo spiega una parte essenziale del divario insieme ai costi dell'input. Nelle attività agentiche, dove il modello usa strumenti, documenti e risultati intermedi vengono ricevuti più volte, quindi pesano molto le letture e scritture della cache, che permette di riutilizzare parti dell'input. Il costo medio per prova non è una tariffa per singola risposta di una chat.
image_subjects:
  - it:OpenAI
  - it:Anthropic
image:
  key: 7f695eca21c4310cbd461eb2.webp
  w: 800
  h: 533
  credit: Coolcaesar
  license: CC BY 4.0
  page: https://commons.wikimedia.org/wiki/File:1515_Third_Street.jpg
  article: en:OpenAI
  subject: Edificio della sede di OpenAI
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-15T02:21:04.405Z
---

# A parità di listino, il costo reale dipende dai token

Due modelli con la stessa tariffa di listino possono costare molto diversamente. GPT-6.3 Astra di OpenAI e Claude Fable 5.2 di Anthropic costano entrambi 8 dollari per milione di token in ingresso e 40 in uscita (il token è l'unità in cui il modello scompone il testo). Nelle prove dell'Intelligence Index (punteggio composito di programmazione, scienza e lavoro) di Artificial Analysis, però, una prova costa in media 6,13 dollari con Astra e 26,54 con Fable, cioè 4,3 volte tanto. ==Pesa quanti token il modello consuma per arrivare al risultato==, non solo il prezzo di ciascuno. L'uscita fatturata comprende anche il ragionamento interno, non soltanto il testo che il lettore vede.
