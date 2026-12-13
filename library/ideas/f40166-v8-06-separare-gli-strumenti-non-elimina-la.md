---
id: f40166-v8-06-separare-gli-strumenti-non-elimina-la
lang: it
kind: concetto
context: Dan Luu, clang e l'analisi statica
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: f40166e31d07
  lang: en
  title: The growth of command line options, 1979-Present
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/cli-complexity/
anchor: it's not really reasonable to have these static analysis tools operate on plain text and reimplement the entire compiler toolchain
anchor_check: exact
quiz:
  q: Perché, per Dan Luu, spezzare clang in più comandi separati non eliminerebbe la complessità?
  a: Perché i comandi separati dipenderebbero comunque dalla stessa infrastruttura del compilatore, con lo stesso onere di manutenzione, oppure dovrebbero reimplementarla.
deep: "Secondo Luu la formula «rendiamo tutto testo, così è semplice» regge come slogan ma non nel lavoro reale, dove la rappresentazione testuale spesso non è quella adatta. Lo stesso vale per curl, il programma che trasferisce dati in rete, passato, secondo Luu, da 3 a 40 protocolli, cioè regole di comunicazione: dividerlo in 40 comandi scritti da persone diverse darebbe di nuovo opzioni e formati incoerenti."
image_subjects:
  - en:Clang
  - en:LLVM
  - en:Static program analysis
image_miss: "licenza non ammessa (Apache License 2.0): Clang_21.1.7_version_and_compile_information_screenshot.webp · voce senza immagine libera: en:LLVM, e voce senza immagine libera: it:LLVM · voce senza immagine libera: en:Static program analysis"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-13T02:20:19.324Z
---

# Separare gli strumenti non elimina la complessità condivisa

Dan Luu mette alla prova con clang, un compilatore (il programma che traduce il codice sorgente in istruzioni per la macchina), un esempio di Doug McIlroy, tra i padri di Unix: i compilatori Unix non producono listati, cioè stampe del codice, perché un programma separato li stampa meglio. Oggi clang fa anche analisi statica, cioè controlla il codice senza eseguirlo: quando Luu scriveva, tra il 2017 e il 2020, prevedeva 79 controlli normali e 44 sperimentali. Anche se fossero comandi distinti, dipenderebbero dalla stessa infrastruttura del compilatore. Quella infrastruttura dovrebbe quindi offrire interfacce stabili, con un costo di manutenzione, oppure gli strumenti si romperebbero di continuo. Rifare tutto sul testo semplice obbligherebbe a reimplementare l'intera catena di strumenti del compilatore. Clang fa più di tutti i compilatori del 1979 messi insieme, e una versione semplice come quella di allora non potrebbe mantenere le stesse funzioni.
