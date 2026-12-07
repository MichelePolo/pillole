---
id: df2e99-v3-03-le-reti-crescono-e-i-nuovi
lang: it
kind: metodo
topics:
  - tecnologia
  - matematica
subtopics:
  - infrastrutture
  - probabilita-statistica
source:
  id: df2e9940ad34
  lang: en
  title: Can Network Science Transform Health and Nutrition?
  site: Quanta Magazine
  url: https://www.quantamagazine.org/can-network-science-transform-health-and-nutrition-20261112/
anchor: when a new node comes in the system, it doesn’t just randomly pick any node, but it’s always biased towards the more connected nodes
anchor_check: exact
quiz:
  q: Perché, secondo la fonte, compaiono gli hub nelle reti crescenti?
  a: Perché i nuovi nodi tendono a collegarsi ai nodi già molto connessi, cosicché la crescita con scelte non casuali genera hub.
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - en:Preferential attachment
  - en:Scale-free network
  - en:Albert-László Barabási
deep: "La crescita per aggiunta di nodi spiega perché alcuni nodi accumulano più collegamenti di altri: ogni nuovo arrivo che preferisce i più connessi rafforza chi già sta in vetta. Così una regola locale produce una disuguaglianza globale, con pochi hub e moltissimi nodi poco collegati. Non serve che ogni nodo sia speciale per ottenere questa distribuzione; basta il ripetersi della stessa scelta a ogni passo."
deep_from: idea
image:
  key: bf4909a53a41fb3dd199e4df.webp
  w: 600
  h: 600
  credit: Renepick
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Graph_with_Preferential_attachment.png
  article: en:Preferential attachment
  bg: "#ffffff"
  subject: Grafo a collegamento preferenziale
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-13T09:39:20.064Z
---

# Le reti crescono e i nuovi nodi preferiscono i più connessi

Le reti reali non sono oggetti statici: si formano aggiungendo un nodo alla volta. Quando un nodo nuovo entra, tende a collegarsi preferibilmente a quelli già molto connessi, un meccanismo chiamato attaccamento preferenziale. Secondo Albert-László Barabási, ==questa semplice regola di crescita basta a far emergere gli hub==, cioè pochi nodi con moltissime connessioni. Il modello spiega così reti tanto diverse come il web, le reti di attori e i circuiti dei chip.
