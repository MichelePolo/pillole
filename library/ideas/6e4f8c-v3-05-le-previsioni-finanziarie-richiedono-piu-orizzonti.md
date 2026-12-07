---
id: 6e4f8c-v3-05-le-previsioni-finanziarie-richiedono-piu-orizzonti
lang: it
kind: concetto
topics:
  - economia
  - ai
subtopics:
  - macroeconomia
  - modelli-linguistici
source:
  id: 6e4f8c8087ce
  lang: en
  title: Financial Market Applications of LLMs
  author: Richard Dewey
  site: The Gradient
  url: https://thegradient.pub/financial-market-applications-of-llms/
anchor: This requires predicting not just the next period return of the stock, but the entire term structure or trajectory of expected returns
anchor_check: exact
quiz:
  q: Perché un sistema di trading dovrebbe prevedere più orizzonti temporali?
  a: Perché diversi fenomeni di mercato si realizzano su scale temporali differenti, dai secondi ai mesi, e il trading può puntare su più di essi insieme.
image_subjects:
  - en:Transformer (deep learning architecture)
  - en:Algorithmic trading
image_miss: "tolta in revisione: illeggibile in una card"
deep: Gli utili, il momentum e lo squilibrio del book d'ordine agiscono su scale di tempo molto diverse, dai mesi ai secondi. Un sistema che prevede solo il periodo successivo ignora il modo in cui questi effetti si sommano nel tempo. Secondo il testo, i transformer attuali hanno proprio questo limite, perché guardano un solo passo in avanti, mentre la previsione dovrebbe coprire l'intera traiettoria dei rendimenti attesi.
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-05T09:37:00.748Z
---

# Le previsioni finanziarie richiedono più orizzonti temporali

Il testo osserva che i fenomeni di mercato agiscono su scale diverse: gli utili si riflettono nei prezzi in mesi, il momentum in giorni e lo squilibrio del book d'ordine in secondi o minuti. Un sistema di trading dovrebbe quindi prevedere l'intera traiettoria dei rendimenti attesi, non solo il prossimo periodo. Secondo l'autore, i modelli transformer attuali guardano invece soltanto un periodo in avanti, limite che rende difficile questo compito.
