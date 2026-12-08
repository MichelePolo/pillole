---
id: 873010-v3-04-i-logit-sono-interpretabili-e-utili
lang: it
kind: concetto
topics:
  - ai
  - tecnologia
subtopics:
  - modelli-linguistici
  - sicurezza-allineamento
source:
  id: 873010a9ddd2
  lang: en
  title: First Token Cutoff LLM sampling
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/142
anchor: Despite the fact that LLM logits are one of the few completely understandable parts of the LLM inner working
anchor_check: exact
quiz:
  q: Che cosa può rivelare la distribuzione di probabilità dei token successivi?
  a: Quanto il modello è sicuro o incerto a ogni passo, e quali sono i candidati alternativi, utile anche per sospettare allucinazioni.
image_subjects:
  - en:Logit
  - en:Large language model
deep: Le probabilità assegnate ai token successivi mostrano il grado di fiducia del modello a ogni passo. Quando un'informazione è nota, la massa si concentra su un solo candidato; quando il modello è incerto, si distribuisce su molte alternative. Guardare questa forma aiuta a sospettare le risposte inventate, e quindi a non prendere ogni frase come un dato verificato.
deep_from: idea
image:
  key: b021348f4765086b45ef0a11.webp
  w: 800
  h: 522
  credit: Krishnavedala
  license: CC0
  page: https://commons.wikimedia.org/wiki/File:Logit.svg
  article: en:Logit
  subject: Grafico della funzione logit
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-22T09:53:05.497Z
---

# I logit sono interpretabili e utili da osservare

Secondo l'autore, i logit sono una delle poche parti completamente comprensibili del funzionamento di un LLM, eppure si studiano poco. Visualizzare la distribuzione di probabilità dei token successivi permette di capire quando il modello è sicuro e quando è incerto, e può aiutare a riconoscere possibili allucinazioni. Ad esempio, un modello che conosce un fatto concentra la probabilità su un solo token, mentre uno incerto la distribuisce su molte alternative. ==Osservare la distribuzione è un modo concreto per vedere quali sono i candidati a ogni passo.==
