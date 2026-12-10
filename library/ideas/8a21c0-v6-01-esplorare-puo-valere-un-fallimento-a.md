---
id: 8a21c0-v6-01-esplorare-puo-valere-un-fallimento-a
lang: it
kind: concetto
context: Il problema del bandito a più braccia
topics:
  - matematica
subtopics:
  - probabilita-statistica
source:
  id: 8a21c0acfb00
  lang: en
  title: The Multi-Armed Bandit Problem and Its Solutions
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-01-23-multi-armed-bandit/
anchor: The best long-term strategy may involve short-term sacrifices.
anchor_check: exact
quiz:
  q: Nel problema del bandito a più braccia, perché a volte conviene accettare una scelta che nel breve va male?
  a: Perché ogni tentativo fornisce informazioni che possono rendere le scelte future migliori nel lungo periodo.
deep: "Il quadro vale anche fuori dal casinò: scegliere tra il ristorante preferito e uno nuovo dietro l'angolo ha la stessa struttura. Il caso con informazioni complete è banale, perché basta simulare tutte le possibilità; il dilemma nasce solo dall'informazione incompleta. Per questo il costo dell'esplorazione è reale e va messo in conto, anche quando il risultato atteso è buono."
image_subjects:
  - en:Multi-armed bandit
  - it:Slot machine
  - it:Apprendimento per rinforzo
image:
  key: 9b682909740e73c8c657fafb.webp
  w: 800
  h: 558
  credit: Yamaguchi先生
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Las_Vegas_slot_machines.jpg
  article: en:Multi-armed bandit
  subject: Slot machine a Las Vegas
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T14:47:25.713Z
---

# Esplorare può valere un fallimento a breve termine

Secondo Lilian Weng, chi sceglie sempre l'opzione migliore già nota rinuncia a scoprirne una ancora migliore. Il problema del bandito a più braccia, formulato con slot machine dalla probabilità di vincita sconosciuta, mostra che la scelta ottimale di lungo periodo può richiedere di accettare perdite immediate. Un tentativo andato male non è inutile: segnala che quell'azione non va ripetuta spesso. ==La strategia migliore nel lungo periodo può richiedere sacrifici nel breve==, perché l'informazione ha valore in sé.
