---
id: e82dfd-v8-01-il-computer-non-risponde-cosi-in
lang: it
kind: concetto
context: Dan Luu, la latenza di tastiera e mouse
topics:
  - tecnologia
  - psicologia
subtopics:
  - infrastrutture
  - bias-cognitivi
source:
  id: e82dfd989ec5
  lang: en
  title: Terminal latency
  site: danluu.com
  url: https://danluu.com/term-latency/
anchor: The idea that computers respond quickly to input, so quickly that humans can’t notice the latency, is the most common performance-related fallacy I hear from professional programmers.
anchor_check: exact
quiz:
  q: Secondo Dan Luu, perché i computer di uso comune hanno una latenza di input spesso intorno ai 100 ms, nonostante si creda il contrario?
  a: Perché tra input e schermo il segnale attraversa molte fasi in sequenza, e parecchie durano un intero fotogramma; sommate, superano facilmente i 100 ms.
deep: Il motivo sta nella lunghezza della catena. Nella scomposizione di Robert Menzel per un gioco, il segnale passa dal mouse, dall'attesa dell'elaborazione, dalla simulazione, dal rendering (la produzione dell'immagine da mostrare), dalla GPU (il processore grafico), dalla sincronizzazione con lo schermo, dalla memorizzazione dei fotogrammi nel monitor e dal cambio dei pixel. Molte fasi durano un intero fotogramma, circa 16,6 ms, e sommandole si superano i 100 ms.
image_subjects:
  - en:Computer mouse
  - en:Input lag
image:
  key: 8d48bbc7713bb184043078e2.webp
  w: 800
  h: 701
  credit: Darkone
  license: CC BY-SA 2.5
  page: https://commons.wikimedia.org/wiki/File:3-Tasten-Maus_Microsoft.jpg
  article: en:Computer mouse
  subject: Mouse a tre pulsanti Microsoft
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-27T02:20:21.230Z
---

# Il computer non risponde così in fretta come crediamo

Secondo Dan Luu, l'idea che i computer reagiscano agli input così velocemente da non far percepire alcun ritardo è la fallacia sulle prestazioni che sente più spesso dai programmatori professionisti, e secondo lui è falsa. Quando si misura la latenza end-to-end, cioè il tempo che passa dalla pressione di un tasto o dal movimento del mouse alla comparsa dell'effetto sullo schermo, nei giochi su normali configurazioni si trovano di solito valori intorno ai 100 ms. Con una messa a punto accurata si arriva a circa 40 ms, ma pochi utenti la fanno, e resta lontano dai 10-20 ms in cui tablet e visori VR iniziano a sembrare naturali.
