---
id: f40166-v8-01-i-comandi-unix-hanno-accumulato-opzioni
lang: it
kind: dato
context: Dan Luu, le opzioni dei comandi Unix
topics:
  - tecnologia
subtopics:
  - storia-informatica
  - architettura-software
source:
  id: f40166e31d07
  lang: en
  title: The growth of command line options, 1979-Present
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/cli-complexity/
anchor: We can see that the number of command line options has dramatically increased over time
anchor_check: exact
quiz:
  q: Che cosa mostra il confronto di Dan Luu tra versioni di Unix e di Linux dal 1979 al 2017 sul numero di opzioni dei comandi?
  a: Il numero di opzioni cresce molto nel tempo e non ci sono comandi che ne perdano.
deep: "Il conteggio ha regole precise: le opzioni ripetute, i sotto-valori e le varianti breve e lunga della stessa opzione valgono come una sola. Contano invece anche le opzioni dichiarate inattive, come `ls -g`. I comandi sono stati scelti dai file di cronologia pubblici su GitHub, escludendo quelli già complessi come curl, git e gcc. Il criterio di semplicità resta arbitrario."
image_subjects:
  - it:Unix
  - en:Unix
  - en:Command-line interface
image:
  key: 2d1429a5a6be515781246ab1.webp
  w: 772
  h: 544
  credit: Rwoodsmall
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:Simh-pdp11-unix-sysiii.png
  article: it:Unix
  subject: UNIX System III su PDP-11 simulato
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-13T02:20:19.314Z
---

# I comandi Unix hanno accumulato opzioni senza mai perderne

Dan Luu ha contato le opzioni da riga di comando (le lettere o parole, come `-l`, che modificano il comportamento di un comando) di alcuni comandi comuni in quattro sistemi: Unix v7 (1979) e le distribuzioni Linux Slackware 3.1 (1996), Ubuntu 12 (2012) e Ubuntu 17 (2017). Il numero cresce in modo netto, e non c'è alcun caso in cui un comando ne abbia meno di prima. Il caso di `ls`, il comando che elenca i file, è emblematico: sul manuale di macOS ha 38 opzioni di una sola lettera, mentre su Ubuntu 17, contando anche le opzioni lunghe, `--help` e `--version`, ne ha 58. Lo stesso Doug McIlroy, tra i padri di Unix e autore del precetto «fai una cosa sola e falla bene», lamenta che programmi che stavano in otto kilobyte oggi occupano un megabyte e che il manuale è diventato un piccolo volume con mille opzioni.
