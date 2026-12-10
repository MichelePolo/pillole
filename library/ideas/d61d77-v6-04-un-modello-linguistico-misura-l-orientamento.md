---
id: d61d77-v6-04-un-modello-linguistico-misura-l-orientamento
lang: it
kind: metodo
context: Broso e Pinay, la misura dei discorsi parlamentari
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: d61d77ddf870
  lang: it
  title: Dove va il Parlamento? L'IA "misura" il dibattito politico italiano | M. Broso e J. Pinay
  author: Matteo Broso, Jeanne Pinay
  site: Lavoce.info
  url: https://lavoce.info/archives/116585/dove-va-il-parlamento-lia-misura-il-dibattito-politico-italiano/
anchor: Al modello sono state fornite le prime duecento parole di ciascun intervento, senza il nome né il partito dell’oratore
anchor_check: exact
quiz:
  q: Nello studio sui discorsi alla Camera, perché il modello che assegna il punteggio non riceve il nome dell'oratore?
  a: Perché il giudizio deve basarsi solo sul contenuto del testo, senza essere influenzato da chi parla o dal suo partito.
deep: Il metodo ha dei limiti. Il vocabolario di parole chiave decide quali discorsi entrano nell'analisi, cioè solo quelli con almeno due parole del tema. Il punteggio, inoltre, è il giudizio di un modello su duecento parole, non una lettura completa del discorso. I dettagli sulla sua costruzione sono nell'appendice del working paper.
image_subjects:
  - en:Large language model
  - en:Natural language processing
  - it:Camera dei deputati
image:
  key: 95ca208b977c4937825c2f51.webp
  w: 800
  h: 524
  credit: Ehécatl Cabrera
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Detalle_de_ensayo_sobre_plagio_generado_por_chatbot_de_IA.jpg
  article: it:Elaborazione del linguaggio naturale
  subject: Saggio sul plagio generato da ChatGPT
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-10T14:47:25.739Z
---

# Un modello linguistico misura l'orientamento politico

Per misurare il peso di un tema nei discorsi parlamentari si contano le parole chiave, che indicano quanto se ne parla. Per l'orientamento si chiede a un modello linguistico di assegnare un punteggio da meno due a più due. Il modello non sa chi parla: non riceve il nome né il partito dell'oratore, e riceve solo le prime duecento parole di ciascun intervento. Così il giudizio si basa sul testo e non su chi lo pronuncia.
