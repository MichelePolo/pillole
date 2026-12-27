---
id: 9644f3-v8-01-esportare-il-nucleo-ai-moduli-rende
lang: it
kind: concetto
context: Salvatore Sanfilippo, i moduli di Redis
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 9644f378c5df
  lang: en
  title: Redis Loadable Modules System
  site: antirez.com
  url: http://antirez.com/news/106
anchor: "Directly exporting the Redis core functions to modules creates huge problems: the module starts to depend on the internal details of Redis."
anchor_check: exact
quiz:
  q: Perché per Sanfilippo esporre direttamente le funzioni interne di Redis ai moduli è un problema?
  a: "Perché i moduli dipendono dai dettagli interni: se il core evolve vanno riscritti, e quindi o l'ecosistema è fragile o il core resta bloccato."
deep: "Sanfilippo cita altri rischi dei moduli: incompatibilità di API tra versioni, moduli di bassa qualità che mandano in crash il sistema, perdita di identità di un sistema troppo estendibile. Ricorda anche sistemi popolari del passato in cui gli sviluppatori dovevano continuare a modificare i moduli per stare al passo con il nucleo, con risultati scadenti."
image_subjects:
  - en:Redis
  - en:Salvatore Sanfilippo
image_miss: "voce senza immagine libera: en:Redis, e voce senza immagine libera: it:Redis · en:Salvatore Sanfilippo: immagine già usata da 3 idee"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-27T02:20:21.239Z
---

# Esportare il nucleo ai moduli rende fragile tutto

Secondo Salvatore Sanfilippo (antirez), creatore di Redis (un database), un sistema estendibile ha un problema di fondo: per estenderlo davvero, un modulo deve accedere alle strutture interne. Se però il nucleo (core) esporta direttamente le sue funzioni, il modulo finisce per dipendere dai dettagli interni. Quando il core evolve, il modulo va riscritto. Le conseguenze sono due: o l'ecosistema dei moduli diventa fragile, o il core smette di evolvere. ==Né il core può fermarsi, né gli autori possono riscrivere i moduli a ogni versione.== Per questo serve uno strato intermedio che separi i due lati.
