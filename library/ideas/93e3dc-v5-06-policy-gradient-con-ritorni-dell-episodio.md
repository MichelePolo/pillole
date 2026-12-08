---
id: 93e3dc-v5-06-policy-gradient-con-ritorni-dell-episodio
lang: it
kind: metodo
context: Williams, il REINFORCE
topics:
  - ai
subtopics:
  - agenti
source:
  id: 93e3dc44b067
  lang: en
  title: Implementing Deep Reinforcement Learning Models with Tensorflow + OpenAI Gym
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-05-05-drl-implementation/
anchor: It uses the return estimated from a full on-policy trajectory and updates the policy parameters with policy gradient.
anchor_check: exact
quiz:
  q: Nel REINFORCE, da che cosa dipende l'aggiornamento della politica?
  a: Dal ritorno scontato calcolato sull'intero episodio, seguendo la politica stessa.
warnings:
  - corpo di 56 parole (60-120)
image_subjects:
  - en:REINFORCE algorithm
  - en:Policy gradient method
  - en:Ronald J. Williams
image_miss: "voce senza immagine libera: en:Policy gradient method · voce senza immagine libera: en:Policy gradient method · voce senza immagine libera: en:Ronald J. Williams"
deep: "Quando si valuta un'azione con il ritorno di un intero episodio, il segnale dipende da tutti gli eventi successivi, anche da quelli che l'azione non ha causato. Da qui deriva la varianza alta: due esecuzioni identiche possono produrre gradienti molto diversi. Il metodo resta semplice perché non richiede una funzione di valore da stimare."
deep_from: idea
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-07T11:10:12.169Z
---

# Policy gradient con ritorni dell'episodio completo

Il REINFORCE, detto anche Monte-Carlo policy gradient, impara direttamente la politica, senza stimare una funzione di valore intermedia. Calcola per ogni passo il ritorno scontato dell'episodio completo e aumenta la probabilità delle azioni che hanno portato a ritorni alti. Il metodo è semplice ma ha una varianza elevata, perché un episodio intero può essere molto rumoroso.
