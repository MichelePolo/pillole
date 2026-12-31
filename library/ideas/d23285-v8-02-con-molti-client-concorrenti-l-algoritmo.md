---
id: d23285-v8-02-con-molti-client-concorrenti-l-algoritmo
lang: it
kind: concetto
context: Antirez, il costo della concorrenza negli ID
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: d23285c82b46
  lang: en
  title: The binary search of distributed programming
  site: antirez.com
  url: http://antirez.com/news/102
anchor: If many clients are trying to generate new IDs at the same time, nobody may get the majority, and they will need to retry again, with larger numbers.
anchor_check: exact
quiz:
  q: Nell'algoritmo di antirez per generare ID crescenti, perché la sequenza prodotta può avere dei buchi?
  a: Perché quando molti client agiscono insieme nessuno ottiene la maggioranza e tutti riprovano con numeri più grandi, bruciando gli ID dei tentativi falliti.
deep: Antirez indica due rimedi. Il primo è un «server di ID» che media l'accesso dei client e serializza le richieste, una dopo l'altra; non è un punto singolo di fallimento, perché se ne possono far girare diversi per ridondanza. Con questo schema, a suo giudizio, 5.000 ID al secondo dovrebbero essere fattibili. Il secondo, senza mediatore, è riprovare dopo ritardi casuali ed esponenziali (attese che crescono a ogni tentativo).
image_subjects:
  - en:Redis
  - en:Network latency
  - en:Concurrency (computer science)
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · voce senza immagine libera: en:Lag (computing), e voce senza immagine libera: it:Lag (informatica) · voce senza immagine libera: en:Concurrent computing"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-31T02:20:36.543Z
---

# Con molti client concorrenti l'algoritmo spreca numeri

Nell'algoritmo di antirez per generare ID crescenti, il problema nasce quando molti client provano a ottenere un ID nello stesso momento: può darsi che nessuno raggiunga la maggioranza, e tutti devono riprovare con numeri più grandi. Ne derivano «buchi» nella sequenza, che può diventare 1, 2, 6, 10, 11, 21, perché molti numeri vengono bruciati dai tentativi falliti. Quanti ID al secondo si possono generare senza fallimenti frequenti dipende dal tempo di andata e ritorno in rete (RTT) e dal numero di client concorrenti. Il fallimento qui non indica uno stato incoerente fra i nodi, ma solo l'impossibilità di mettere d'accordo la maggioranza su un ID.
