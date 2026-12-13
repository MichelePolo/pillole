---
id: f40166-v8-03-molte-opzioni-nuove-sono-scorciatoie-per
lang: it
kind: concetto
context: Dan Luu, le opzioni aggiunte ai comandi
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: f40166e31d07
  lang: en
  title: The growth of command line options, 1979-Present
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/cli-complexity/
anchor: people have added convenience flags for functionality that could have been done by cobbling together a series of commands
anchor_check: exact
quiz:
  q: Che tipo di funzione svolgono molte delle opzioni aggiunte nel tempo a comandi come mv, mkdir e tail?
  a: Sono opzioni di comodo che offrono in un solo comando ciò che si potrebbe già ottenere concatenando più comandi.
deep: "Per `mv` il meccanismo del backup mostra quanto le opzioni si moltiplichino: esistono due modi di richiederlo, uno con argomento e l'altro che legge un argomento implicito dalla variabile d'ambiente VERSION_CONTROL (un'impostazione del sistema che i programmi possono leggere), più un'opzione per cambiare il suffisso predefinito. In `tail`, `-f` mostra i nuovi cambiamenti, `-s` imposta ogni quanto controllarli, `--retry` riprova se il file manca."
warnings:
  - occhiello di 11 parole (avviso oltre 8)
image_subjects:
  - en:Pipeline (Unix)
  - en:Unix
  - en:Command-line interface
image_miss: "en:Pipeline (Unix): immagine già usata da un'idea della stessa fonte · en:Unix: immagine già usata da un'idea della stessa fonte · licenza non ammessa (GPL): Linux_command-line._Bash._GNOME_Terminal._screenshot.png"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-13T02:20:19.321Z
---

# Molte opzioni nuove sono scorciatoie per comandi combinabili

Secondo Dan Luu, molte delle opzioni aggiunte negli anni ai comandi Unix sono scorciatoie per cose che si potrebbero già fare concatenando più comandi. Già in Unix v7 `ls`, che elenca i file, aveva un'opzione per invertire l'ordine, ottenibile passando l'output a un ipotetico `tac`, un comando che rovescia l'ordine delle righe. `mv`, che sposta i file e all'inizio non aveva opzioni, oggi può creare copie di backup, non sovrascrivere mai, o sovrascrivere solo se il file è più recente. `mkdir`, che crea le cartelle, può impostare i permessi della nuova cartella e creare le cartelle genitore mancanti. `tail`, che mostra la parte finale di un file ed era nato con una sola opzione, ora può seguire un file man mano che cambia e ritentare se il file non è accessibile.
