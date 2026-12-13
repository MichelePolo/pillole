---
id: 3cea57-v8-03-la-teoria-classica-non-spiega-perche
lang: it
kind: concetto
context: Tishby, i limiti della teoria classica dell'apprendimento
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
anchor: Tishby emphasized that It is the mutual information, not the layer size or the VC dimension, that determines generalization, different from standard theories.
anchor_check: exact
quiz:
  q: Perché secondo Tishby il limite classico di generalizzazione non è adatto alle reti profonde, e che cosa propone al suo posto?
  a: Perché prevede limiti peggiori al crescere dei parametri, contro l'intuizione che reti più grandi vadano meglio; propone un limite di compressione dell'input, in cui conta l'informazione mutua.
deep: "Nel limite classico la dimensione dello spazio delle ipotesi cresce circa come (1/ε) elevato alla dimensione VC, dove ε è lo scarto tra errore di addestramento e di generalizzazione. Nel nuovo limite, con uscita binaria (due sole risposte possibili), il numero di ipotesi passa da 2 elevato al numero di input possibili a 2 elevato al numero di celle. Il numero di celle vale a sua volta circa 2 elevato all'informazione mutua tra celle e input."
image_subjects:
  - en:VC dimension
  - en:Naftali Tishby
  - en:Statistical learning theory
image_miss: "voce senza immagine libera: en:Vapnik–Chervonenkis dimension, e voce senza immagine libera: it:Dimensione Vapnik-Chervonenkis · en:Naftali Tishby: immagine già usata da un'idea della stessa fonte · voce senza immagine libera: en:Statistical learning theory, e voce senza immagine libera: it:Teoria dell'apprendimento statistico"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-13T02:20:19.346Z
---

# La teoria classica non spiega perché le reti grandi generalizzano

La teoria classica dell'apprendimento limita la differenza tra errore di addestramento ed errore di generalizzazione (l'errore su dati mai visti) con una funzione del numero di campioni e della dimensione dello spazio delle ipotesi, cioè dell'insieme delle soluzioni tra cui l'algoritmo può scegliere. Questa grandezza cresce con la dimensione VC, una misura della complessità del modello. Più le ipotesi sono ampie, più il limite peggiora. Ma una rete più grande ha più parametri, e quindi avrebbe limiti peggiori, contro l'intuizione che reti più espressive funzionino meglio. Tishby propone un limite di compressione dell'input: lo spazio degli input viene diviso in piccole celle omogenee rispetto alle etichette, cioè alle risposte corrette, e ==nel limite la complessità delle ipotesi dipende da 2 elevato all'informazione mutua tra questa partizione e l'input==, cioè da quanto la rappresentazione conserva dell'input. Per Tishby a determinare la generalizzazione è l'informazione mutua, non la dimensione dello strato o la dimensione VC.
