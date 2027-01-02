---
id: 6eefa5-v8-04-si-puo-ridurre-l-interferenza-fra
lang: it
kind: concetto
context: Dan Luu, i predittori gshare e agree
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 6eefa59cd00d
  lang: en
  title: Branch prediction
  site: danluu.com
  url: https://danluu.com/branch-prediction/
anchor: We can try to get the best of both worlds by hashing both the branch history and the branch address instead of concatenating them.
anchor_check: exact
quiz:
  q: In un predittore agree, perché l'interferenza fra due salti che condividono la stessa voce della tabella fa meno danni?
  a: "Perché la tabella registra solo se la previsione concorda con la tendenza del salto, e la maggior parte dei salti è fortemente sbilanciata: per danneggiarsi, un salto dovrebbe contraddire la propria tendenza, evento poco probabile."
deep: L'agree funziona perché la maggior parte dei salti è fortemente sbilanciata. Con due salti in conflitto, uno preso al 90% e l'altro al 10%, l'interferenza dannosa nello schema normale ha probabilità 0,82; con agree scende a 0,18, perché per disturbarsi un salto deve contraddire la propria tendenza. Nell'articolo originale la tendenza è il primo esito osservato.
image_subjects:
  - en:Branch predictor
  - en:Hash function
  - en:Central processing unit
image:
  key: 82dbcbbaf5058a120976e46a.webp
  w: 800
  h: 613
  credit: Jorge Stolfi
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Hash_table_4_1_1_0_0_1_0_LL.svg
  article: en:Hash function
  subject: Funzione di hash
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-25T02:20:03.889Z
---

# Si può ridurre l'interferenza fra salti con un hash

Le tabelle dei predittori sono piccole, perciò salti diversi finiscono nella stessa voce (aliasing) e si disturbano a vicenda. In un predittore a cronologia globale, il numero fisso di bit dell'indice va diviso fra cronologia e indirizzo: più bit di cronologia colgono schemi più lunghi, più bit di indirizzo separano meglio i salti. Il predittore gshare evita il compromesso facendo lo xor (operazione bit a bit) fra i due valori invece di concatenarli, e raggiunge il 94% di accuratezza dei predittori locali con meno stato. Il predittore agree, invece, memorizza per ogni salto un bit di tendenza e registra solo se la previsione concorda con essa.
