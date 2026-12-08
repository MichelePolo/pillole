---
id: 1f6345-v6-02-esponente-piu-basso-ma-solo-per
lang: it
kind: concetto
context: Algoritmi di Coppersmith e Winograd (1987)
topics:
  - matematica
subtopics:
  - altro
source:
  id: 1f63452b9038
  lang: it
  title: Come moltiplicare matrici (con l'aiuto dell'IA) - Maddmaths!
  author: Alberto Saracco
  site: maddmaths.simai.eu
  url: https://maddmaths.simai.eu/ricerca/mathai/come-moltiplicare-matrici-con-laiuto-dellia/
anchor: Il miglioramento è solo sulla carta, per matrici di ordine elevatissimo.
anchor_check: exact
quiz:
  q: Perché un algoritmo con esponente teorico più basso può non essere più veloce nel calcolo reale?
  a: Perché l'esponente descrive il comportamento per matrici molto grandi, mentre i coefficienti nascosti possono rendere il metodo più lento per dimensioni ragionevoli.
deep: "Il caso più chiaro è Strassen: per matrici due per due il suo metodo fa 25 operazioni contro le 12 del classico. Il vantaggio teorico dei metodi successivi compare solo per dimensioni elevatissime, e per il calcolo pratico si usano algoritmi con un esponente più alto, circa 2,7734. Un record sull'esponente non dice quindi quale metodo convenga davvero su un computer."
image_subjects:
  - en:Coppersmith–Winograd algorithm
  - en:Matrix multiplication algorithm
image_miss: "voce senza immagine libera: en:Matrix multiplication algorithm · voce senza immagine libera: en:Matrix multiplication algorithm"
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-08T13:22:50.968Z
---

# Esponente più basso, ma solo per matrici enormi

Negli ultimi quattro decenni l'esponente del costo del prodotto di matrici è sceso da circa 2,8 a poco più di 2,37, passo dopo passo. Ma questi miglioramenti riguardano il comportamento per dimensioni molto grandi: i coefficienti nascosti dagli algoritmi possono essere enormi, e per matrici di dimensioni ragionevoli i metodi più veloci sulla carta non battono quello classico. Per gli algoritmi usabili in pratica, il miglior esponente resta circa 2,7734. Una stima asintotica dice come cresce il costo, non quanto costa davvero una moltiplicazione.
