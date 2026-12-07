---
id: e2eb75-v3-01-il-calcolo-puo-diventare-una-dimostrazione
lang: it
kind: metodo
topics:
  - matematica
subtopics:
  - logica-fondamenti
source:
  id: e2eb75dd6415
  lang: it
  title: 'Problemi del millennio - Navier–Stokes: le soluzioni regolari possono "esplodere" anche senza forzante - Maddmaths!'
  author: Roberto Natalini
  site: maddmaths.simai.eu
  url: https://maddmaths.simai.eu/news-2/news-news-2/navier-stokes-20nov2026/
anchor: Un profilo approssimato è stato calcolato numericamente con il metodo di Newton.
anchor_check: exact
quiz:
  q: Perché il calcolo numerico da solo non basta a dimostrare un risultato matematico?
  a: "Un'approssimazione numerica non è una prova: serve dimostrare che gli errori sono controllati e che una soluzione esatta esiste vicino ad essa."
image_subjects:
  - en:Navier–Stokes existence and smoothness
  - en:Interval arithmetic
  - en:Computer-assisted proof
image:
  key: 81c3dd3b1f2e141d31340789.webp
  w: 496
  h: 502
  credit: C. Fukushima and J. Westerweel, Technical University of Delft, The Netherlands
  license: CC BY 3.0
  page: https://commons.wikimedia.org/wiki/File:False_color_image_of_the_far_field_of_a_submerged_turbulent_jet.jpg
  article: en:Navier–Stokes existence and smoothness
  subject: Esistenza e regolarità delle soluzioni delle equazioni di Navier-Stokes
deep: "Il calcolo al computer non produce da solo una dimostrazione: la trasforma quando ogni passaggio numerico è accompagnato da disuguaglianze verificabili. L'aritmetica intervallare serve proprio a impedire che gli arrotondamenti annullino la garanzia. Il risultato è una prova che altri possono controllare, purché il certificato sia pubblico e il calcolo ripetibile. Il rigore si sposta così dalla mente del matematico alla correttezza del programma e dei dati."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-21T09:56:48.076Z
---

# Il calcolo può diventare una dimostrazione rigorosa

Una dimostrazione matematica può essere in parte affidata al calcolatore. Il metodo funziona così: si calcola numericamente una soluzione approssimata, poi si verifica con disuguaglianze esplicite che, vicino a quella approssimazione, esista una soluzione esatta. Il controllo di queste disuguaglianze avviene in aritmetica intervallare, che tiene sotto stretto controllo gli errori di arrotondamento dei numeri in virgola mobile. ==Il calcolo numerico diventa così una prova rigorosa==, a patto che il certificato numerico sia reso pubblico e che il calcolo possa essere ripetuto da altri. Il punto delicato resta la fiducia nel software e nei dati usati.
