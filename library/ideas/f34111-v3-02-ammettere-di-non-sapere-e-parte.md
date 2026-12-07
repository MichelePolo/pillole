---
id: f34111-v3-02-ammettere-di-non-sapere-e-parte
lang: it
kind: concetto
topics:
  - ai
  - filosofia
subtopics:
  - modelli-linguistici
  - epistemologia
source:
  id: f341118d2274
  lang: en
  title: Extrinsic Hallucinations in LLMs
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2024-07-07-hallucination/
anchor: when the model does not know about a fact, it should say so.
anchor_check: exact
quiz:
  q: Perché un modello dovrebbe dichiarare di non sapere una risposta?
  a: Perché una risposta plausibile ma falsa è una forma di allucinazione, mentre ammettere l'ignoranza mantiene il modello affidabile.
image_subjects:
  - en:Large language model
  - en:Hallucination (artificial intelligence)
image_miss: "en:Large language model: immagine già usata da un'idea della stessa fonte · formato non gestito (video/webm): Photoreal-train.webm"
deep: "Dire di non sapere richiede che la risposta sia legata a una valutazione di ciò che il modello conosce, non solo a una scelta di parole. Per questo il tema tocca il modo in cui le risposte vengono generate: un silenzio prudente non basta se il sistema non distingue il noto dall'ignoto. La differenza pesa soprattutto quando l'utente non ha modo di verificare da solo."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-05T09:37:00.631Z
---

# Ammettere di non sapere è parte dell'affidabilità

Secondo l'autore, un modello linguistico dovrebbe riconoscere i casi in cui non conosce la risposta e dichiararlo, invece di produrre una risposta plausibile ma falsa. Questo richiede che il modello abbia una qualche forma di consapevolezza di ciò che sa e ciò che ignora. Gli esperimenti citati mostrano che i modelli più grandi tendono a distinguere meglio le domande a cui possono rispondere da quelle che non hanno risposta.
