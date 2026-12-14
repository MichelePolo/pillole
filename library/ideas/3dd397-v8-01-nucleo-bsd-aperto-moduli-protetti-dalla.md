---
id: 3dd397-v8-01-nucleo-bsd-aperto-moduli-protetti-dalla
lang: it
kind: concetto
context: Antirez, Redis e i suoi moduli
topics:
  - tecnologia
subtopics:
  - altro
source:
  id: 3dd39729e372
  lang: en
  title: Redis will remain BSD licensed
  site: antirez.com
  url: http://antirez.com/news/120
anchor: But it’s not ok to give away that value to everybody willing to resell it.
anchor_check: exact
quiz:
  q: Perché Redis Labs, secondo Antirez, rilascia alcuni suoi moduli con Apache più Common Clause invece che in modo del tutto aperto?
  a: Perché vuole offrire il valore aggiunto dei moduli solo a chi li compila da sé o ai propri clienti, non a chi vuole rivenderlo.
deep: "Un esempio è il modulo RediSearch: era sotto AGPL, licenza pensata perché chi offre il software come servizio ridistribuisca i miglioramenti, e ora passa ad Apache più Common Clause. La pagina di Redis Labs sulla Common Clause fu letta come un cambio di licenza di Redis stesso, e Antirez ammette che l'informazione non era chiara e completa."
image_subjects:
  - en:Redis
  - en:Salvatore Sanfilippo
  - en:BSD licenses
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · en:Salvatore Sanfilippo: immagine già usata da 3 idee · voce senza immagine libera: en:BSD licenses, e voce senza immagine libera: it:Licenze BSD"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-14T02:21:04.622Z
---

# Nucleo BSD aperto, moduli protetti dalla rivendita

Secondo Antirez, autore di Redis, il nucleo del database resta sotto licenza BSD, la più permissiva (consente qualsiasi uso del codice). Alcuni moduli sviluppati da Redis Labs, l'azienda che sostiene il progetto, passano invece ad Apache (licenza open source permissiva) con la Common Clause, una clausola aggiunta alla licenza di base. Sono un valore aggiunto che l'azienda vuole offrire solo a chi compila e installa il sistema da sé o ai propri clienti, ==non a chiunque voglia rivenderlo==. Antirez osserva che componenti che avrebbero potuto restare del tutto proprietari (closed source) sono così disponibili con una licenza più permissiva.
