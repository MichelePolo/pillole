---
id: e95e64-v8-02-il-codice-si-presta-all-addestramento
lang: it
kind: concetto
context: Simon Willison, perché i laboratori puntano sul codice
topics:
  - ai
subtopics:
  - modelli-linguistici
  - ai-e-lavoro
source:
  id: e95e6495008e
  lang: en
  title: "2026 in LLMs: The year of tools in a loop"
  author: Simon Willison
  site: Simon Willison’s Weblog
  url: https://simonwillison.net/2027/Jan/1/2026-in-llms/
anchor: Code is the perfect target for “Reinforcement Learning from Verifiable Rewards”, where model output during training is verified against a score.
anchor_check: exact
quiz:
  q: Perché, secondo Simon Willison, il codice è un bersaglio ideale per l'apprendimento per rinforzo con ricompense verificabili?
  a: "Perché l'output si può controllare automaticamente durante l'addestramento: il codice compila e supera i test oppure no, e il comportamento corretto viene rafforzato."
deep: "Ad agosto Google DeepMind ha spostato l'attenzione sul codice, e la serie Gemini 4 ha recuperato terreno con gli agenti a novembre. In marzo OpenAI ha annunciato la chiusura della piattaforma di generazione video Sora: Sam Altman ha confermato che serviva a dirottare la potenza di calcolo su Codex, il suo agente di programmazione. La crescita dei ricavi di Anthropic sembra dovuta quasi tutta a Claude Code."
prompt_version: v8
model: claude-sonnet-5-5
created: 2027-01-02T02:20:23.720Z
---

# Il codice si presta all'addestramento con ricompense verificabili

Secondo Simon Willison, i modelli sono diventati bravi a guidare gli agenti di programmazione a novembre 2025 perché i laboratori di AI avevano passato gran parte del 2025 ad addestrarli a farlo. ==Il codice è il bersaglio ideale per l'apprendimento per rinforzo con ricompense verificabili== (Reinforcement Learning from Verifiable Rewards): durante l'addestramento l'output del modello viene controllato e riceve un punteggio. Il codice generato compila? Supera i test? Allora quel comportamento viene rafforzato. Il codice si è rivelato anche l'applicazione commercialmente più preziosa dei modelli linguistici (LLM).
