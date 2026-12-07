---
id: 22110c-v3-05-le-cifre-di-riferimento-vanno-sempre
lang: it
kind: metodo
topics:
  - tecnologia
  - matematica
subtopics:
  - architettura-software
  - altro
source:
  id: 22110cbdc39c
  lang: en
  title: Senior SWE-Bench, napkin math, and winter tires
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/exercise-7/
anchor: it often makes sense to understand the derivation even if you have a ballpark number memorized
anchor_check: exact
quiz:
  q: Perché conviene capire la derivazione di un numero di riferimento anche se lo si conosce a memoria?
  a: Perché permette di capire i meccanismi in gioco, valutare le conseguenze di un cambiamento e riconoscere le cifre sbagliate.
image_subjects:
  - en:Latency (engineering)
  - it:Velocità
  - en:Computer data storage
image_miss: "tolta in revisione: non pertinente o troppo generica"
deep: "Ricostruire un numero dai parametri di base, come si fa con una latenza o una velocità, permette di vedere da cosa dipende. Una tabella memorizzata risponde bene a una domanda rapida, ma non dice cosa succede se uno dei fattori cambia. Secondo l'autore, l'uso ripetuto fissa certi valori in memoria quasi senza sforzo, e questo rende più facile dare per buona una cifra sbagliata. Conoscere la derivazione offre anche un controllo: se il risultato non torna con i parametri, qualcosa non va."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-06T09:31:46.764Z
---

# Le cifre di riferimento vanno sempre ricostruite, non solo memorizzate

Molti numeri utili, come le latenze o le velocità, si possono derivare da parametri di base del sistema. Memorizzare una tabella serve per il colloquio o per un uso rapido, ma chi deve capire come cambierà un risultato se si modifica qualcosa ha bisogno dei meccanismi sottostanti. L'autore nota che, usando spesso certi numeri, finiscono per restare in memoria senza sforzo. Conoscere la derivazione permette anche di accorgersi quando una cifra è semplicemente sbagliata.
