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
  q: "In una rete neurale convoluzionale, quali strati fanno il lavoro delle aree V1, V2 e V4 della corteccia visiva?"
  a: "Gli strati di convoluzione e di pooling, che estraggono le caratteristiche dell'immagine."
deep: "Nel cervello esiste anche un collegamento diretto tra V1 e V4. Qualcosa di simile c'è nelle reti residue di He e colleghi (2016), dove l'ingresso di uno strato può saltare lo strato successivo e arrivare due strati più avanti."
image_subjects:
  - it:Rete neurale convoluzionale
  - en:Convolutional neural network
  - it:Corteccia visiva
image_miss: "voce senza immagine libera: it:Rete neurale convoluzionale, e voce senza immagine libera: en:Convolutional neural network · voce senza immagine libera: en:Convolutional neural network, e voce senza immagine libera: it:Rete neurale convoluzionale · immagine troppo piccola (256 px): Brodmann_areas_17_18_19.png"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-17T02:23:40.898Z
---

# Le reti convoluzionali sono costruite sul modello della corteccia visiva

Nelle reti neurali convoluzionali (CNN) lo schema delle connessioni tra i neuroni artificiali si ispira all'organizzazione della corteccia visiva. Nel cervello l'area V1 rileva i bordi nel segnale che arriva dalla retina, V2 ne ricava proprietà semplici come orientamento e colore, V4 tratta attributi più complessi e il giro temporale inferiore riconosce l'oggetto. ==Nella rete, gli strati di convoluzione e di pooling fanno il lavoro di V1, V2 e V4: estraggono le caratteristiche dell'immagine.== La convoluzione fa scorrere un piccolo filtro sull'immagine, il pooling ne riduce le dimensioni. Il riconoscimento avviene poi negli ultimi strati, dove ogni nodo riceve tutti i risultati dello strato precedente.
