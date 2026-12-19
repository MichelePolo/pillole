---
id: 072ab7-v8-03-su-linux-un-errore-di-fsync
lang: it
kind: concetto
context: Linux, l'errore di fsync
topics:
  - tecnologia
subtopics:
  - infrastrutture
  - architettura-software
source:
  id: 072ab75b9a9a
  lang: en
  title: Files are fraught with peril
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/deconstruct-files/
anchor: an error on fsync is basically unrecoverable
anchor_check: exact
quiz:
  q: Perché su Linux un errore di fsync costringe database come Postgres a chiudersi, invece di riprovare la scrittura?
  a: Perché il filesystem scarta o segna come non modificati i dati che non è riuscito a scrivere, quindi un nuovo tentativo non è possibile in sicurezza e i dati possono andare persi.
deep: "Prima del secondo trimestre del 2018 circa, l'errore su Linux poteva perfino essere segnalato al processo sbagliato. Quando Postgres scoprì il comportamento, FreeBSD aveva un comportamento che si può considerare corretto, mentre OpenBSD e NetBSD facevano come Linux: un secondo tentativo dava successo anche se i dati erano persi. La chiamata syncfs, su Linux, non restituisce proprio errori."
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - en:Ext4
  - en:XFS
  - en:Btrfs
image_miss: "voce senza immagine libera: en:Ext4, e voce senza immagine libera: it:Ext4 · voce senza immagine libera: en:XFS, e voce senza immagine libera: it:XFS (file system) · voce senza immagine libera: en:Btrfs, e voce senza immagine libera: it:Btrfs"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-16T02:21:19.526Z
---

# Su Linux un errore di fsync spesso fa perdere i dati

Quando fsync, la chiamata che forza i dati su disco, restituisce un errore, i filesystem (i sistemi che organizzano i file sul disco) di Linux in genere non permettono di recuperare. Wilcox, a PGCon 2018 (un convegno su PostgreSQL), ha osservato che su XFS e btrfs i dati modificati non ancora scritti vengono scartati. Su ext4 non vengono scartati, ma sono segnati come non modificati, quindi non saranno riscritti su disco e, con poca memoria libera, possono sparire in qualsiasi momento. ==Il filesystem butta via proprio l'informazione necessaria per riprovare==, anche se la maggior parte degli errori del disco è transitoria. Per questo database molto usati come Postgres, MySQL e MongoDB si chiudono da soli, e il ripristino parte dall'ultimo checkpoint (punto di salvataggio coerente su disco).
