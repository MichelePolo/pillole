---
id: e63a1e-v8-04-un-modello-sequence-to-sequence-usa
lang: it
kind: concetto
context: Il modello sequence-to-sequence per chatbot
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
anchor: The encoder learns the contextual information from the input words and then hands over the knowledge to the decoder side through a “context vector”
anchor_check: exact
quiz:
  q: In un modello sequence-to-sequence, come passa l'informazione dall'encoder al decoder?
  a: Attraverso un vettore di contesto, in cui l'encoder riassume ciò che ha imparato dall'ingresso e da cui il decoder genera la risposta.
deep: "Weng mostra come esempio le risposte automatiche di Gmail: l'email ricevuta entra nell'encoder, che la riassume nel vettore di contesto, e il decoder compone una risposta breve. Il vettore è dunque l'unico ponte tra le due metà: tutto ciò che il decoder sa dell'ingresso passa da lì."
image_subjects:
  - en:Seq2seq
  - it:Rete neurale ricorrente
  - it:Chatbot
image_miss: "licenza non ammessa (Apache License 2.0): Seq2seq_with_RNN_and_attention_mechanism.gif · it:Rete neurale ricorrente: immagine già usata da 3 idee · licenza non ammessa (Attribution): Automated_online_assistant.png"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-17T02:23:40.899Z
---

# Un modello sequence-to-sequence usa due reti, codifica e decodifica

Il modello sequence-to-sequence, una variante della rete ricorrente, serve soprattutto a costruire chatbot e assistenti personali, che generano risposte sensate a una domanda. È formato da due reti ricorrenti: l'encoder (la rete che legge l'ingresso) impara l'informazione di contesto dalle parole in ingresso e la passa al decoder (la rete che genera l'uscita) attraverso un «vettore di contesto», detto anche «vettore del pensiero». Il decoder usa poi quel vettore per generare la risposta adeguata. ==Capire l'ingresso e produrre l'uscita sono compiti affidati a due reti distinte.==
