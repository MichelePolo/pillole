---
id: 577b33-v8-03-memcpy-a-dimensione-fissa-evita-gli
lang: it
kind: metodo
context: Redis, USE_ALIGNED_ACCESS e memcpy()
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 577b33911ade
  lang: en
  title: "Redis on the Raspberry Pi: adventures in unaligned lands"
  site: antirez.com
  url: http://antirez.com/news/111
anchor: for a fixed size mecpy call like memcpy(src,dst,sizeof(uint64_t)) the compiler is smart enough to avoid calling the function
anchor_check: exact
quiz:
  q: Perché in Redis sostituire una lettura via puntatore con memcpy() di dimensione fissa non rallenta il programma?
  a: Perché il compilatore, con dimensione nota, non chiama la funzione ma genera direttamente le istruzioni più veloci adatte alla piattaforma, anche con indirizzi non allineati.
deep: Le correzioni sono nate dai test di Redis, che avevano rivelato crash nelle operazioni sui bit e nelle funzioni di hash, anche se il programma sembrava funzionare in modo superficiale. Dopo le correzioni, su due Raspberry Pi (un modello B e un Pi 3) i test passavano tutti, salvo uno sulla generazione delle tracce di chiamata nei rapporti di crash.
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - en:Memcpy
  - en:Redis
image_miss: "voce senza immagine libera: en:C string handling · voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-22T02:20:24.669Z
---

# memcpy() a dimensione fissa evita gli accessi non allineati senza costo

Per far funzionare Redis su architetture che non gestiscono gli accessi non allineati, Sanfilippo ha definito il simbolo USE_ALIGNED_ACCESS in compilazione. Il codice evita così le scorciatoie con accessi non allineati, oppure sostituisce la lettura diretta tramite puntatore con una chiamata a memcpy(), la funzione che copia byte da un indirizzo a un altro. Si potrebbe pensare che sia più lenta, ma con una dimensione fissa, per esempio sizeof(uint64_t), il compilatore non chiama la funzione: genera le istruzioni più rapide adatte alla piattaforma. ==Su x86 la chiamata diventa una sola istruzione MOV.==
