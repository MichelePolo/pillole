---
id: bb44ad-v3-03-un-rapporto-di-confronto-richiede-la
lang: it
kind: concetto
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: bb44adf34f21
  lang: en
  title: Agentic test processes, LLM benchmarks, and other notes on agentic coding from Galapagos Island
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/ai-coding/
anchor: show me the distribution
anchor_check: exact
quiz:
  q: Perché un punteggio riassuntivo di un benchmark può essere fuorviante?
  a: Perché nasconde l'elevata varianza tra esecuzioni e compiti, e piccoli cambiamenti nei compiti possono invertire la classifica.
image_subjects: []
image_miss: nessun soggetto adatto
deep: Un numero unico sembra dare un ordine netto, ma se la differenza tra due modelli è più piccola della variazione tra un'esecuzione e l'altra, la classifica non dice nulla di affidabile. Guardare la dispersione dei risultati significa chiedersi quanto una cifra resti stabile al cambiare dei compiti. Accanto a una tabella di benchmark, l'incertezza pesa spesso più dei decimali riportati.
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-06T09:31:46.807Z
---

# Un rapporto di confronto richiede la distribuzione dei risultati

L'autore sostiene che un singolo punteggio riassuntivo dei benchmark sui modelli linguistici è poco utile, perché nasconde una varianza molto alta tra un'esecuzione e l'altra e tra un compito e l'altro. Piccoli cambiamenti nell'insieme dei compiti possono invertire la classifica dei modelli. Per questo, secondo l'autore, bisogna guardare la distribuzione dei risultati prima di trarre conclusioni, e non fidarsi di una cifra precisa e ordinata.
