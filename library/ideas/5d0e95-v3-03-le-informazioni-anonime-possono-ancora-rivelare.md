---
id: 5d0e95-v3-03-le-informazioni-anonime-possono-ancora-rivelare
lang: it
kind: concetto
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
source:
  id: 5d0e957d6cb0
  lang: en
  title: Privacy in Health Care and Research
  author: Francis, Leslie
  site: plato.stanford.edu
  url: https://plato.stanford.edu/entries/privacy-health/
anchor: neither anonymity nor deidentification may be adequate to protect fully against small chances of identifying individuals
anchor_check: exact
quiz:
  q: Perché l'anonimizzazione dei dati non basta a proteggere completamente la privacy?
  a: Perché combinando dataset e usando tecniche statistiche è spesso possibile inferire informazioni su individui o identificarli, anche senza i loro dati identificativi.
image_subjects:
  - en:Anonymization
  - en:Big data
  - en:Data re-identification
image_miss: "tolta in revisione: illeggibile in una card"
deep: "Un dato anonimo non basta a proteggere: incrociando abbastanza informazioni si può ipotizzare qualcosa su una persona che non ha fornito nulla. La tutela, quindi, dipende anche da ciò che si può dedurre, non solo da ciò che è stato raccolto. Per questo il consenso al riuso diventa difficile, perché chi lo dà non sa quali inferenze seguiranno."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-17T10:51:32.335Z
---

# Le informazioni anonime possono ancora rivelare dati sugli individui

Anche quando i dati sono anonimi o de-identificati, si possono trarre inferenze su individui non identificati. Se combinazioni di dataset mostrano che persone con certe caratteristiche hanno una data condizione, si può supporre che lo stesso valga per una persona specifica, anche se i suoi dati non sono inclusi. Secondo l'autrice, con i "big data" e le moderne tecniche statistiche anche piccole probabilità di identificazione non vanno ignorate. ==L'anonimato statistico non garantisce una protezione completa==, e il consenso informato al riuso dei dati diventa più difficile da ottenere.
