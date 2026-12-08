---
id: a465ea-v6-01-trascrizione-in-diretta-rielaborare-clip-che
lang: it
kind: metodo
context: Simon Willison, l'app per Cohere Transcribe 2
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: a465ea7fa9e6
  lang: en
  title: A web app for running live transcription through Cohere Transcribe 2
  author: Simon Willison
  site: Simon Willison’s Weblog
  url: https://simonwillison.net/2026/Dec/7/transcribe-2/
anchor: Live transcription isn't supported directly by the models, but Claude Opus 5.5 figured out we could detect small pauses in the audio
anchor_check: exact
quiz:
  q: Nel metodo di trascrizione in diretta che Simon Willison descrive per Cohere Transcribe 2, come si simula un flusso continuo con modelli che lavorano su audio completi?
  a: Si rileva una piccola pausa nell'audio, si trascrive dall'inizio fino a quella pausa e si ritrascrive la clip che cresce, fino a un massimo di 20 secondi.
deep: "La pausa funziona come punto di taglio: ogni elaborazione parte da un inizio di frase riconoscibile e non da un punto casuale dell'audio. Il tetto di 20 secondi fissa la lunghezza massima della clip che viene rielaborata. Il prezzo di questo approccio è che il testo già visibile può cambiare, e chi legge deve accettare che alcune parole si correggano mentre le guarda."
image_subjects:
  - en:Simon Willison
  - it:Riconoscimento vocale
image:
  key: 4efc93679d137bfe82cdbf4c.webp
  w: 800
  h: 889
  credit: Paul Downey from Berkhamsted, UK
  license: CC BY 2.0
  page: https://commons.wikimedia.org/wiki/File:Simon_Willison_(2929211382)_(cropped).jpg
  article: en:Simon Willison
  subject: Simon Willison
  focus:
    x: 0.46
    y: 0.52
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-08T13:22:50.922Z
---

# Trascrizione in diretta: rielaborare clip che crescono

I modelli di trascrizione vocale come Cohere Transcribe 2 lavorano su un audio completo, non su un flusso continuo, quindi la trascrizione in diretta va costruita fuori dal modello. Simon Willison descrive il metodo: si rileva una piccola pausa nell'audio, si trascrive tutto dal punto di partenza fino a quella pausa e poi si ritrascrive la clip man mano che cresce, fino a un limite di 20 secondi. ==Ogni nuova elaborazione può correggere le parole già mostrate==, perché un contesto più lungo chiarisce errori che prima non si vedevano.
