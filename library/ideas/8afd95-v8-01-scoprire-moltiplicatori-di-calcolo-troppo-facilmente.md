---
id: 8afd95-v8-01-scoprire-moltiplicatori-di-calcolo-troppo-facilmente
lang: it
kind: concetto
context: Sam McCandlish, il blocco sul pretraining
topics:
  - ai
subtopics:
  - sicurezza-allineamento
source:
  id: 8afd950883a7
  lang: en
  title: Claude 5.6 Sonnet and Opus, provided Anthropic will let them work for you
  author: Simon Willison
  site: Simon Willison’s Weblog
  url: https://simonwillison.net/2026/Dec/21/claude-5-6/
anchor: If compute multipliers became trivial to discover, the risks of powerful AI would spread fast.
anchor_check: exact
quiz:
  q: Perché Sam McCandlish di Anthropic vuole bloccare l'aiuto di Claude alla ricerca sul pretraining?
  a: Perché i modelli scoprono sempre meglio algoritmi che danno più potenza con lo stesso calcolo, e se fosse banale trovarli i rischi dell'IA potente si diffonderebbero in fretta.
deep: "Oltre ai rischi già detti, McCandlish cita altri due scenari che non vuole alimentare: un'esplosione di intelligenza, cioè un salto di capacità a catena, che gli esseri umani non riescano più a controllare, e governi autoritari che colmino il divario con le democrazie."
image_subjects:
  - it:Anthropic
  - en:Anthropic
image:
  key: 9f0174bc6d3c618f598af31c.webp
  w: 800
  h: 824
  credit: HaeB
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Slack_offices,_Howard_Street,_San_Francisco_(viewed_from_the_south-west,_January_2020).jpg
  article: en:Anthropic
  subject: Uffici di Slack a San Francisco
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-22T02:20:24.531Z
---

# Scoprire moltiplicatori di calcolo troppo facilmente diffonde i rischi dell'IA

Secondo Sam McCandlish, cofondatore di Anthropic, i modelli diventano sempre più capaci di scoprire i cosiddetti compute multipliers: algoritmi che permettono di costruire modelli più potenti con la stessa quantità di calcolo. Se scoprirli diventasse banale, i rischi dell'IA potente si diffonderebbero in fretta. McCandlish non vuole che Claude aiuti a costruire modelli pericolosi e privi di salvaguardie, che altri potrebbero usare per armi biologiche o attacchi informatici. ==Per questo, dal prossimo modello Opus, Anthropic bloccherà la ricerca sul pretraining==, cioè sull'addestramento iniziale dei modelli linguistici.
