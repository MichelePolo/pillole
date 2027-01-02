---
id: e63a1e-v8-06-alphago-e-diventato-piu-forte-giocando
lang: it
kind: storia
context: AlphaGo e il suo apprendimento per rinforzo
topics:
  - ai
subtopics:
  - altro
source:
  id: e63a1e66232d
  lang: en
  title: An Overview of Deep Learning for Curious People
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-06-21-overview/
anchor: In the self-play stage, AlphaGo becomes stronger and stronger by playing against itself without requiring additional external training data.
anchor_check: exact
quiz:
  q: Nel sistema AlphaGo, come migliora la rete delle mosse dopo la fase di apprendimento supervisionato?
  a: "Con l'apprendimento per rinforzo: gioca partite contro sé stessa e migliora vincendo contro le versioni precedenti, senza altri dati esterni."
deep: Nel 2016 AlphaGo sconfisse per 4 a 1 Lee Sedol, giocatore di nono dan con molti titoli mondiali. Il go era ritenuto intrattabile per i computer perché poche regole semplici generano un numero esponenziale di posizioni possibili, molte più di quelle degli scacchi. Per questo il risultato attirò molta attenzione sui progressi dell'intelligenza artificiale.
image_subjects:
  - it:AlphaGo
  - en:AlphaGo
  - it:Apprendimento per rinforzo
image_miss: "voce senza immagine libera: it:AlphaGo, e voce senza immagine libera: en:AlphaGo · voce senza immagine libera: en:AlphaGo, e voce senza immagine libera: it:AlphaGo · it:Apprendimento per rinforzo: immagine già usata da 3 idee"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-17T02:23:40.900Z
---

# AlphaGo è diventato più forte giocando contro sé stesso

Secondo Lilian Weng, uno dei segreti del successo di AlphaGo è l'apprendimento per rinforzo (RL), un ramo del machine learning (apprendimento automatico) in cui un sistema determina da solo il comportamento ottimale in un dato contesto, per massimizzare una misura di prestazione a lungo termine. AlphaGo parte da un apprendimento supervisionato su partite di professionisti selezionate a mano, da cui impara la mossa migliore per ogni posizione. Poi passa alle partite contro sé stesso: la rete migliora quando batte le versioni precedenti, ==senza bisogno di altri dati esterni di addestramento==.
