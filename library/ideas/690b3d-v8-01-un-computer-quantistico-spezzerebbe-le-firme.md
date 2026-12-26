---
id: 690b3d-v8-01-un-computer-quantistico-spezzerebbe-le-firme
lang: it
kind: concetto
context: John D. Cook, le firme post-quantistiche
topics:
  - tecnologia
  - matematica
subtopics:
  - privacy-sicurezza
  - teoria-dei-numeri
source:
  id: 690b3dea28a0
  lang: en
  title: Post-quantum digital signatures | Zcash Bonsai signatures
  author: John
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/22/post-quantum-digital-signatures/
anchor: Both problems would be practical to solve if and when a cryptographically relevant quantum computer (CRQC) appears.
anchor_check: exact
quiz:
  q: Su quali due problemi matematici poggiano quasi tutte le firme digitali attuali e perché un computer quantistico le minaccia?
  a: "Sulla fattorizzazione di interi grandi e sui logaritmi discreti in gruppi grandi: un computer quantistico crittograficamente rilevante renderebbe risolvibili in pratica entrambi i problemi."
deep: Pochi ritengono probabile che un CRQC arrivi a breve. Eppure i tempi per adottare la crittografia resistente ai computer quantistici sono stati anticipati, per il timore che una scoperta matematica assistita dall'intelligenza artificiale renda le firme attuali vulnerabili ad attacchi con i computer già esistenti, senza bisogno di hardware quantistico.
image_subjects:
  - en:Digital signature
  - en:Post-quantum cryptography
  - en:Quantum computing
image:
  key: 4e488c7e5a0825286bac7960.webp
  w: 800
  h: 782
  credit: https:// FlippyFlink
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Private_key_signing.svg
  article: en:Digital signature
  subject: Schema di una firma digitale
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-23T02:20:45.651Z
---

# Un computer quantistico spezzerebbe le firme digitali attuali

Quasi tutte le firme digitali oggi in uso poggiano sulla difficoltà di uno di due problemi matematici: fattorizzare interi molto grandi, cioè scomporli nei loro fattori primi, oppure trovare logaritmi discreti in gruppi grandi, l'operazione inversa dell'elevamento a potenza in un insieme finito di numeri. ==Un computer quantistico crittograficamente rilevante (CRQC) renderebbe entrambi i problemi risolvibili in pratica.== Le firme post-quantistiche si fondano invece su problemi diversi, come il module learning with errors (module LWE) o l'inversione delle funzioni hash, che trasformano un dato in un'impronta di lunghezza fissa.
