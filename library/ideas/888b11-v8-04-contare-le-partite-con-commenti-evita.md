---
id: 888b11-v8-04-contare-le-partite-con-commenti-evita
lang: it
kind: metodo
context: Dan Luu, come contare i commenti
topics:
  - matematica
subtopics:
  - probabilita-statistica
source:
  id: 888b11fe7ef8
  lang: en
  title: Randomized trial on gender in Overwatch
  author: Dan Luu
  site: danluu.com
  url: https://danluu.com/overwatch-gender/
anchor: The model used probability of a comment happening in a game to avoid the problem that Kasumovic et al. ran into
anchor_check: exact
quiz:
  q: Perché nell'esperimento di Dan Luu su Overwatch non si contano i giocatori che fanno commenti negativi in ogni partita?
  a: "Perché non sono indipendenti: quando uno diventa negativo aumenta la probabilità che altri lo siano, e così quattro partite con un negativo varrebbero quanto una con quattro."
warnings:
  - titolo di 11 parole (avviso oltre 10)
deep: Per lo stesso motivo Luu non ha classificato il tono dei messaggi. I modelli di analisi del sentimento (classificazione automatica del tono di un testo), anche i più avanzati, spesso danno risultati insensati, e con così pochi commenti bisognerebbe classificarli a mano. Una classificazione manuale senza distorsioni richiederebbe una procedura in cieco (senza sapere a quale gruppo appartiene il commento), quindi altre persone coinvolte, magari non pagate o pagate poco.
image_subjects:
  - it:Statistica
  - en:Outlier
  - it:Probabilità
image:
  key: d49bd889f5ccc43dbd731bdc.webp
  w: 800
  h: 1208
  credit: OrbiliusMagister
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Messedaglia_-_la_statistica_e_i_suoi_metodi_01.JPG
  article: it:Statistica
  subject: Pagina del libro di Angelo Messedaglia
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-17T02:23:40.884Z
---

# Contare le partite con commenti limita il peso di un solo giocatore

Per confrontare le partite Dan Luu usa la probabilità che in una partita compaia almeno un commento di un certo tipo, non il numero totale di commenti. Così un giocatore che inveisce per tutta la partita non gonfia i conteggi, problema in cui è incappato lo studio di Kasumovic e colleghi, che lo risolsero eliminando i valori anomali (outlier). Contare i giocatori che commentano non basta: i loro comportamenti non sono indipendenti, perché quando uno diventa negativo cresce la probabilità che lo facciano anche altri, e quattro partite con un solo negativo varrebbero quanto una con quattro. ==Un modello più sofisticato aggiungerebbe parametri liberi (quantità che il ricercatore regola a piacere), dove possono infiltrarsi distorsioni.==
