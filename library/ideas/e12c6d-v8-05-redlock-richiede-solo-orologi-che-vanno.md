---
id: e12c6d-v8-05-redlock-richiede-solo-orologi-che-vanno
lang: it
kind: concetto
context: Redlock, il modello di sistema semisincrono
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
anchor: What they need to do is just, for example, to be able to count 5 seconds with a maximum of 10% error.
anchor_check: exact
quiz:
  q: Che cosa richiede Redlock ai processi riguardo al tempo, secondo antirez?
  a: Solo che ciascun processo conti il tempo relativo a una velocità simile, con un errore percentuale limitato, senza bisogno di un tempo assoluto preciso.
deep: "Antirez aggiunge che con il GPS ci sono due partizioni possibili, cioè due modi in cui il collegamento si interrompe: il GPS perde il segnale della rete satellitare, oppure processo e GPS non riescono a scambiarsi messaggi in tempo. Redlock non ha queste complicazioni, perché assume che un processo non sia mai separato dal proprio orologio di sistema."
image_subjects:
  - en:Network Time Protocol
image:
  key: 57c42c2de09fe568ddebef5c.webp
  w: 800
  h: 715
  credit: Benjamin D. Esham (bdesham)
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Network_Time_Protocol_servers_and_clients.svg
  article: en:Network Time Protocol
  subject: Schema dei server NTP e dei client
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2027-01-01T02:19:54.053Z
---

# Redlock richiede solo orologi che vanno alla stessa velocità

Redlock (l'algoritmo di lock distribuito di antirez) assume un modello semisincrono: i processi non hanno bisogno di un tempo assoluto con errore limitato, come accade con le unità GPS, ma solo di contare il tempo relativo a una velocità simile. Per esempio, contare 5 secondi con un errore massimo del 10 per cento: uno ne conta 4,5 e un altro 5,5, e va bene. Kleppmann (ricercatore di sistemi distribuiti) obietta che gli orologi possono saltare, per un intervento manuale o per un aggiornamento brusco di ntpd (il programma che sincronizza l'orologio del computer con server di tempo). Antirez risponde che si evita non toccando l'ora e facendo correggere ntpd gradualmente, e concede che Redis dovrebbe usare l'API del tempo monotono (un orologio che non torna mai indietro). ==Basta un orologio locale, anche economico.==
