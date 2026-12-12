---
id: 3e47ba-v7-05-distinguere-la-parola-vera-dal-rumore
lang: it
kind: concetto
context: Noise Contrastive Estimation e negative sampling in word2vec
topics:
  - ai
  - matematica
subtopics:
  - modelli-linguistici
  - probabilita-statistica
source:
  id: 3e47ba682561
  lang: en
  title: Learning Word Embedding
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-10-15-word-embedding/
anchor: it focuses on learning high-quality word embedding rather than modeling the word distribution in natural language.
anchor_check: exact
quiz:
  q: Nel negative sampling di word2vec, perché è più semplice della NCE e quale obiettivo persegue?
  a: Semplifica ulteriormente la NCE perché mira ad avere buoni embedding, non a modellare la distribuzione delle parole del linguaggio naturale.
deep: "La distribuzione di rumore Q è un parametro da regolare: dovrebbe somigliare ai dati reali ed essere facile da campionare. L'implementazione di NCE in TensorFlow, log_uniform_candidate_sampler, ipotizza una distribuzione log-uniforme, cioè la legge di Zipf: la probabilità di una parola è inversamente proporzionale al suo rango di frequenza."
image_subjects:
  - en:Noise-contrastive estimation
  - en:Word2vec
image_miss: "voce inesistente: en:Noise-contrastive estimation · voce senza immagine libera: en:Word2Vec, e voce senza immagine libera: it:Word2vec"
prompt_version: v7
model: claude-sonnet-5-5
created: 2026-12-12T02:20:11.499Z
---

# Distinguere la parola vera dal rumore evita il softmax completo

Un'alternativa al softmax è addestrare un classificatore binario che distingue la parola corretta da N parole di rumore estratte da una distribuzione Q: è la Noise Contrastive Estimation (NCE, Gutmann e Hyvärinen, 2010). Il negative sampling (NEG) di Mikolov et al. (2013), usato in word2vec, la semplifica ancora, perché punta a ottenere buoni embedding più che a modellare la distribuzione delle parole nella lingua naturale. ==Basta stimare il gradiente con poche parole campionate, senza scorrere l'intero vocabolario.==
