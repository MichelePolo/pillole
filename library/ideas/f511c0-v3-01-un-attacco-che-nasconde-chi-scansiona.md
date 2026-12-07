---
id: f511c0-v3-01-un-attacco-che-nasconde-chi-scansiona
lang: it
kind: metodo
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
source:
  id: f511c001562f
  lang: en
  title: The origins of the Idle Scan
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/139
anchor: Instead all others it allows you to scan using spoofed packets, so scanned hosts can't see your real address.
anchor_check: exact
quiz:
  q: Come fa l'Idle scan a non far vedere al bersaglio l'indirizzo reale di chi scansiona?
  a: Usa pacchetti con mittente falsificato che sembrano provenire da un terzo computer inattivo, e osserva il contatore di quest'ultimo.
image_subjects:
  - en:Idle scan
  - en:Nmap
deep: Il trucco sta nel far credere al bersaglio che a parlare sia un altro computer. Chi scansiona non compare nei pacchetti ricevuti, e può dedurre lo stato delle porte osservando il contatore di identificazione dell'intermediario. Un dettaglio che sembrava marginale diventa così il canale con cui si legge la rete. Il caso mostra che anche un campo pensato per altri scopi può trasformarsi in un punto debole.
deep_from: idea
image:
  key: a93dc957d27d5e14b9a2fe64.webp
  w: 784
  h: 273
  credit: Shiningfm
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Idlescan.png
  article: en:Idle scan
  bg: "#ffffff"
  subject: Idle scan su una porta aperta
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-25T11:25:56.961Z
---

# Un attacco che nasconde chi scansiona

L'Idle scan è una tecnica per capire quali porte di un computer sono aperte senza rivelare la propria identità. Invece di inviare pacchetti a proprio nome, chi attacca usa un terzo computer inattivo come intermediario: il bersaglio vede pacchetti che sembrano provenire dall'intermediario. L'attaccante, osservando come cambia il contatore di identificazione di quell'intermediario, ricava le informazioni che gli servono. ==Il bersaglio non vede mai l'indirizzo reale di chi sta scansionando.== Il metodo nasce dall'osservazione di un campo che sembrava innocuo, e mostra come un dettaglio tecnico possa diventare una vulnerabilità sfruttabile.
