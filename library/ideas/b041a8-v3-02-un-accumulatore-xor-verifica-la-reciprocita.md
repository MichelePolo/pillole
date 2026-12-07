---
id: b041a8-v3-02-un-accumulatore-xor-verifica-la-reciprocita
lang: it
kind: metodo
topics:
  - tecnologia
subtopics:
  - architettura-software
  - privacy-sicurezza
source:
  id: b041a8829559
  lang: en
  title: Human coders are still better than LLMs
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/153
anchor: We just xor the output of murmur-128(S:A:B:X) into the 128 bit register
anchor_check: exact
quiz:
  q: Perché un collegamento visto due volte non lascia traccia nel registro XOR finale?
  a: Perché due XOR identici si annullano, quindi il registro torna a zero se ogni collegamento compare esattamente due volte.
image_subjects:
  - en:Exclusive or
  - en:Hash function
  - en:Bit array
deep: "Il trucco sta nella proprietà dello XOR: applicato due volte allo stesso valore, lo annulla. Così il registro funziona come un conteggio degli squilibri senza dover memorizzare la lista dei collegamenti. Applicare prima un hash con seme casuale serve a evitare che configurazioni diverse diano lo stesso risultato per caso, cosa che renderebbe il controllo meno affidabile. Il vantaggio è evitare sia il confronto a coppie sia le tabelle in memoria."
deep_from: idea
image:
  key: 44e1f7f03630f2b94dd0269d.webp
  w: 800
  h: 583
  credit: Autore sconosciuto
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Venn0110.svg
  article: en:Exclusive or
  subject: Diagramma di Venn della disgiunzione esclusiva
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-09T09:56:12.610Z
---

# Un accumulatore XOR verifica la reciprocità dei collegamenti

Per controllare che ogni collegamento tra nodi sia reciproco senza scansioni quadratiche, si può fare XOR di ogni collegamento A:B:X in un registro fisso: un collegamento visto due volte si annulla. Se alla fine il registro non è zero, esiste un collegamento non reciproco. Il metodo è veloce e non richiede tabelle hash. Per ridurre il rischio di collisioni, l'autore propone di applicare prima una funzione hash con un seme casuale, così che i valori non si cancellino facilmente per caso.
