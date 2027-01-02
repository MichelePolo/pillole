---
id: 430204-v8-02-su-connessioni-lente-una-pagina-si
lang: it
kind: storia
context: Dan Luu, la pagina rotta da una dipendenza
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: 430204aba550
  lang: en
  title: How web bloat impacts users with slow connections
  site: danluu.com
  url: https://danluu.com/web-bloat/
anchor: Pages are often designed so that they're hard or impossible to read if some dependency fails to load.
anchor_check: exact
quiz:
  q: Perché su una connessione lenta molte pagine web risultano illeggibili anche se il codice HTML si carica?
  a: Perché dipendono da molte risorse aggiuntive, come fogli di stile e script, e su una rete lenta almeno una spesso non si carica, lasciando la pagina rotta.
deep: "Per Luu l'esperienza in un hotel rurale era simile: banda paragonabile a un modem a 56k (connessione telefonica a 56 kilobit al secondo) degli anni Novanta, latenza tra 500 e 1000 millisecondi, perdita di pacchetti (dati che non arrivano a destinazione) tra l'1% e il 10%. Funzionavano i blog con stile minimo e le pagine di accademici ferme al 1995, ma quasi nessun sito commerciale, a parte Google. L'articolo si è caricato dopo due ricaricamenti."
image_subjects:
  - en:Web page
  - en:JavaScript
  - en:Cascading Style Sheets
image:
  key: 539f2775366889a7bd6c9ccf.webp
  w: 800
  h: 800
  credit: Autore sconosciuto
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Logo_of_TC39.svg
  article: en:JavaScript
  subject: Logo del TC39
  bg: "#fc7c01"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-30T03:34:58.044Z
---

# Su connessioni lente una pagina si rompe spesso

Dan Luu racconta di aver provato a leggere un articolo di Joel on Software con una connessione mobile instabile. Il codice HTML (la struttura della pagina) si era caricato, ma una delle cinque richieste CSS (i fogli di stile) o una delle tredici richieste JavaScript (codice che fa funzionare la pagina nel browser) era scaduta senza risposta. Il risultato era una pagina rotta: prima del titolo comparivano tre schermate di barra laterale, menu e pubblicità. Molte pagine sono progettate in modo da diventare difficili o impossibili da leggere se una sola dipendenza non si carica. ==Su una rete lenta è normale che almeno una dipendenza fallisca.==
