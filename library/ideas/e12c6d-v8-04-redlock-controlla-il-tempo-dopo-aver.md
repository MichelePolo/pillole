---
id: e12c6d-v8-04-redlock-controlla-il-tempo-dopo-aver
lang: it
kind: concetto
context: Redlock, i passi per acquisire il lock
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
anchor: Note that whatever happens between 1 and 3, you can add the network delays you want, the lock will always be considered not valid if too much time elapsed
anchor_check: exact
quiz:
  q: Come si difende Redlock, secondo antirez, dai ritardi di rete durante l'acquisizione del lock?
  a: Il client misura il tempo prima e dopo l'acquisizione e considera il lock non valido se è trascorso troppo tempo, qualunque sia la causa del ritardo.
deep: Antirez nota che anche nelle implementazioni lato server il client può ricevere l'OK quando il lock è già scaduto, per una pausa o per una rete lenta. Poiché i ritardi di rete sono meno evitabili di quelli del processo, il controllo del tempo prima e dopo l'acquisizione dovrebbe essere prassi comune con qualsiasi lock dotato di scadenza.
image_subjects:
  - en:Garbage collection (computer science)
  - en:Redis
image:
  key: 9b0a91324c9c960821029a2b.webp
  w: 575
  h: 349
  credit: Massachusetts Institute of Technology, Harold Abelson and Gerald Jay Sussman with Julie Sussman
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Structure_and_Interpretation_of_Computer_Programs_p.764a.gif
  article: en:Garbage collection (computer science)
  subject: Schema di garbage collection stop-and-copy
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2027-01-01T02:19:54.052Z
---

# Redlock controlla il tempo dopo aver preso il lock

Kleppmann (ricercatore di sistemi distribuiti) sostiene che una pausa del processo, per esempio un garbage collector (il meccanismo che libera memoria fermando per un attimo il programma) che blocca il client mentre le risposte dei nodi sono in transito, possa far credere a due client di avere il lock. Antirez replica con la procedura di Redlock (l'algoritmo di lock distribuito di antirez): il client legge l'ora, esegue i passi per acquisire la maggioranza dei nodi, rilegge l'ora e verifica di non aver esaurito il tempo. ==Qualunque ritardo di rete o di processo tra le due letture rende il lock non valido==, quindi Redlock sarebbe immune ai messaggi con ritardi illimitati. Il ritardo resta un problema solo dopo il secondo controllo, come per ogni lock con scadenza.
