---
id: 233981-v8-02-nel-contratto-i-tempi-di-risposta
lang: it
kind: dato
context: Accordo quadro Consip, sistemi clinico assistenziali
topics:
  - tecnologia
subtopics:
  - infrastrutture
  - architettura-software
source:
  id: 2339815e4b68
  lang: it
  title: "Tempi di risposta dei sistemi clinici: cosa misurare dopo il collaudo"
  author: Amedeo Esposito
  site: Agenda Digitale
  url: https://www.agendadigitale.eu/sanita/tempi-di-risposta-dei-sistemi-clinici-cosa-misurare-dopo-il-collaudo/
anchor: Il meccanismo è completo e si colloca per intero in una fase che dura alcune settimane all’interno di un rapporto che dura anni.
anchor_check: exact
quiz:
  q: Nell'appendice sui livelli di servizio dell'accordo quadro Consip per i sistemi clinici, in quale fase si misura lo scostamento tra tempo di risposta effettivo e atteso?
  a: Soltanto nella fase di collaudo, che dura poche settimane, mentre per l'esercizio nessun indicatore rileva la lentezza in modo sistematico e periodico.
deep: Per il software in esercizio l'appendice prevede altri indicatori mensili, ma nessuno misura la lentezza in modo sistematico. La tempestività di ripristino misura la percentuale di guasti risolti entro un tempo limite. La disponibilità dei servizi di gestione conta le segnalazioni ricevute. La disponibilità dei sistemi guarda ai componenti, e un componente lento resta attivo, salvo che qualcuno lo qualifichi come non correttamente funzionante.
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - it:Consip
  - en:Service level agreement
image:
  key: 7cfa3594dfa0cc70c53a304c.webp
  w: 800
  h: 533
  credit: "Originale: Brunellone; Opera derivata: Blackcat"
  license: CC BY 4.0
  page: https://commons.wikimedia.org/wiki/File:Sede_Consip_Roma_2025_cropped_post_produced.jpg
  article: it:Consip
  subject: Sede di Consip a Roma
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-14T02:21:04.635Z
---

# Nel contratto i tempi di risposta si verificano solo al collaudo

Nell'appendice sui livelli di servizio dell'accordo quadro Consip per i sistemi clinico assistenziali, il comportamento temporale è la differenza tra il tempo di risposta effettivo (T) e quello atteso (Ts), fissato nei requisiti, con soglia zero: la soglia riguarda lo scostamento, non un numero di secondi. Le caratteristiche fuori soglia vengono contate: fino a quattro la non conformità non è bloccante, oltre sì, e blocca il collaudo, cioè la verifica di accettazione del sistema. Ma l'indicatore ha come periodo di riferimento la sola fase di collaudo. ==Il meccanismo è completo, però vive in poche settimane di un rapporto che dura anni.==
