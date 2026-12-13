---
id: 3cea57-v8-01-andando-in-profondita-una-rete-puo
lang: it
kind: concetto
context: Naftali Tishby, le reti come catene di Markov
topics:
  - ai
  - matematica
subtopics:
  - modelli-linguistici
  - probabilita-statistica
source:
  id: 3cea57e75b80
  lang: en
  title: Anatomize Deep Learning with Information Theory
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-09-28-information-bottleneck/
anchor: A deep neural network can be viewed as a Markov chain, and thus when we are moving down the layers of a DNN, the mutual information between the layer and the input can only decrease.
anchor_check: exact
quiz:
  q: Nell'analisi di Tishby, perché l'informazione mutua tra uno strato di una rete profonda e l'input può solo diminuire man mano che si scende negli strati?
  a: Perché la rete è vista come una catena di Markov, e per la disuguaglianza di elaborazione dei dati l'informazione sull'input non può aumentare passando da uno stato al successivo.
deep: "La stessa catena di disuguaglianze vale anche dal lato dell'etichetta: l'informazione mutua tra ciascuno strato nascosto e l'etichetta Y non cresce mai andando verso l'uscita. Per l'informazione mutua vale poi l'invarianza per riparametrizzazione: se due funzioni sono invertibili il valore non cambia, quindi rimescolare i pesi di uno strato non altera l'informazione mutua con un altro strato."
image_subjects:
  - en:Markov chain
  - en:Naftali Tishby
  - en:Information bottleneck method
image:
  key: 30bc9114ed61113437a9db24.webp
  w: 800
  h: 800
  credit: Joxemai4
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Markovkate_01.svg
  article: en:Markov chain
  subject: Schema di un processo markoviano
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-13T02:20:19.345Z
---

# Andando in profondità una rete può solo perdere informazione

Una rete neurale profonda si può vedere come una catena di Markov, cioè un processo senza memoria in cui lo stato successivo dipende solo da quello attuale: ogni strato dipende solo dal precedente. Per la disuguaglianza di elaborazione dei dati (data processing inequality), in una catena X → Y → Z l'informazione mutua tra X e Y, cioè quanto l'uno ci dice dell'altro, è almeno pari a quella tra X e Z. ==Scendendo negli strati, l'informazione mutua tra strato e input può solo diminuire.== Secondo Naftali Tishby, la rete impara così a descrivere l'input per prevedere l'etichetta e a comprimerlo, tenendo solo ciò che riguarda l'etichetta: un "affinamento successivo dell'informazione rilevante".
