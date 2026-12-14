---
id: 233981-v8-03-la-media-mensile-nasconde-i-picchi
lang: it
kind: metodo
context: Esposito, come misurare la latenza in esercizio
topics:
  - tecnologia
  - matematica
subtopics:
  - probabilita-statistica
  - infrastrutture
source:
  id: 2339815e4b68
  lang: it
  title: "Tempi di risposta dei sistemi clinici: cosa misurare dopo il collaudo"
  author: Amedeo Esposito
  site: Agenda Digitale
  url: https://www.agendadigitale.eu/sanita/tempi-di-risposta-dei-sistemi-clinici-cosa-misurare-dopo-il-collaudo/
anchor: La grandezza che descrive l’esperienza dell’operatore è la coda della distribuzione nelle fasce di picco, tipicamente il novantacinquesimo percentile.
anchor_check: exact
quiz:
  q: Perché, nel misurare i tempi di risposta di un sistema clinico, la media mensile non basta a descrivere l'esperienza degli operatori?
  a: "Perché un'ora critica si annulla in trenta giorni di valori ordinari: serve guardare la coda della distribuzione nelle fasce di picco, per esempio il novantacinquesimo percentile."
deep: "Vanno contati anche i tentativi non riusciti e la percentuale di operazioni concluse al primo tentativo: un indicatore calcolato sui soli salvataggi andati a buon fine può migliorare proprio mentre aumentano quelli interrotti, che dal calcolo escono. Per confrontare due periodi servono inoltre condizioni comparabili almeno per carico e perimetro osservato, altrimenti si misura il contesto anziché il sistema."
image_subjects:
  - en:Percentile
  - en:Latency (engineering)
image_miss: "voce senza immagine libera: en:Percentile, e voce senza immagine libera: it:Centile · voce senza immagine libera: en:Latency (engineering), e voce senza immagine libera: it:Latenza"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-14T02:21:04.635Z
---

# La media mensile nasconde i picchi di lentezza

Un'applicazione non ha un tempo di risposta ma uno per ogni operazione. Secondo Amedeo Esposito vanno scelte poche operazioni clinicamente rilevanti, come il salvataggio di un referto, e per ciascuna va definito quando il cronometro parte e quando si ferma, cioè quando l'operatore riceve conferma che l'operazione è conclusa e utilizzabile. Una media mensile descrive l'andamento complessivo, ma un'ora critica si annulla in trenta giorni di valori ordinari. ==L'esperienza dell'operatore è descritta dalla coda della distribuzione (i valori più lenti tra le misure) nelle fasce di picco==, tipicamente il novantacinquesimo percentile, cioè il valore entro cui rientra il 95 per cento delle misure.
