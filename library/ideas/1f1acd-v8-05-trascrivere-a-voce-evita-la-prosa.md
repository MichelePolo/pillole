---
id: 1f1acd-v8-05-trascrivere-a-voce-evita-la-prosa
lang: it
kind: metodo
context: Simon Willison, le trascrizioni annotate dei video
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 1f1acd691f07
  lang: en
  title: Datasette video advent calendar retrospective
  author: Simon Willison
  site: Simon Willison’s Weblog
  url: https://simonwillison.net/2026/Dec/29/advent-calendar-retrospective/
anchor: it mostly avoids the risk of sloppy AI-generated prose, because the words that appear on the page are a lightly edited version of what I said out loud
anchor_check: exact
quiz:
  q: Perché nelle trascrizioni annotate dei video di Datasette Simon Willison ritiene di evitare la prosa sciatta generata dall'IA?
  a: Perché il testo in pagina è la trascrizione di ciò che ha detto lui a voce nel video, solo leggermente ritoccata, e non prosa scritta dal modello.
deep: Willison faceva girare un server di anteprima per rivedere ogni pagina prima della pubblicazione; chiedeva pochissime modifiche, e poiché usava la stessa sessione di chat, quelle richieste si riflettevano automaticamente nelle trascrizioni successive. Alla fine ha fatto estrarre a Claude Code lo schema in una skill (istruzioni riutilizzabili per l'agente) chiamata video-transcript-page.
image_subjects:
  - en:Simon Willison
  - en:Claude (language model)
image_miss: "en:Simon Willison: immagine già usata da un'idea della stessa fonte · en:Claude (language model): immagine già usata da un'idea della stessa fonte"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-30T03:34:58.155Z
---

# Trascrivere a voce evita la prosa sciatta dell'IA

Simon Willison non ama pubblicare video o slide da soli, e scrivere un articolo a partire da un intervento può richiedere ore. Per i video di Datasette ha fatto fare il lavoro a Claude: partendo dai sottotitoli e dal file video, il modello assembla una pagina HTML con la trascrizione appena ritoccata e meno di venti fotogrammi scelti da lui. Il vantaggio, dice Willison, è che si evita il rischio di prosa sciatta generata dall'IA, perché ==le parole in pagina sono quelle dette ad alta voce durante la registrazione==, solo leggermente rifinite.
