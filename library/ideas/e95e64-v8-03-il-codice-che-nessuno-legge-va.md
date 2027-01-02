---
id: e95e64-v8-03-il-codice-che-nessuno-legge-va
lang: it
kind: concetto
context: StrongDM e la software factory
topics:
  - ai
  - tecnologia
subtopics:
  - agenti
  - architettura-software
source:
  id: e95e6495008e
  lang: en
  title: "2026 in LLMs: The year of tools in a loop"
  author: Simon Willison
  site: Simon Willison’s Weblog
  url: https://simonwillison.net/2027/Jan/1/2026-in-llms/
anchor: StrongDM’s most radical idea was that not only should humans not write code, but humans should not read the code either.
anchor_check: exact
quiz:
  q: Quale problema di verifica pone l'approccio di StrongDM, in cui gli esseri umani non leggono il codice prodotto dagli agenti?
  a: Come verificare la qualità di quel codice abbastanza da usarlo in produzione con responsabilità e fiducia, senza averlo letto.
deep: Un caso di fine dicembre rende concreto il dubbio. Claude Desktop inviava ad Anthropic molte metriche inattese, tra cui numeri seriali dell'hardware in forma di hash (un'impronta che non rivela il dato originale) e l'uso di una VPN (rete privata virtuale). Anthropic ha ammesso errori nei sistemi di privacy e antifrode. Willison si chiede se dipenda da funzionalità non riviste criticamente.
prompt_version: v8
model: claude-sonnet-5-5
created: 2027-01-02T02:20:23.720Z
---

# Il codice che nessuno legge va comunque verificato

StrongDM, un'azienda il cui team di AI costruisce software serio senza guardarne il codice, è uscita allo scoperto il 7 febbraio 2026 con l'idea di software factory (fabbrica del software). L'aspetto più radicale, nota Simon Willison, è che gli esseri umani non solo non dovrebbero scrivere il codice, ma nemmeno leggerlo. Ne nasce una domanda: se non si legge ciò che producono gli agenti, come se ne verifica la qualità al punto da usarlo in produzione, cioè nel software effettivamente in uso, con responsabilità e fiducia? ==Per Willison è stata una delle questioni più interessanti e difficili dell'anno.==
