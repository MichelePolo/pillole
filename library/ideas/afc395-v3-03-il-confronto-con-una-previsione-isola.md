---
id: afc395-v3-03-il-confronto-con-una-previsione-isola
lang: it
kind: metodo
topics:
  - tecnologia
  - matematica
subtopics:
  - probabilita-statistica
source:
  id: afc3958a3bec
  lang: it
  title: I femminicidi che fanno notizia rompono il silenzio sulla violenza di genere | A. Cerqua, C. Giannantoni, M. Letta e G. Pinto
  author: Augusto Cerqua
  site: Lavoce.info
  url: https://lavoce.info/archives/116078/i-femminicidi-che-fanno-notizia-rompono-il-silenzio-sulla-violenza-di-genere/
anchor: senza richiedere dati su territori non esposti alla notizia
anchor_check: exact
quiz:
  q: Perché il metodo basato sulla previsione è utile quando un evento riguarda l'intero Paese?
  a: Perché non richiede un gruppo di controllo di territori non esposti, che sarebbero difficili da individuare.
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - en:Counterfactual conditional
  - en:Machine learning
  - en:Causal inference
image_miss: "voce senza immagine libera: en:Counterfactual conditional · en:Machine learning: immagine già usata da 3 idee · voce senza immagine libera: en:Causal inference"
deep: Il metodo stima ciò che sarebbe accaduto senza l'evento, partendo dai dati mensili precedenti, e attribuisce lo scarto tra previsto e osservato all'evento stesso. Questa attribuzione regge solo se nessun altro fatto concomitante ha prodotto lo stesso effetto, un'assunzione da tenere presente. Il vantaggio è non dover trovare un'area di confronto rimasta fuori dalla notizia, cosa difficile quando l'attenzione riguarda tutto il Paese. Lo schema vale per qualsiasi evento che colpisca insieme un'intera popolazione.
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-25T11:25:57.056Z
---

# Il confronto con una previsione isola l'effetto di un singolo evento

Per misurare l'impatto di un singolo caso, gli autori usano un modello di apprendimento automatico che, partendo dai dati mensili precedenti, stima come si sarebbero evoluti gli indicatori in assenza dell'evento. Lo scarto tra osservato e previsto viene poi attribuito al caso, assumendo che non dipenda da altri eventi concomitanti. Questo metodo evita di dover cercare territori di controllo non esposti alla notizia, difficili da trovare quando l'attenzione riguarda l'intero Paese. Il metodo serve a valutare qualunque evento che colpisce tutta una popolazione insieme.
