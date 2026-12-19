---
id: bd1d1d-v8-03-il-periodo-tipico-e-circa-n
lang: it
kind: dato
context: John D. Cook, la funzione T(n) e l'OEIS
topics:
  - matematica
subtopics:
  - teoria-dei-numeri
source:
  id: bd1d1d51af79
  lang: en
  title: Stumbling into an interesting problem
  author: John
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/18/stumbling-into-an-interesting-problem/
anchor: My first few experiments all happened to have small values of T(n), but T(n) is typically around √n, though it varies quite a bit.
anchor_check: exact
quiz:
  q: Come si comporta in genere il periodo T(n) della frazione continua di √n al crescere di n?
  a: È tipicamente intorno a √n, con ampie variazioni da un valore di n all'altro.
deep: "Cook è arrivato alla questione per caso: provando valori di n per l'esempio, ne ha incontrato uno, piccolo, la cui radice quadrata aveva un periodo sorprendentemente lungo, anche se non ricorda quale. Ha sospettato che T(n) fosse interessante e ha trovato la successione nell'OEIS, l'enciclopedia online delle successioni di interi, con il codice A003285. Per approfondire rimanda all'articolo di Marius Beceanu citato nella pagina."
image_subjects:
  - en:On-Line Encyclopedia of Integer Sequences
  - en:Continued fraction
  - en:Pell's equation
image_miss: "voce senza immagine libera: en:On-Line Encyclopedia of Integer Sequences, e voce senza immagine libera: it:On-Line Encyclopedia of Integer Sequences · voce senza immagine libera: en:Continued fraction · en:Pell's equation: immagine già usata da un'idea della stessa fonte"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-19T02:21:11.374Z
---

# Il periodo tipico è circa √n, ma varia molto

Per risolvere l'equazione di Pell (un'equazione da risolvere in numeri interi) si sviluppa √n in frazione continua regolare, una scrittura che approssima il numero con interi e frazioni annidate, e se ne cerca il periodo T(n), la lunghezza del blocco di termini che si ripete. Secondo John D. Cook, T(n) è tipicamente intorno a √n, anche se varia parecchio da un n all'altro. I suoi primi esperimenti avevano dato per caso valori piccoli di T(n), non rappresentativi del comportamento tipico.
