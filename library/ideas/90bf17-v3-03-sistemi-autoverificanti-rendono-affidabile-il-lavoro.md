---
id: 90bf17-v3-03-sistemi-autoverificanti-rendono-affidabile-il-lavoro
lang: it
kind: metodo
topics:
  - ai
  - tecnologia
subtopics:
  - ai-e-lavoro
  - architettura-software
source:
  id: 90bf1782f390
  lang: en
  title: “We should be more ambitious with the software we build”
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/ambitious/
anchor: I feel like a lot of problems are in something like this class of problem, where it's possible to set up some kind of at least partially self-checking setup that a human can spend a small amount of time on.
anchor_check: exact
quiz:
  q: Quale caratteristica deve avere un problema perché l'IA sia utile in modo efficace, secondo l'autore?
  a: Deve essere possibile costruire un sistema, anche solo parzialmente, che verifichi automaticamente il risultato e che un umano possa predisporre con poco tempo.
image_subjects:
  - en:Fuzzing
  - en:Property testing
  - it:Intelligenza artificiale generativa
image_miss: "tolta in revisione: non pertinente o troppo generica"
deep: "Un controllo automatico che verifica il risultato cambia il rapporto costi-tempi: il lavoro umano si sposta dal produrre alla progettazione del test, che richiede poco tempo ma vale nel tempo. Il prezzo è in token, non in ore di persona. Dove esiste un criterio di correttezza verificabile, la domanda utile diventa quanto si è disposti a pagare in calcolo per ridurre il tempo che serve a una persona."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-05T00:05:05.616Z
---

# Sistemi autoverificanti rendono affidabile il lavoro con l'IA

Un problema è adatto all'IA quando è possibile costruire attorno ad esso un controllo parzialmente automatico, ad esempio test di proprietà o fuzzing, che un essere umano può predisporre in poco tempo. L'autore ha usato controlli di coerenza incrociata tra regolamenti di gioco contraddittori per ottenere un insieme di regole corretto. Questo approccio costa più token di una via manuale, ma richiede meno tempo umano. Secondo l'autore, molti problemi possono essere affrontati così, anche quando altri sostengono il contrario.
