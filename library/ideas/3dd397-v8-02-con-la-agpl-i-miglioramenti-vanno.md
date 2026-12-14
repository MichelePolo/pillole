---
id: 3dd397-v8-02-con-la-agpl-i-miglioramenti-vanno
lang: it
kind: concetto
context: Antirez, la AGPL per i moduli come Disque
topics:
  - tecnologia
subtopics:
  - altro
source:
  id: 3dd39729e372
  lang: en
  title: Redis will remain BSD licensed
  site: antirez.com
  url: http://antirez.com/news/120
anchor: licenses that will force other SaaS companies to redistribute back their improvements
anchor_check: exact
quiz:
  q: Perché Antirez sceglie la AGPL per moduli come Disque, pur mantenendo BSD per il nucleo di Redis?
  a: Perché la AGPL obbliga le aziende che offrono software come servizio a ridistribuire i propri miglioramenti, mentre il nucleo deve restare il più disponibile possibile.
deep: "Antirez precisa che la scelta non vale per Redis stesso: dopo dieci anni di lavoro collettivo è la base di molte altre cose da costruire insieme, e deve essere il più disponibile possibile, cioè BSD. Riconosce anche che gestire un'attività di software di sistema nell'era del cloud è molto difficile con una licenza open source."
image_subjects:
  - en:Affero General Public License
  - en:Redis
  - en:Software as a service
image:
  key: 61d537f9df4f26c720468ff5.webp
  w: 800
  h: 332
  credit: Free Software Foundation
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:AGPLv3_Logo.svg
  article: en:GNU Affero General Public License
  subject: Logo della GNU Affero General Public License
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-14T02:21:04.623Z
---

# Con la AGPL i miglioramenti vanno ridistribuiti

Antirez (autore di Redis) dichiara che per i moduli Redis che svilupperà, come Disque, sceglierà la licenza AGPL (che obbliga a ridistribuire i miglioramenti). Il motivo è il contesto in cui il software di sistema vive oggi: nell'era del cloud, a suo giudizio, conviene adottare licenze che obblighino le altre aziende SaaS (software offerto come servizio online) a ridistribuire i propri miglioramenti. Una licenza permissiva come la BSD non pone questo vincolo. ==La AGPL fa tornare alla comunità il lavoro fatto sul codice da chi lo offre come servizio.== Per il nucleo di Redis, invece, Antirez continuerà a scrivere codice BSD.
