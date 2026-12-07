---
id: df68cd-v3-03-una-prova-positiva-non-copre-tutti
lang: it
kind: concetto
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
source:
  id: df68cd1c8476
  lang: it
  title: "Cyber Resilience Act: come documentare rischi, prove e conformità"
  author: Francesco Capparelli, Lara Maugeri
  site: Agenda Digitale
  url: https://www.agendadigitale.eu/sicurezza/cyber-resilience-act-come-documentare-rischi-prove-e-conformita/
anchor: la verifica di una schermata non permette di attribuire lo stesso risultato a tutti i percorsi di accesso
anchor_check: exact
quiz:
  q: Perché un test riuscito su un percorso non prova la sicurezza degli altri percorsi?
  a: Perché ogni percorso va verificato separatamente, e il risultato vale solo per il perimetro effettivamente testato.
image_subjects:
  - en:Software testing
  - en:Cyber Resilience Act
  - en:Software verification and validation
image_miss: "en:Software testing: immagine già usata da 3 idee · en:Cyber Resilience Act: immagine già usata da un'idea della stessa fonte · voce senza immagine libera: en:Software verification and validation"
deep: "Chi collauda un dispositivo con il solo pacchetto corretto ottiene un risultato che vale per quell'unico ingresso. Il comportamento davanti a un pacchetto alterato o a un'interruzione resta fuori dalla prova, quindi non autorizza a dire che il dispositivo regga in quei casi. Conta anche il perimetro: la conclusione non può essere più ampia dell'insieme di scenari effettivamente verificati."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-20T10:08:32.171Z
---

# Una prova positiva non copre tutti i casi

Il collaudo che installa solo il pacchetto corretto non dimostra come il dispositivo reagisca a un pacchetto alterato o a un'interruzione. Ogni verifica deve derivare dai requisiti e dagli scenari pertinenti, e il suo perimetro deve corrispondere alla conclusione che se ne trae. Un test che funziona su un percorso non dimostra nulla sugli altri percorsi di accesso o sulle varianti del prodotto. ==Una prova vale solo per ciò che ha davvero esaminato==.
