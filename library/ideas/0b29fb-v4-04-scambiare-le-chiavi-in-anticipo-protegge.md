---
id: 0b29fb-v4-04-scambiare-le-chiavi-in-anticipo-protegge
lang: it
kind: metodo
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
source:
  id: 0b29fbf4fe63
  lang: en
  title: Prepper Cryptography
  author: John D. Cook
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/02/prepper-cryptography/
anchor: by exchanging keys before you need them
anchor_check: exact
quiz:
  q: Perché lo scambio anticipato delle chiavi resiste anche se la crittografia a chiave pubblica viene rotta?
  a: Perché le chiavi simmetriche sono già condivise prima e non passano più attraverso i metodi a chiave pubblica.
image_subjects:
  - en:One-time pad
  - en:Advanced Encryption Standard
  - en:USB flash drive
deep: "Il piano consiste nel preparare le chiavi simmetriche in anticipo, consegnandole di persona su due chiavette con lo stesso elenco di chiavi AES. Una volta condivise, i messaggi restano protetti anche se la crittografia a chiave pubblica venisse meno, perché la loro sicurezza non passa più da quel meccanismo. Il mezzo di trasporto dei messaggi conta poco, dalla posta elettronica ai piccioni viaggiatori. Il costo è pratico: serve organizzare lo scambio e custodire le chiavette."
deep_from: idea
image:
  key: 7e8e0e7993eef72a761fe754.webp
  w: 500
  h: 443
  credit: US National Security Agency
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:NSA_DIANA_one_time_pad.tiff
  article: en:One-time pad
  subject: Cifrario monouso DIANA della NSA
  subject_by: model
prompt_version: v4
model: claude-haiku-5-5
created: 2026-12-03T00:37:50.227Z
---

# Scambiare le chiavi in anticipo protegge i messaggi

Un modo per prepararsi a un crollo della crittografia a chiave pubblica è scambiare le chiavi simmetriche prima che servano, a mano. Ad esempio, due persone possono riempire due chiavette con liste identiche di chiavi AES e tenerne una ciascuna. Da quel momento i messaggi si cifrano con queste chiavi, anche se tutta la crittografia a chiave pubblica venisse rotta. Il canale con cui si spostano i messaggi, come email, posta o piccioni viaggiatori, conta poco, perché la sicurezza non dipende da esso. Il prezzo di questo metodo è la scomodità.
