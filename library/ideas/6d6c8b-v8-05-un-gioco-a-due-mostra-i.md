---
id: 6d6c8b-v8-05-un-gioco-a-due-mostra-i
lang: it
kind: metodo
context: I giochi di Ehrenfeucht e Fraïssé
topics:
  - matematica
subtopics:
  - logica-fondamenti
source:
  id: 6d6c8b38f7c0
  lang: en
  title: Model Theory
  author: Macpherson, H. Dugald
  site: plato.stanford.edu
  url: https://plato.stanford.edu/entries/model-theory/
anchor: to show that first-order logic can’t distinguish between \(A\) and \(B\), it suffices to show that for every finite \(n\), Duplicator has a strategy
anchor_check: exact
quiz:
  q: Nei giochi di Ehrenfeucht e Fraïssé, che cosa basta mostrare per provare che la logica del primo ordine non distingue due strutture?
  a: Basta mostrare che, per ogni n finito, Duplicator ha una strategia che gli garantisce di non perdere nei primi n passi.
deep: "Un esempio di confronto: nella logica del primo ordine si può dire che esattamente tre elementi soddisfano un predicato, cosa impossibile con le sole quattro forme sillogistiche (tutti, qualche, nessuno, qualche non). Aggiungendo un quantificatore «ci sono più che numerabili elementi», invece, il teorema di Löwenheim-Skolem discendente mostra che il nuovo linguaggio non si riduce al primo ordine. Gli stessi strumenti servono a confrontare i linguaggi di interrogazione dei database."
image_subjects:
  - en:Ehrenfeucht–Fraïssé game
  - en:First-order logic
  - en:Model theory
image_miss: "voce senza immagine libera: en:Ehrenfeucht–Fraïssé game, e voce senza immagine libera: it:Gioco di Ehrenfeucht-Fraïssé · voce senza immagine libera: en:First-order logic, e voce senza immagine libera: it:Teoria del primo ordine · voce senza immagine libera: en:Model theory, e voce senza immagine libera: it:Teoria dei modelli"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-15T02:21:04.456Z
---

# Un gioco a due mostra i limiti di un linguaggio

Per confrontare la forza espressiva di due linguaggi si chiede se ogni classe di modelli definita da uno sia definita anche dall'altro. Per mostrare che la logica del primo ordine non distingue due strutture A e B si usano i giochi di Ehrenfeucht e Fraïssé, in cui si affrontano Spoiler e Duplicator. Se una frase del primo ordine è vera in una sola delle due strutture, esiste un numero n, calcolabile dalla frase, per cui Spoiler vince in al più n passi. ==Per dimostrare l'indistinguibilità basta che Duplicator possa non perdere per ogni n finito==. Il metodo vale anche per strutture finite, a differenza di molte tecniche classiche.
