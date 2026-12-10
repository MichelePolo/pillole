---
id: 5af4c6-v6-01-ospitare-i-file-altrove-sposta-il
lang: it
kind: concetto
context: dbshare.town, file ospitati sul PDS
topics:
  - tecnologia
subtopics:
  - infrastrutture
source:
  id: 5af4c6f83df1
  lang: en
  title: dbshare.town publishes SQLite databases via AT Protocol and Bluesky
  author: Simon Willison
  site: Simon Willison’s Weblog
  url: https://simonwillison.net/2026/Dec/9/dbshare-town/
anchor: the complexity and liability of handling content moderation and DMCA takedown notices is outsourced to the user’s own provider of choice
anchor_check: exact
quiz:
  q: Nel modello in cui i file di dbshare.town restano sul PDS dell'utente, chi si occupa della moderazione e delle richieste di rimozione?
  a: Il provider scelto dall'utente per il suo PDS, non l'app che mostra e aggrega i database.
deep: "Il meccanismo regge perché il PDS è un server personale scelto dall'utente, quindi la responsabilità segue il rapporto tra utente e provider e non quello tra utente e app. La fonte non dice se questo spostamento basti davanti a un giudice: il vantaggio è pratico e immediato, ma non elimina il rischio, lo redistribuisce."
image_subjects:
  - en:Bluesky
  - en:AT Protocol
image:
  key: 04e427e0016d2e0193467d8f.webp
  w: 800
  h: 707
  credit: Eric Bailey
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Bluesky_Logo.svg
  article: en:Bluesky
  subject: Logo di Bluesky
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T14:47:25.561Z
---

# Ospitare i file altrove sposta il rischio legale

Ospitare file di altre persone è rischioso, soprattutto per un servizio gratuito gestito da volontari, perché bisogna occuparsi di contenuti illeciti e richieste di rimozione secondo il DMCA. Secondo Simon Willison, se i file stanno sul PDS dell'utente, cioè sul server personale che quella persona ha scelto, la complessità e la responsabilità della moderazione passano a quel provider. L'app diventa uno strumento o un aggregatore che non ospita direttamente nulla. Così anche piccoli progetti possono costruire servizi di condivisione di file senza consultare prima un avvocato. ==Il rischio legale segue i dati, non l'app che li mostra.==
