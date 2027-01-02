---
id: 577b33-v8-02-il-kernel-linux-puo-correggere-gli
lang: it
kind: concetto
context: Il kernel Linux su ARM e /proc/cpu/alignment
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: 577b33911ade
  lang: en
  title: "Redis on the Raspberry Pi: adventures in unaligned lands"
  site: antirez.com
  url: http://antirez.com/news/111
anchor: There is code that GCC will emit that contains instructions that are not handled well by Linux 4.4.34.
anchor_check: exact
quiz:
  q: Perché su ARM non basta lasciare al kernel Linux il compito di correggere gli accessi non allineati alla memoria?
  a: Perché la correzione rende l'esecuzione molto lenta e non copre tutte le istruzioni, per cui il programma può comunque ricevere un errore di bus.
deep: "Il comportamento è regolato da /proc/cpu/alignment, dove contatori separati contano le correzioni in spazio utente e nel kernel. L'istruzione che fallisce nell'esempio è VLDR, che carica un registro per la matematica in virgola mobile: dmesg segnala che non viene riconosciuta. Antirez suppone che l'implementazione del kernel sia semplicemente incompleta."
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - en:Linux kernel
  - en:ARM architecture family
image:
  key: b33b05d5a119acafee857406.webp
  w: 800
  h: 683
  credit: "Logo-rework as vector-graphic: Smartcom5 Idea: Arm, Ltd., 2011 for ARMv8"
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:AArch64_logo.svg
  article: en:ARM architecture family
  subject: Logo di AArch64
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-22T02:20:24.668Z
---

# Il kernel Linux può correggere gli accessi non allineati, ma male

Su ARM il kernel Linux registra un gestore per le eccezioni da accesso non allineato: controlla l'operazione fallita, la simula in una funzione e riprende il processo. Secondo antirez, due motivi impediscono di affidarsi a questa correzione. Primo, ogni accesso corretto dal kernel è molto più lento di un normale accesso. Secondo, la correzione non è completa: nel kernel 4.4.34 un programma in C che legge un double (numero in virgola mobile) da un indirizzo non allineato termina con un errore di bus (SIGBUS), anche con la correzione attiva. ==Non conviene dunque scrivere codice che conti sulla correzione del kernel.==
