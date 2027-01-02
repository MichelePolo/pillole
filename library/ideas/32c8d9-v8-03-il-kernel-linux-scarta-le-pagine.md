---
id: 32c8d9-v8-03-il-kernel-linux-scarta-le-pagine
lang: it
kind: concetto
context: Il kernel Linux e la semantica di fsync()
topics:
  - tecnologia
subtopics:
  - infrastrutture
  - storia-informatica
source:
  id: 32c8d963c5db
  lang: en
  title: "Fsyncgate: errors on fsync are unrecovarable"
  site: danluu.com
  url: https://danluu.com/fsyncgate/
anchor: Note that that has never been the case in Linux after hard writeback failures, AFAIK, so programs should definitely not assume that behavior.
anchor_check: exact
quiz:
  q: Perché secondo Anthony Iliopoulos il kernel Linux non tiene sporche le pagine che non riesce a scrivere?
  a: Perché gli errori gravi di solito persistono e conservare per sempre pagine non scrivibili equivarrebbe a una perdita di memoria.
deep: "Le obiezioni nella discussione sono tre: lo standard POSIX non specifica cosa accada dopo un errore di fsync(), ma dice che i dati del file vanno trasferiti, senza distinguere il momento della scrittura. Un errore persistente a livello di file potrebbe colpire altri processi non coinvolti. FreeBSD e Illumos, invece, tengono la pagina sporca e dicono la verità al secondo tentativo."
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - it:Linux
  - it:Kernel Linux
image_miss: "licenza non ammessa (FAL): GNU_and_Tux.svg · licenza non ammessa (Attribution): Tux.svg"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-18T02:21:06.568Z
---

# Il kernel Linux scarta le pagine che non riesce a scrivere

Il kernel Linux, spiega lo sviluppatore Jeff Layton citato nella discussione, non ha mai tenuto sporche le pagine dopo un errore grave di scrittura. Anthony Iliopoulos ne dà la ragione: i guasti di questo tipo di solito persistono e mantenere pagine che non si potranno mai scrivere equivarrebbe a una perdita di memoria. Il kernel quindi segnala l'errore una volta sola a chi chiama fsync() e poi considera le pagine pulite. Chi critica questo comportamento, come Andres Freund, propone di scartare i dati ma di continuare a segnalare l'errore finché l'applicazione non lo riconosce esplicitamente.
