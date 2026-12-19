---
id: 4b8028-v8-03-per-capire-certi-bug-serve-leggere
lang: it
kind: metodo
context: Salvatore Sanfilippo e l'assembler AMD64
topics:
  - tecnologia
subtopics:
  - architettura-software
  - storia-informatica
source:
  id: 4b8028f2fbc1
  lang: en
  title: A short tale of a read overflow
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/117
anchor: This is often the only way to understand what is happening during an heisenbug. Debuggers won’t help much.
anchor_check: exact
quiz:
  q: Perché antirez consiglia a chi fa programmazione di sistema di saper leggere l'assembler AMD64?
  a: Perché con le ottimizzazioni il codice generato è difficile da ricondurre al sorgente e i debugger aiutano poco, quindi l'assembler è spesso l'unico modo per capire un heisenbug.
deep: "Nell'episodio di Redis, l'assembler del binario inviato dall'utente non corrispondeva alla funzione C che antirez stava leggendo. La spiegazione non era un errore del compilatore: il sorgente analizzato era una versione più recente della funzione, dove il bug era già stato corretto. Compilando la versione vecchia con GCC 5.4.0 (il compilatore C del progetto GNU), lo stesso compilatore dell'utente, Fedor Indutny ottenne un codice identico."
image_subjects:
  - it:Assembly (linguaggio)
  - it:GNU Debugger
  - it:Processore x86-64
image_miss: "voce inesistente: it:Assembly (linguaggio) · licenza non ammessa (GPLv3): GNU_gdb_12.1_screenshot.png · voce inesistente: it:Processore x86-64"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T02:21:19.492Z
---

# Per capire certi bug serve leggere l'assembler

Secondo antirez, chi vuole fare programmazione di sistema dovrebbe imparare l'assembler AMD64 (il linguaggio che descrive le istruzioni eseguite dal processore), almeno per leggere il codice che il compilatore produce. Con le ottimizzazioni attive, i compilatori moderni generano un codice difficile da ricondurre al sorgente C, e questo rende più ostico il debug degli heisenbug, cioè i bug che cambiano comportamento o scompaiono quando li si osserva. In un caso del genere i debugger (i programmi che seguono l'esecuzione passo per passo) aiutano poco: GDB (il debugger del progetto GNU) indicava come punto del crash l'istruzione parent->size--, che non poteva essere la causa. ==Spesso solo l'assembler mostra cosa sta davvero eseguendo la macchina.==
