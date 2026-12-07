---
id: 86141a-v3-02-le-word-embedding-incorporano-stereotipi-lessicali
lang: it
kind: dato
topics:
  - ai
  - tecnologia
subtopics:
  - modelli-linguistici
source:
  id: 86141a80ded5
  lang: en
  title: A Brief Overview of Gender Bias in AI
  author: Yennie Jun
  site: The Gradient
  url: https://thegradient.pub/gender-bias-in-ai/
anchor: Man is to Computer Programmer as Woman is to Homemaker? Debiasing Word Embeddings
anchor_check: exact
quiz:
  q: Da cosa derivano, secondo lo studio, le analogie sessiste nelle word embedding?
  a: Dai testi su cui le embedding sono state addestrate, come gli articoli di Google News.
image_subjects:
  - en:Word embedding
  - en:Algorithmic bias
deep: "Le analogie tra parole funzionano come un test silenzioso: se la relazione tra uomo e programmatore porta alla casalinga per la donna, il vettore ha registrato un'associazione che nessuno ha scritto esplicitamente. Il sessismo qui non è una scelta del sistema, ma una proprietà dei testi da cui è partito. Per questo le applicazioni che usano questi vettori, dall'analisi del sentiment al ranking dei documenti, ereditano lo stesso sbilanciamento."
deep_from: idea
image:
  key: 93923eae6389d88b294d4c4d.webp
  w: 800
  h: 748
  credit: Fschwarzentruber
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Word_embedding_illustration.svg
  article: en:Word embedding
  bg: "#ffffff"
  subject: Schema di word embedding
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-05T09:37:00.644Z
---

# Le word embedding incorporano stereotipi lessicali

Le word embedding sono rappresentazioni numeriche delle parole costruite a partire dai testi. Uno studio su questi vettori ha mostrato che trattano in modo stereotipato alcune coppie di parole: per esempio, in analogia con l'uomo che sta al programmatore, la donna risultava associata alla casalinga. Secondo l'autrice, questo implicito sessismo deriva direttamente dai testi di addestramento, come gli articoli di Google News. Il lavoro è rilevante anche perché questi vettori alimentano applicazioni come l'analisi del sentiment e il ranking dei documenti.
