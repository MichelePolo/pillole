---
id: 53e469-v8-01-open-core-significa-togliere-qualcosa-di
lang: it
kind: concetto
context: Salvatore Sanfilippo (antirez), cos'è l'open core
topics:
  - tecnologia
subtopics:
  - architettura-software
  - altro
source:
  id: 53e469ccbdd5
  lang: en
  title: Redis is not "open core"
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/121
anchor: In an open core business model around an open source system it is *fundamental* that you take something useful out of the free software part.
anchor_check: exact
quiz:
  q: Secondo Sanfilippo, che cosa distingue un vero modello open core da un semplice software modulare con alcune parti a pagamento?
  a: Nell'open core si toglie alla parte libera qualcosa di utile per renderlo proprietario; la sola modularità non basta.
deep: "Sanfilippo spiega perché la sola modularità non basta a parlare di open core: Redis è modulare da tempo, ma i moduli non sono nati per mettere un prezzo a funzioni prima disponibili. Gli stream, una delle nuove strutture dati di Redis 5, sono stati realizzati quando il sistema era già modulare e sono nel nucleo con la licenza BSD, una licenza libera molto permissiva."
image_subjects:
  - it:Redis
  - it:Open core
  - it:Software libero
image:
  key: 319b5ed3cfe38f9c259b4779.webp
  w: 800
  h: 497
  credit: Gitlab
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:GitLabUI_8.png
  article: en:Open-core model
  subject: Interfaccia utente di GitLab
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-13T02:20:19.375Z
---

# Open core significa togliere qualcosa di utile al software libero

Secondo Salvatore Sanfilippo, creatore di Redis, un modello open core, cioè un prodotto commerciale costruito attorno a un software libero, richiede due condizioni. La prima è che il sistema sia modulare. La seconda è che parti di esso diventino proprietarie, cioè chiuse e a pagamento. Un esempio è un database libero a singolo nodo, con la logica di clustering (l'uso di più nodi insieme) in uno strato non libero. Un altro è un database relazionale modulare in cui solo un sistema di archiviazione non libero offre garanzie forti. ==Nell'open core si sottrae qualcosa di utile alla parte libera==, e senza questa sottrazione la definizione non si applica.
