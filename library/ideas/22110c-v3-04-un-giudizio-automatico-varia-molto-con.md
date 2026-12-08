---
id: 22110c-v3-04-un-giudizio-automatico-varia-molto-con
lang: it
kind: dato
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 22110cbdc39c
  lang: en
  title: Senior SWE-Bench, napkin math, and winter tires
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/exercise-7/
anchor: The expected LLM-graded tastefulness result flips from the official result 23% of the time
anchor_check: exact
quiz:
  q: Perché un giudizio automatico della qualità del codice non è affidabile come misura?
  a: Perché la stessa valutazione può cambiare tra ripetizioni e tra modelli di valutazione, producendo esiti sbagliati in una quota rilevante dei casi.
warnings:
  - titolo di 11 parole (avviso oltre 10)
image_subjects:
  - en:Large language model
  - it:Modello linguistico di grandi dimensioni
  - en:Automated essay scoring
image_miss: "en:Large language model: immagine già usata da 40 idee · it:Modello linguistico di grandi dimensioni: immagine già usata da 40 idee · voce senza immagine libera: en:Automated essay scoring"
deep: "Un giudizio prodotto da un modello linguistico non è stabile come una misurazione fisica: ripetendo la valutazione, o cambiando modello, l'esito può spostarsi. Secondo l'autore, in una valutazione del codice il risultato cambiava in circa uno su cinque anche con lo stesso modello e la stessa configurazione. Ne discende che un punteggio automatico di qualità va trattato come una stima con un margine di errore, non come un dato. Quando manca un criterio numerico sensato, la conclusione più onesta è non assegnare alcun numero."
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-06T09:31:46.763Z
---

# Un giudizio automatico varia molto con il modello che lo esegue

Quando un modello linguistico valuta la qualità di un codice, il risultato può cambiare da una ripetizione all'altra e anche cambiando modello di valutazione. Secondo l'autore, in una valutazione l'esito cambiava in circa un caso su cinque anche con lo stesso modello e la stessa configurazione. Questo significa che un giudizio di qualità automatizzato può essere sbagliato in una quota non trascurabile dei casi. Quando non esiste un buon criterio numerico, meglio non assegnare alcun numero che inventarne uno privo di senso.
