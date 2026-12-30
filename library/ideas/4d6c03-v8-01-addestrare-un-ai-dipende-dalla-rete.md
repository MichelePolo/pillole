---
id: 4d6c03-v8-01-addestrare-un-ai-dipende-dalla-rete
lang: it
kind: concetto
context: L'addestramento dei modelli AI nei data center
topics:
  - tecnologia
  - ai
subtopics:
  - infrastrutture
source:
  id: 4d6c031a1c8f
  lang: it
  title: "La corsa mondiale alla fibra ottica per l'AI: che insegna all'Italia il caso Prysmian"
  author: Maurizio Carmignani, Alessandro Longo
  site: Agenda Digitale
  url: https://www.agendadigitale.eu/infrastrutture/la-corsa-mondiale-alla-fibra-ottica-per-lai-che-insegna-allitalia-il-caso-prysmian/
anchor: Se un processore resta in attesa di dati da un altro, anche una parte molto costosa della capacità di calcolo può rimanere inutilizzata.
anchor_check: exact
quiz:
  q: Perché nell'addestramento di un grande modello di AI la qualità dei collegamenti tra acceleratori è così importante?
  a: "Perché gli acceleratori si scambiano di continuo risultati parziali: se uno aspetta i dati di un altro, parte del costoso calcolo resta inattiva."
deep: "Le connessioni sono di tre tipi: tra acceleratori dentro un singolo sistema di calcolo (scale-up), tra server e gruppi di server nello stesso data center (scale-out) e tra data center distanti (scale-across). Nei data center tradizionali, invece, le applicazioni sono spesso distribuite su molte macchine che lavorano in buona parte indipendentemente, e lo scambio continuo di dati pesa meno."
image_subjects:
  - en:Data center
  - en:Graphics processing unit
  - it:Fibra ottica
image:
  key: 9841f0dc94675e7cb1058e4f.webp
  w: 800
  h: 351
  credit: Swilsonmc
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Utah_Data_Center_Panorama_(cropped).jpg
  article: en:Data center
  subject: Utah Data Center
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-30T03:34:58.175Z
---

# Addestrare un'AI dipende dalla rete quanto dai chip

Per addestrare un grande modello di intelligenza artificiale migliaia di acceleratori (processori specializzati nel calcolo) lavorano insieme sullo stesso compito: il modello o i dati sono suddivisi tra le macchine, che durante l'addestramento si scambiano di continuo i risultati parziali. Se un processore attende i dati di un altro, una parte molto costosa della capacità di calcolo resta inutilizzata. Il rame è economico e adatto alle brevi distanze, ma al crescere di velocità e distanza diventa difficile mantenere integro il segnale elettrico e aumenta l'energia necessaria per elaborarlo. ==La fibra trasporta segnali luminosi con minori perdite==, e perciò conviene portare la conversione elettrico-ottica vicino ai chip.
