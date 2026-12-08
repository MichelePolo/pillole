---
id: be620b-v6-03-redis-pubblico-va-protetto-con-password
lang: it
kind: concetto
context: Redis esposto come server Gopher
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
source:
  id: be620bd40b7d
  lang: en
  title: "Gopher: a present for Redis"
  site: antirez.com
  url: http://antirez.com/news/127
anchor: MAKE SURE to also password protect Redis
anchor_check: exact
quiz:
  q: Perché, nel caso di un'istanza Redis aperta al pubblico come server Gopher, la fonte chiede di impostare anche una password?
  a: Perché la password protegge i comandi normali di Redis, e l'istanza dovrebbe contenere solo dati pensati per essere pubblici.
deep: "Il problema è che la separazione tra i due protocolli dipende da un dettaglio di implementazione: le richieste Gopher sono riconosciute dal primo carattere. Chi configura il server deve quindi ragionare su tutto ciò che l'istanza contiene, non soltanto sulle pagine che intende pubblicare."
image_subjects:
  - en:Redis
  - it:Redis
  - en:Gopher (protocol)
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · voce senza immagine libera: it:Redis, e voce senza immagine libera: en:Redis · en:Gopher (protocol): immagine già usata da un'idea della stessa fonte"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-08T13:22:51.034Z
---

# Redis pubblico va protetto con password

Il Gopher di Redis serve contenuti a chiunque, ma la fonte raccomanda di proteggere comunque Redis con una password. Con la password, i comandi normali di Redis restano fuori portata per chi non la conosce. L'istanza può essere resa pubblica come server Gopher solo se non contiene dati diversi dalle chiavi da pubblicare. ==Un server aperto deve esporre soltanto ciò che è destinato a essere letto.==
