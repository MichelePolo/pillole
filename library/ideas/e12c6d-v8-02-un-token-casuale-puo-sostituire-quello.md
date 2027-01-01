---
id: e12c6d-v8-02-un-token-casuale-puo-sostituire-quello
lang: it
kind: metodo
context: Kleppmann e antirez, i fencing token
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
anchor: Each Redlock is associated with a large random token (which is generated in a way that collisions can be ignored.
anchor_check: exact
quiz:
  q: Nella risposta di antirez a Kleppmann su Redlock, come si può proteggere una risorsa condivisa senza un token crescente?
  a: "Con un token casuale unico per ogni lock, usato in un check and set: si scrive il token nello stato della risorsa e si modifica solo se alla scrittura è ancora lo stesso."
deep: Antirez osserva che un archivio capace di accettare la scrittura solo se il token supera tutti i precedenti è già linearizzabile, cioè si comporta come se le operazioni avvenissero una alla volta in un ordine unico. In quel caso basterebbe generare un ID incrementale per ogni Redlock acquisito. Aggiunge che l'ordine di acquisizione non coincide per forza con l'ordine con cui i client lavorano.
image_subjects:
  - en:Martin Kleppmann
  - en:Redis
image_miss: "voce inesistente: en:Martin Kleppmann · voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2027-01-01T02:19:54.052Z
---

# Un token casuale può sostituire quello crescente

Martin Kleppmann (ricercatore di sistemi distribuiti) propone di inserire in ogni scrittura un fencing token, un numero che cresce a ogni acquisizione del lock: il sistema di archiviazione rifiuta le scritture con un token più basso di uno già visto. Antirez, autore di Redlock, risponde che basta un identificatore unico per lock: Redlock ne usa uno casuale di 20 byte da /dev/urandom, con collisioni trascurabili. Con quell'identificatore si può fare un check and set: all'inizio del lavoro si scrive il token nello stato della risorsa, e la lettura-modifica-scrittura procede solo se alla scrittura il token è ancora lo stesso. ==Un identificatore unico ottiene lo stesso scopo senza chiedere garanzie forti all'archivio.==
