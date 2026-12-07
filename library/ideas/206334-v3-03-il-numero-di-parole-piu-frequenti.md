---
id: 206334-v3-03-il-numero-di-parole-piu-frequenti
lang: it
kind: concetto
topics:
  - matematica
  - letteratura
subtopics:
  - probabilita-statistica
  - saggistica
source:
  id: 2063347b816b
  lang: en
  title: Reproducing Hacker News writing style fingerprinting
  author: Salvatore Sanfilippo
  site: antirez.com
  url: http://antirez.com/news/150
anchor: if you use too many words you no longer capture the style, but the kind of content
anchor_check: exact
quiz:
  q: Perché usare troppe parole frequenti può peggiorare l'analisi dello stile?
  a: Perché le parole molto frequenti includono anche argomenti tipici, quindi il confronto riflette il tema e non lo stile di scrittura.
image_subjects:
  - it:Stilometria
  - en:Stylometry
  - en:Burrows's Delta
image_miss: "voce senza immagine libera: it:Stilometria, e voce senza immagine libera: en:Stylometry · voce senza immagine libera: en:Stylometry, e voce senza immagine libera: it:Stilometria · voce inesistente: en:Burrows's Delta"
deep: Con troppe parole frequenti nel confronto, il risultato finisce per riflettere l'argomento e non la mano di chi scrive. L'autore riporta che bastano circa 150 parole e che la letteratura considera ottimale un intervallo fra 150 e 500. La scelta di questo parametro non è quindi un dettaglio tecnico, perché cambia il tipo di somiglianza che il metodo misura. Anche i nomi di prodotti, quando entrano nel conteggio, spingono i testi a sembrare simili per argomento.
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-13T09:39:20.052Z
---

# Il numero di parole più frequenti da usare conta molto

Se si considerano troppe parole frequenti, il confronto finisce per catturare il tema di cui un utente parla e non il suo stile. L'autore dell'articolo ha scoperto che bastano circa 150 parole, e che l'intervallo tra 150 e 500 è considerato ottimale nella letteratura. Usare parole tematiche come nomi di prodotti porta a risultati che assomigliano per argomento, non per modo di scrivere.
