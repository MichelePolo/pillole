---
id: d23285-v8-01-la-maggioranza-dei-voti-garantisce-id
lang: it
kind: concetto
context: Salvatore Sanfilippo (antirez), ID crescenti con la maggioranza
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: d23285c82b46
  lang: en
  title: The binary search of distributed programming
  site: antirez.com
  url: http://antirez.com/news/102
anchor: If we are able to obtain the majority of “votes”, it is impossible by definition that any other client obtained the majority for an ID greater or equal to the one we generated.
anchor_check: exact
quiz:
  q: Nell'algoritmo di antirez per generare ID monotoni crescenti, perché due client non possono ottenere lo stesso ID?
  a: "Perché per ottenere un ID serve la maggioranza dei nodi: se un altro client l'avesse già ottenuta per un ID uguale o maggiore, la maggioranza dei nodi avrebbe già un valore pari o superiore e la scrittura fallirebbe."
deep: "La garanzia di sicurezza vale anche quando la rete si divide: se non si raggiunge la maggioranza dei nodi il sistema può diventare indisponibile, ma non restituisce mai una risposta sbagliata. Antirez precisa che la sua versione è adattata per girare lato client, quindi coinvolge più processi, e andrebbe rianalizzata per dimostrarne l'equivalenza con l'originale. La sua prova resta intuitiva, non formale."
image_subjects:
  - en:Salvatore Sanfilippo
  - en:Redis
  - en:Distributed computing
image_miss: "en:Salvatore Sanfilippo: immagine già usata da 3 idee · voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · voce senza immagine libera: en:Distributed computing, e voce senza immagine libera: it:Calcolo distribuito"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-31T02:20:36.538Z
---

# La maggioranza dei voti garantisce ID sempre crescenti e unici

Salvatore Sanfilippo (antirez) descrive un algoritmo per generare ID monotoni crescenti su N nodi, per esempio cinque, ciascuno con una chiave «current» inizializzata a 0. Il client legge «current» dalla maggioranza dei nodi, prende il valore massimo e lo incrementa di 1, ottenendo l'ID candidato. Poi chiede a tutti i nodi raggiungibili di scrivere il candidato solo se è maggiore del valore salvato. ==Se la maggioranza risponde con quell'ID, l'ID è valido.== Se un altro client avesse già ottenuto la maggioranza per un ID uguale o maggiore, almeno tre nodi avrebbero un valore pari o superiore al candidato e la scrittura fallirebbe: così nessun ID si ripete e ognuno supera i precedenti, anche durante partizioni di rete (interruzioni che separano gruppi di nodi tra loro).
