---
id: 7a63f9-v3-05-le-simmetrie-si-descrivono-con-i
lang: it
kind: concetto
topics:
  - matematica
subtopics:
  - logica-fondamenti
source:
  id: 7a63f933bcd6
  lang: en
  title: "Shape, Symmetries, and Structure: The Changing Role of Mathematics in Machine Learning Research"
  author: Henry Kvinge
  site: The Gradient
  url: https://thegradient.pub/shape-symmetry-structure/
anchor: For example, for any symmetry transformation, there should be an inverse operation that undoes the symmetry.
anchor_check: exact
quiz:
  q: Perché il ridimensionamento di un'immagine non è una simmetria in senso matematico?
  a: "Perché non esiste un'operazione inversa ben definita: molte immagini diverse danno la stessa immagine ridotta."
image_subjects:
  - en:Group (mathematics)
  - en:Symmetry
  - en:Rotation (mathematics)
deep: "Quando una simmetria si lascia comporre e invertire, smette di essere un'impressione visiva e diventa una struttura precisa. Il gruppo è proprio questa struttura, e permette di trattare le trasformazioni come oggetti che si combinano tra loro. Il caso del ridimensionamento chiarisce il limite: rimpicciolire può far coincidere immagini diverse, quindi non si torna indietro, e senza inversa non c'è gruppo."
deep_from: idea
image:
  key: 18ed77831a7e9dc410235d77.webp
  w: 800
  h: 833
  credit: Booyabazooka
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Rubik%27s_cube.svg
  article: en:Group (mathematics)
  bg: "#ffffff"
  subject: Cubo di Rubik
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-05T07:14:27.387Z
---

# Le simmetrie si descrivono con i gruppi

La simmetria è un tema centrale della matematica perché permette di scomporre un problema in parti più semplici. Formalmente è descritta dal concetto di gruppo: un insieme con un'operazione che combina due elementi e produce un terzo elemento, con l'esistenza di un'inversa per ogni trasformazione. Le rotazioni di un cerchio formano un gruppo, mentre il ridimensionamento di un'immagine non ne forma uno, perché immagini diverse possono diventare la stessa immagine piccola e quindi non si può tornare indietro.
