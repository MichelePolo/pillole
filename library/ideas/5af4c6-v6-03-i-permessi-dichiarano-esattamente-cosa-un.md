---
id: 5af4c6-v6-03-i-permessi-dichiarano-esattamente-cosa-un
lang: it
kind: concetto
context: dbshare.town, i permessi chiesti su Bluesky
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
source:
  id: 5af4c6f83df1
  lang: en
  title: dbshare.town publishes SQLite databases via AT Protocol and Bluesky
  author: Simon Willison
  site: Simon Willison’s Weblog
  url: https://simonwillison.net/2026/Dec/9/dbshare-town/
anchor: "The blob: scopes define the types of files that can be uploaded by the app"
anchor_check: exact
quiz:
  q: Nel modo in cui dbshare.town chiede accesso al proprio account Bluesky, come sono definiti i permessi?
  a: Per ambiti specifici, cioè collezioni del repository, tipi di file e uno spazio privato, così l'utente sa cosa l'app può fare.
deep: Il permesso blob:application/x-sqlite3 limita il caricamento al formato SQLite, mentre blob:image/* ammette qualsiasi immagine. I permessi sulla collezione dei database includono creazione, modifica e cancellazione, ma riguardano solo quella collezione. Restano quindi a grana fine, più vicini a una lista di controllo che a un accesso totale. La fonte non dice quanto l'utente capisca davvero questi ambiti nella finestra di autorizzazione.
image_subjects:
  - en:Bluesky
  - en:AT Protocol
image_miss: "en:Bluesky: immagine già usata da un'idea della stessa fonte · en:AT Protocol: immagine già usata da un'idea della stessa fonte"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T14:47:25.570Z
---

# I permessi dichiarano esattamente cosa un'app può fare

Quando dbshare.town chiede l'accesso all'account Bluesky, elenca gli ambiti in cui può operare: le collezioni del repository in cui scrivere, i tipi di file che può caricare e lo spazio privato a cui accedere. Ogni permesso è specifico, quindi l'utente può vedere che cosa l'app potrà fare nel suo archivio. ==Lo spazio privato è chiuso di default e si apre solo a chi il proprietario autorizza.== Il modello separa così l'app dai dati, che restano dove l'utente li ha messi.
