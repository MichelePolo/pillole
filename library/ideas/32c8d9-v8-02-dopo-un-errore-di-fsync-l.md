---
id: 32c8d9-v8-02-dopo-un-errore-di-fsync-l
lang: it
kind: metodo
context: Craig Ringer, la proposta di PANIC su fsync()
topics:
  - tecnologia
subtopics:
  - infrastrutture
  - architettura-software
source:
  id: 32c8d963c5db
  lang: en
  title: "Fsyncgate: errors on fsync are unrecovarable"
  site: danluu.com
  url: https://danluu.com/fsyncgate/
anchor: I think we should just PANIC and let redo sort it out by repeating the failed write when it repeats work since the last checkpoint.
anchor_check: exact
quiz:
  q: Perché per Craig Ringer PostgreSQL non può semplicemente rifare la scrittura fallita dopo un errore di fsync()?
  a: "Perché l'API non indica quale pagina sia fallita e le pagine, ormai considerate pulite, possono essere riutilizzate: l'unica fonte dei dati resta il WAL, da cui si ripete il lavoro dall'ultimo checkpoint."
deep: Il database già andava in PANIC per gli errori di fsync() sui segmenti di WAL; si tratterebbe di estendere il comportamento ai file dei dati. Ringer nota che su ext3 e ext4 montati con errors=remount-ro il filesystem si blocca al primo errore, e quindi il problema non si presenta. Resta aperta la questione di ENOSPC, il disco pieno, che può essere transitorio.
warnings:
  - titolo di 12 parole (avviso oltre 10)
image_subjects:
  - it:PostgreSQL
  - en:Write-ahead logging
image_miss: "licenza non ammessa (PostgreSQL License): PostgreSQL_psql_screenshot.png · voce senza immagine libera: en:Write-ahead logging"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-18T02:21:06.565Z
---

# Dopo un errore di fsync() l'unica via è il recupero dal log

Craig Ringer propone che PostgreSQL vada in PANIC, cioè si arresti d'urgenza, quando fsync() restituisce EIO. Il motivo è che, dopo un fallimento, la pagina nella cache del kernel e quella nella cache del database risultano entrambe pulite e possono essere riutilizzate in qualsiasi momento: i dati non esistono più in memoria. L'API della scrittura bufferizzata non dice quale pagina sia fallita, quindi non si può rifare la scrittura mirata. ==Resta il recupero dal WAL==, il registro delle modifiche che viene riapplicato a partire dall'ultimo checkpoint. Una riesecuzione selettiva della sola relazione colpita sarebbe troppo complessa e soggetta a errori.
