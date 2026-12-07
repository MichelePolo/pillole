---
id: 391bba-v3-03-le-specifiche-ambigue-mettono-in-difficolta
lang: it
kind: concetto
topics:
  - ai
  - filosofia
subtopics:
  - modelli-linguistici
  - filosofia-della-tecnica
source:
  id: 391bba215af0
  lang: en
  title: How does programming language affect token efficiency and correctness?
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/pl-tokens/
anchor: to get an LLM to do something, maintaining a clear, canonical, spec is an effective way to work.
anchor_check: exact
quiz:
  q: Perché una specifica chiara e canonica è importante quando si chiede a un LLM di realizzare qualcosa?
  a: Perché specifiche ambigue o contraddittorie portano il modello a correzioni incoerenti e a un blocco nei risultati.
image_subjects:
  - en:Large language model
  - en:Ambiguity
  - it:Gioco da tavolo
image_miss: "tolta in revisione: non pertinente o troppo generica"
deep: "Una regola scritta in linguaggio naturale non è un programma: chi la legge deve colmare i vuoti con il buon senso su ciò che il gioco voleva ottenere. Quando un modello corregge una regola ambigua, spesso crea una contraddizione in un'altra parte del testo, e così si ferma davanti a un limite che non riesce a superare. Lo stesso vale per le specifiche reali, che raramente sono scritte con rigore."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-06T09:31:46.839Z
---

# Le specifiche ambigue mettono in difficoltà sia umani sia LLM

Le regole di un gioco da tavolo, scritte senza competenze di specifica formale, contengono ambiguità e contraddizioni. Per interpretarle correttamente servono informazioni esterne e buon senso sullo spirito delle regole. Gli LLM, in questo caso, tendono a correggere una regola creando incoerenze altrove, fino a un limite che non riescono a superare. ==Una specifica chiara e canonica è il modo più efficace per lavorare con un modello.== Le specifiche reali, spesso confuse, sono un problema pratico rilevante.
