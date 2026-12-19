---
id: e63a1e-v8-02-le-reti-convoluzionali-imitano-la-corteccia
lang: it
kind: concetto
context: Le reti convoluzionali (CNN) e la corteccia visiva
topics:
  - ai
subtopics:
  - altro
source:
  id: e63a1e66232d
  lang: en
  title: An Overview of Deep Learning for Curious People
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2017-06-21-overview/
anchor: Convolutional and pooling (or “sub-sampling” in Fig. 4) layers act like the V1, V2 and V4 visual cortex units, responding to feature extraction.
anchor_check: exact
quiz:
  q: In una rete neurale convoluzionale, quali parti svolgono il ruolo delle aree V1, V2 e V4 della corteccia visiva?
  a: Gli strati di convoluzione e di pooling, che estraggono le caratteristiche; il riconoscimento dell'oggetto avviene poi negli strati finali completamente connessi.
deep: "La convoluzione è un'operazione tra matrici: un piccolo filtro fisso (kernel) scorre sull'immagine e ne moltiplica i valori elemento per elemento. Filtri progettati ad hoc sfocano, aumentano la nitidezza o rilevano i bordi. Il collegamento diretto tra V1 e V4 ha ispirato anche le reti residue, dove l'ingresso di uno strato può saltare e raggiungere quello due strati dopo."
image_subjects:
  - it:Rete neurale convoluzionale
  - en:Convolutional neural network
  - it:Corteccia visiva
image_miss: "voce senza immagine libera: it:Rete neurale convoluzionale, e voce senza immagine libera: en:Convolutional neural network · voce senza immagine libera: en:Convolutional neural network, e voce senza immagine libera: it:Rete neurale convoluzionale · immagine troppo piccola (256 px): Brodmann_areas_17_18_19.png"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-17T02:23:40.898Z
---

# Le reti convoluzionali imitano la corteccia visiva

Nelle reti neurali convoluzionali (CNN) la connessione tra i neuroni è ispirata alla corteccia visiva. L'area V1 rileva i bordi nel segnale grezzo della retina, V2 ne estrae proprietà semplici come orientamento, frequenza spaziale e colore, V4 tratta attributi più complessi, e la corteccia temporale inferiore riconosce l'oggetto. Nella rete, gli strati di convoluzione (filtri che scorrono sull'immagine) e di pooling (riduzione della dimensione dell'immagine) fanno da V1, V2 e V4, mentre il riconoscimento avviene negli strati finali, completamente connessi (ogni nodo riceve tutti i nodi dello strato precedente).
