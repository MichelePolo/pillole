---
id: 32c8d9-v8-04-aprire-un-file-dopo-l-errore
lang: it
kind: dato
context: Linux 4.13, errori ignorati all'apertura dei file
topics:
  - tecnologia
subtopics:
  - infrastrutture
  - architettura-software
source:
  id: 32c8d963c5db
  lang: en
  title: "Fsyncgate: errors on fsync are unrecovarable"
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/fsyncgate/
anchor: Ensure that we skip any errors that predate opening of the file
anchor_check: exact
quiz:
  q: Perché in Linux un processo che apre un file dopo un errore di writeback può non vedere l'errore con fsync()?
  a: Perché all'apertura il kernel campiona lo stato degli errori del file e ignora quelli precedenti, quindi quel descrittore parte da uno stato pulito.
deep: Il commento nel codice del kernel dice di saltare gli errori antecedenti all'apertura del file. Secondo Robert Haas la regola implica un'ipotesi non documentata su quali descrittori debbano interessarsi di un errore, che PostgreSQL non ha mai rispettato. Craig Ringer ne deduce che anche un PANIC su fsync() non basta, e si chiede se l'unica scrittura affidabile sia con un solo processo e un solo descrittore, oppure con l'I/O diretto, che aggira la cache del sistema operativo.
warnings:
  - occhiello di 9 parole (avviso oltre 8)
image_subjects:
  - it:Linux
  - en:Linux kernel
image_miss: "licenza non ammessa (FAL): GNU_and_Tux.svg · licenza non ammessa (Attribution): Tux.svg"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-18T02:21:06.570Z
---

# Aprire un file dopo l'errore nasconde l'errore stesso

Dal kernel 4.13 Linux traccia gli errori di scrittura differita con errseq_t, un meccanismo che registra gli errori di ogni file e li segnala a tutti i descrittori, cioè i riferimenti con cui i processi usano un file, aperti al momento del guasto. Thomas Munro osserva però che, quando un file viene aperto, il kernel campiona lo stato degli errori e ignora quelli precedenti. ==Un processo che apre il file dopo il fallimento non lo vedrà.== Per PostgreSQL è un problema: il checkpointer, il processo che esegue gli fsync() (le richieste di portare i dati su disco), non tiene sempre aperti tutti i file e può aprirli in un secondo momento. Prima del 4.13 la situazione era ancora peggiore, perché alcuni errori non venivano segnalati affatto.
