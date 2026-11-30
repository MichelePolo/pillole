---
id: 607baf-v4-02-pre-addestrare-su-testo-non-etichettato
lang: it
kind: metodo
topics:
  - ai
  - tecnologia
subtopics:
  - modelli-linguistici
  - architettura-software
source:
  id: 607baf97b999
  lang: en
  title: Generalized Language Models
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2019-01-31-lm/
anchor: the scale of training is unbounded
anchor_check: exact
quiz:
  q: Perché il pre-addestramento non supervisionato può essere scalato più facilmente di quello supervisionato?
  a: Perché usa testo senza etichette, che è molto più abbondante dei dati annotati a mano.
prompt_version: v4
model: claude-haiku-5-5
created: 2026-11-29T10:33:24.147Z
---

# Pre-addestrare su testo non etichettato batte i compiti specifici

Il vantaggio principale di ELMo, GPT e BERT è che il pre-addestramento avviene su grandi quantità di testo senza etichette, che sono abbondanti. Dopo questa fase generale, il modello viene adattato a un compito specifico con poche modifiche. ==Il pre-addestramento non supervisionato permette di scalare l'apprendimento oltre i dati annotati a mano==, come già era successo con ImageNet nella visione artificiale. Questo approccio ha reso il trasferimento di conoscenza tra compiti diversi la norma nell'elaborazione del linguaggio.
