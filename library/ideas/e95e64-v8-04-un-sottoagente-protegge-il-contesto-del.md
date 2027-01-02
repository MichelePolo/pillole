---
id: e95e64-v8-04-un-sottoagente-protegge-il-contesto-del
lang: it
kind: metodo
context: Claude Code e Codex, il pattern dei sottoagenti
topics:
  - ai
subtopics:
  - agenti
  - modelli-linguistici
source:
  id: e95e6495008e
  lang: en
  title: "2026 in LLMs: The year of tools in a loop"
  author: Simon Willison
  site: Simon Willison’s Weblog
  url: https://simonwillison.net/2027/Jan/1/2026-in-llms/
anchor: delegating a task to a sub-agent is a neat way to preserve that top-level context for the core task at hand
anchor_check: exact
quiz:
  q: Nel pattern dei sottoagenti di Claude Code e Codex, a che cosa serve delegare un compito a un sottoagente?
  a: A conservare il contesto del livello superiore per il compito centrale, dato che la maggior parte dei modelli peggiora oltre circa 400.000 token.
deep: "Nel 2025 Willison trovava l'idea di agenti multipli un po' assurda: si può dire a ciascuno di essere lo specialista di ricerca o l'agente di revisione del codice, ma sotto sotto è lo stesso modello. Claude Code ha la modalità Ultracode e Codex il livello Ultra per questo lavoro: consumano token molto più in fretta, ma su un problema complesso i risultati possono essere notevoli."
prompt_version: v8
model: claude-sonnet-5-5
created: 2027-01-02T02:20:23.721Z
---

# Un sottoagente protegge il contesto del compito principale

Secondo Simon Willison, lo schema del sottoagente (un agente secondario a cui si affida un compito), usato da Claude Code e da Codex, è soprattutto un trucco di gestione del contesto, cioè del testo che il modello tiene presente. La maggior parte dei modelli peggiora oltre circa 400.000 token, le unità in cui il modello legge il testo. ==Affidare un compito a un sottoagente conserva il contesto del livello superiore per il compito centrale.== I laboratori hanno investito molto nell'addestrare i modelli a darsi prompt a vicenda: oggi quelli di frontiera sanno dividere un lavoro in decine o centinaia di sottocompiti, delegarli a un albero di modelli e raccoglierne i risultati.
