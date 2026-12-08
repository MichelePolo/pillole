---
id: e03a8f-v3-05-il-contesto-e-memoria-a-breve
lang: it
kind: concetto
topics:
  - ai
  - psicologia
subtopics:
  - modelli-linguistici
  - apprendimento-memoria
source:
  id: e03a8fbe8af2
  lang: en
  title: Mamba Explained
  author: Kola Ayonrinde
  site: The Gradient
  url: https://thegradient.pub/mamba-explained/
anchor: Transformer context is to Mamba states what short-term is to long-term memory
anchor_check: exact
quiz:
  q: Quale differenza c'è tra il contesto di un Transformer e lo stato di un modello a spazio di stati?
  a: Il contesto conserva le informazioni quasi integralmente per il breve periodo, mentre lo stato le comprime e le filtra per una memoria più lunga.
warnings:
  - titolo di 12 parole (avviso oltre 10)
image_subjects:
  - en:Transformer (deep learning architecture)
  - en:Recurrent neural network
  - en:Working memory
image_miss: "en:Transformer (deep learning architecture): immagine già usata da un'idea della stessa fonte · en:Recurrent neural network: immagine già usata da un'idea della stessa fonte · voce senza immagine libera: en:Working memory"
deep: La distinzione conta perché cambia ciò che un modello può ritrovare con precisione. Se il contesto resta integro, le parole recenti si possono rileggere quasi come sono state scritte; se finiscono in uno stato compresso, qualche dettaglio si perde per strada e non torna indietro. Chi lavora con questi sistemi deve quindi chiedersi non solo quanto ricordano, ma quale parte di ciò che hanno letto sopravvive davvero nella memoria.
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-06T09:31:46.918Z
---

# Il contesto è memoria a breve, lo stato è memoria a lungo

Nei Transformer il contesto funziona come memoria di lavoro, richiamabile quasi senza errori, mentre le informazioni apprese durante l'addestramento sono come un'eredità vaga. Nei modelli a stato, il contesto viene compresso e filtrato nello stato, che assomiglia a una memoria a lungo termine. ==La differenza sta in quanto e quanto fedelmente le informazioni vengono conservate.== L'autore usa questa analogia per descrivere come cambia il flusso dell'informazione.
