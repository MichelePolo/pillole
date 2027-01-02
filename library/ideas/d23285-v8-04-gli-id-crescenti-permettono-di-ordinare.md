---
id: d23285-v8-04-gli-id-crescenti-permettono-di-ordinare
lang: it
kind: concetto
context: Antirez, l'ordinamento totale degli ID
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
anchor: Usually it is hard with distributed computations to say what happened before and what happened after. Using those IDs you always know the order of certain events.
anchor_check: exact
quiz:
  q: A che cosa servono gli ID crescenti e unici in un calcolo distribuito, secondo antirez?
  a: A ottenere un ordinamento totale degli eventi, così si sa sempre quale è avvenuto prima, e si possono fondere liste prodotte da processi diversi nell'ordine corretto.
deep: Antirez nota che l'algoritmo somiglia alla prima fase di Paxos e all'elezione del leader in Raft, due algoritmi distribuiti complessi che lo usano come passo per ottenere ID crescenti. Gli sembra però un caso speciale dei timestamp di Lamport (contatori logici che ordinano gli eventi), in cui la maggioranza serve a creare l'ordinamento totale.
image_subjects:
  - en:Total order
  - en:Distributed computing
  - en:Lamport timestamp
image_miss: "voce senza immagine libera: en:Total order, e voce senza immagine libera: it:Ordine totale · voce senza immagine libera: en:Distributed computing, e voce senza immagine libera: it:Calcolo distribuito · voce senza immagine libera: en:Lamport timestamp"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-31T02:20:36.545Z
---

# Gli ID crescenti permettono di ordinare eventi distribuiti

Un insieme di ID monotoni crescenti dà un «ordinamento totale»: per ogni coppia di eventi si sa quale è venuto prima. Nei calcoli distribuiti di solito è difficile stabilire che cosa sia accaduto prima e che cosa dopo; con questi ID l'ordine degli eventi è sempre noto. Antirez fa un esempio: più processi costruiscono ciascuno una lista di elementi e la tengono nel proprio archivio locale. ==Alla fine le liste si fondono nell'ordine giusto==, come se ci fosse stata fin dall'inizio un'unica lista condivisa a cui ogni processo aggiungeva elementi.
