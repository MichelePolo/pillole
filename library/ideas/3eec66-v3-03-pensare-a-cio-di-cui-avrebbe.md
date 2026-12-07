---
id: 3eec66-v3-03-pensare-a-cio-di-cui-avrebbe
lang: it
kind: metodo
topics:
  - ai
  - tecnologia
subtopics:
  - agenti
  - ai-e-lavoro
source:
  id: 3eec660b664a
  lang: en
  title: Implementing a clear room Z80 / ZX Spectrum emulator with Claude Code
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/160
anchor: To think in terms of “what a human would need” is often the best bet
anchor_check: exact
quiz:
  q: Qual è, secondo l'autore, un buon criterio per guidare un agente di programmazione?
  a: Chiedersi di cosa avrebbe bisogno un programmatore umano per svolgere lo stesso compito, aggiungendo accorgimenti pensati per i limiti dei modelli.
image_subjects:
  - en:Claude (language model)
  - en:Large language model
  - en:Z80
deep: "Trattare l'agente come un collaboratore umano porta a fornirgli ciò che servirebbe a una persona: strumenti per verificare il lavoro passo dopo passo, come test di integrazione, stampe e dump. Il legame con il lavoro umano chiarisce anche il punto debole dei modelli, cioè la perdita del contesto nelle sessioni lunghe, che si compensa con controlli ripetuti invece che con fiducia nella memoria del modello."
deep_from: idea
image:
  key: 59c7a5a77fbdb30c6c08125e.webp
  w: 588
  h: 324
  credit: Gennadiy Shvets
  license: CC BY 2.5
  page: https://commons.wikimedia.org/wiki/File:Zilog_Z80.jpg
  article: en:Zilog Z80
  bg: "#ffffff"
  subject: Microprocessore Zilog Z80
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-06T09:31:46.947Z
---

# Pensare a ciò di cui avrebbe bisogno un essere umano

Secondo l'autore, il modo migliore di guidare un agente di programmazione è chiedersi di cosa avrebbe bisogno un programmatore umano per svolgere lo stesso compito. Il lavoro procede in modo simile a quello di una persona: si implementano le classi di istruzioni una alla volta, si verificano i risultati con test di integrazione, si usano stampe e dump per trovare i bug. Un'attenzione particolare va alle caratteristiche tipiche dei modelli linguistici, come la perdita del contesto, che richiedono strumenti di verifica continua.
