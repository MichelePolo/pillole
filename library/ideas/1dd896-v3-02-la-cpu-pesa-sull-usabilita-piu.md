---
id: 1dd896-v3-02-la-cpu-pesa-sull-usabilita-piu
lang: it
kind: metodo
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 1dd89693deba
  lang: en
  title: How web bloat impacts users with slow devices
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/slow-device/
anchor: it's hard to cheat on CPU time and make optimizations that significantly move the number without impacting user experience
anchor_check: exact
quiz:
  q: Perché, secondo l'autore, il tempo di CPU è una metrica più affidabile dell'LCP per valutare l'usabilità?
  a: Perché è difficile manipolarlo senza migliorare davvero l'esperienza, mentre l'LCP può essere ottimizzato con trucchi che non aiutano l'utente.
image_subjects:
  - en:Central processing unit
  - en:Web performance
  - en:Largest Contentful Paint
image_miss: "en:Central processing unit: immagine già usata da un'idea della stessa fonte · voce senza immagine libera: en:Web performance · voce senza immagine libera: en:Web performance"
deep: "Il tempo di CPU sul thread principale misura direttamente il lavoro che blocca il dispositivo, mentre le metriche di caricamento possono essere ritoccate senza cambiare nulla di sostanziale. Chi ha provato a usare un telefono modesto conosce la sensazione di una pagina che non risponde per secondi interi: è esattamente ciò che questa misura registra. Ottimizzare la velocità apparente può lasciare intatto il problema, mentre ridurre il lavoro del processore cambia davvero ciò che l'utente sperimenta."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-10T10:33:53.475Z
---

# La CPU pesa sull'usabilità più di molte metriche ufficiali

Secondo l'autore, il tempo di CPU sul thread principale è una misura semplice e molto correlata alla percezione di usabilità su dispositivi lenti. Se una pagina usa il 100% della CPU per trenta secondi, è inutilizzabile per trenta secondi; è difficile barare su questa metrica senza migliorare davvero l'esperienza. Le metriche come LCP, invece, possono essere ottimizzate in modo cosmetico. ==Misurare il lavoro del processore dice più della velocità apparente di caricamento==.
