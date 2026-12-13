---
id: 3cea57-v8-04-piu-strati-nascosti-riducono-il-tempo
lang: it
kind: dato
context: Shwartz-Ziv e Tishby, la profondità accelera l'addestramento
topics:
  - ai
  - fisica
subtopics:
  - modelli-linguistici
  - termodinamica
source:
  id: 3cea57e75b80
  lang: en
  title: Anatomize Deep Learning with Information Theory
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-09-28-information-bottleneck/
anchor: Because $\exp(\sum_k \Delta S_k) \geq \sum_k \exp(\Delta S_k)$, we would expect an exponential decrease in training epochs with more hidden layers (larger $k$).
anchor_check: exact
quiz:
  q: Perché, nella spiegazione di Shwartz-Ziv e Tishby, più strati nascosti dovrebbero ridurre le epoche di addestramento?
  a: Perché la compressione si distribuisce tra gli strati e, essendo il tempo di rilassamento esponenziale nella compressione, la somma degli esponenziali è molto minore dell'esponenziale della somma.
deep: "La stessa analisi riguarda i dati: con più campioni di addestramento gli strati devono catturare più informazione, e l'informazione mutua con l'etichetta (la risposta corretta), legata all'errore sui dati nuovi, sale avvicinandosi al limite teorico dell'information bottleneck (collo di bottiglia informativo), cioè al miglior compromesso possibile tra comprimere l'input e conservare l'informazione sull'etichetta. Il risultato si basa su simulazioni e sulla teoria di Tishby, e non su una dimostrazione generale."
image_subjects:
  - en:Deep learning
  - en:Artificial neural network
  - en:Naftali Tishby
image_miss: "en:Deep learning: immagine già usata da 3 idee · en:Artificial neural network: immagine già usata da 3 idee · en:Naftali Tishby: immagine già usata da un'idea della stessa fonte"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-13T02:20:19.347Z
---

# Per Shwartz-Ziv e Tishby più strati accorciano l'addestramento

Nelle simulazioni di Shwartz-Ziv e Tishby, aggiungere strati nascosti (quelli tra ingresso e uscita) riduce molto il numero di epoche necessarie per ottenere una buona generalizzazione: un'epoca è un passaggio completo sui dati di addestramento. La spiegazione proposta è la compressione per rilassamento stocastico, un assestamento graduale guidato dal caso: secondo l'equazione di diffusione, il tempo di rilassamento di uno strato k, cioè il tempo che impiega ad assestarsi, è proporzionale all'esponenziale della sua compressione, Δt_k ~ exp(ΔS_k), dove ΔS_k è la differenza di informazione mutua con l'input (quanto lo strato rivela dell'input) tra lo strato k e il precedente. Poiché, se le compressioni dei singoli strati sono abbastanza grandi, ==l'esponenziale di una somma è maggiore o uguale alla somma degli esponenziali==, dividere la compressione tra più strati richiede meno tempo che farla tutta in uno: ci si aspetta quindi una diminuzione esponenziale delle epoche all'aumentare degli strati.
