---
id: e12c6d-v8-03-se-puoi-risolvere-le-corse-il
lang: it
kind: concetto
context: Antirez, la critica ai fencing token
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: e12c6d262055
  lang: en
  title: Is Redlock safe?
  site: antirez.com
  url: http://antirez.com/news/101
anchor: Most of the times when you need a distributed lock system that can guarantee mutual exclusivity, when this property is violated you already lost.
anchor_check: exact
quiz:
  q: Perché antirez ritiene strano l'argomento dei fencing token contro Redlock?
  a: Perché presuppone che si abbia sempre un altro modo di gestire le corse quando la mutua esclusione salta; ma se ce l'hai, non ti serve un lock forte, e spesso la risorsa non è nemmeno transazionale.
deep: Antirez aggiunge che, se l'archivio può rifiutare le scritture con token vecchi, il lock distribuito forte diventa quasi superfluo. Il suo argomento è che nella maggior parte dei casi in cui la mutua esclusione viene violata si è già perso, e che chi propone il token ragiona in un contesto da lui definito molto artificiale.
image_subjects:
  - en:Redis
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2027-01-01T02:19:54.052Z
---

# Se puoi risolvere le corse, il lock forte serve poco

Per antirez (Salvatore Sanfilippo, autore di Redis), l'analisi di Kleppmann (ricercatore di sistemi distribuiti) suppone che esista sempre un altro modo per gestire le race condition, cioè gli accessi concorrenti che producono risultati sbagliati, quando la mutua esclusione del lock viene violata. Ma i lock distribuiti servono proprio quando sulla risorsa condivisa non si ha altro controllo: spesso il lavoro non è una scrittura transazionale (che riesce tutta insieme o non riesce affatto), come spostare oggetti fisici o chiamare un'API esterna. E se un sistema per evitare i problemi delle corse esiste, ==probabilmente non serve un lock con garanzie forti==, ma basta uno debole che eviti gli accessi concorrenti per ragioni di prestazioni.
