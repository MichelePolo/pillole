---
id: 1c9291-v5-02-un-vettore-di-lunghezza-fissa-dimentica
lang: it
kind: concetto
context: Il modello seq2seq con codifica a vettore fisso
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 1c9291c74af3
  lang: en
  title: Attention? Attention!
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2018-06-24-attention/
anchor: A critical and apparent disadvantage of this fixed-length context vector design is incapability of remembering long sentences.
anchor_check: exact
quiz:
  q: Perché un encoder che riassume una frase in un vettore di contesto di lunghezza fissa fatica con input lunghi?
  a: Perché, dopo aver elaborato tutto l'input, tende a perdere le informazioni delle parti iniziali, dato che tutto deve stare in un unico vettore.
image_subjects:
  - en:Sequence to sequence learning
  - en:Autoencoder
  - it:Intelligenza artificiale
image_miss: "pertinenza: immagine generica o di un soggetto diverso"
deep: "Il vettore di lunghezza fissa funziona come un imbuto: qualunque frase in ingresso, breve o lunga, deve passare per la stessa dimensione. Più l'input si allunga, più informazione viene schiacciata nello stesso spazio, e le parti iniziali sono le prime a perdersi nel passaggio. Il guasto sta nella compressione obbligata, ed è per questo che l'attenzione è stata introdotta come via d'uscita."
deep_from: idea
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-06T10:31:02.422Z
---

# Un vettore di lunghezza fissa dimentica le frasi lunghe

Nei modelli seq2seq encoder-decoder, l'encoder comprime l'intera frase di partenza in un unico vettore di contesto di lunghezza fissa. Questo collo di bottiglia fa sì che, alla fine dell'elaborazione di un input lungo, le prime parti vengano spesso dimenticate. ==Il problema nasce dalla compressione forzata in un solo vettore==, ed è proprio per risolverlo che è stato introdotto il meccanismo di attenzione.
