---
id: 5d7cd2-v4-04-il-primo-nucleo-di-un-sistema
lang: it
kind: metodo
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 5d7cd2195fd5
  lang: en
  title: Programming and Writing
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/135
anchor: this initial design will greatly inform what will happen later
anchor_check: exact
quiz:
  q: Perché conviene dedicare cura particolare al primo nucleo di un sistema?
  a: Perché un buon progetto iniziale orienta in modo decisivo la crescita futura del sistema, anche se il nucleo è una piccola parte del tutto.
warnings:
  - corpo di 59 parole (60-120)
image_subjects: []
image_miss: nessun soggetto adatto
deep: Le scelte fatte nel primo nucleo finiscono per pesare su tutto ciò che viene dopo, anche quando quel nucleo occupa una frazione minima del sistema finale. Trattarlo come unica occasione significa accettare di buttare via versioni intere prima di fissare le fondamenta, perché correggere un'architettura sbagliata dopo che altri moduli dipendono da essa costa molto più che rifarla adesso.
deep_from: idea
prompt_version: v4
model: claude-haiku-5-5
created: 2026-11-29T10:33:24.174Z
---

# Il primo nucleo di un sistema va riscritto più volte

L'autore suggerisce che i programmatori possano imparare dagli scrittori. Quando si crea il nucleo iniziale di un sistema, conviene trattarlo come se fosse l'unica occasione e riscriverlo più volte per trovare il progetto migliore. Secondo questa ipotesi, un'architettura iniziale solida guida la crescita successiva, anche quando il nucleo originale resta una piccola parte di ciò che il sistema diventerà.
