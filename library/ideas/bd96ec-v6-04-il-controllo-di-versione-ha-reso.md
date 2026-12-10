---
id: bd96ec-v6-04-il-controllo-di-versione-ha-reso
lang: it
kind: dato
context: Dan Luu, sull'innovazione nel controllo di versione
topics:
  - tecnologia
subtopics:
  - storia-informatica
  - architettura-software
source:
  id: bd96ec284464
  lang: en
  title: Against essential and accidental complexity
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/essential-complexity/
anchor: Branches were simulated by simply copying the entire source tree and then manually attempting to merge copies of the source tree.
anchor_check: exact
quiz:
  q: Come venivano gestiti i rami di sviluppo nel progetto Windows 2000 prima di strumenti adeguati di controllo di versione, secondo Dan Luu?
  a: Copiando l'intero albero dei sorgenti e fondendo a mano le copie, con pochissime modifiche integrate ogni giorno.
deep: Il caso mostra come un progresso che sembra banale, come il merge automatico, possa cambiare ciò che si riesce a costruire. Il progetto di Windows 2000 coinvolgeva migliaia di persone, e il collo di bottiglia era la fusione manuale del codice. Un guadagno di un ordine di grandezza in produttività era quindi ancora possibile dieci anni dopo lo scritto di Brooks.
image_subjects:
  - en:Windows 2000
  - en:Version control
  - en:Microsoft
image:
  key: c60cb969f7f7f4dcd84953fb.webp
  w: 800
  h: 1964
  credit: "Revision_controlled_project_visualization.svg: * Subversion_project_visualization.svg: Traced by Stannered, original…"
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Revision_controlled_project_visualization-2010-24-02.svg
  article: it:Controllo versione
  subject: Albero della cronologia di un progetto
  bg: "#ffffff"
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-08T13:22:51.074Z
---

# Il controllo di versione ha reso possibili grandi progetti

Negli anni Novanta Microsoft sviluppava Windows 2000 senza un sistema di controllo di versione in grado di gestire rami e repository di quella dimensione. Le unioni si facevano copiando interi alberi di sorgenti e fondendoli a mano, con al massimo un centinaio di modifiche al giorno. Strumenti con rami e merge automatico, arrivati solo dopo, hanno tolto quel collo di bottiglia, dimostrando che il guadagno di produttività non era affatto limitato come sosteneva Brooks.
