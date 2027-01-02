---
id: 17a127-v8-03-i-campi-opzionali-servono-a-far
lang: it
kind: concetto
context: Protocol Buffers, i campi opzionali
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 17a127087e4f
  lang: en
  title: HN comments are underrated
  site: danluu.com
  url: https://danluu.com/hn-comments/
anchor: Optional fields are not primarily about nullability but about compatibility.
anchor_check: exact
quiz:
  q: Secondo l'autore di Protocol Buffers 2, a che cosa servono soprattutto i campi opzionali?
  a: "A mantenere la compatibilità: permettono di aggiungere campi nel tempo senza rompere i programmi che usano versioni diverse del protocollo."
deep: Lo stesso autore spiega perché un oneof (un campo che contiene uno solo tra più tipi possibili) non si può ripetere. Se in un elenco di elementi di tipi diversi, come i token di un parser, si volesse poi aggiungere la posizione nel sorgente, ci si ritroverebbe con un secondo elenco parallelo. Incapsulare l'oneof in un messaggio e ripetere quello permette di aggiungere campi senza perdere compatibilità.
image_subjects:
  - en:Protocol Buffers
  - it:Google
  - it:Serializzazione
image:
  key: a59d723def37d84cc920316f.webp
  w: 800
  h: 379
  credit: Google
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Google_Search_screenshot_in_2026_(EN).png
  article: it:Google
  subject: Pagina iniziale di Google
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-31T02:20:36.716Z
---

# I campi opzionali servono a far evolvere i protocolli

Chi ha scritto la versione 2 di Protocol Buffers (il formato di Google per serializzare i dati scambiati tra programmi) sostiene che i campi opzionali non riguardano soprattutto l'assenza di un valore, ma la compatibilità. In un sistema distribuito non si possono aggiornare contemporaneamente le due estremità di un protocollo, e ==il vantaggio principale del formato è poter aggiungere campi nuovi nel tempo senza rompere i programmi esistenti==. Campi che sembravano obbligatori (required) si sono spesso rivelati opzionali: per questo, nella pratica, conviene dichiararli tutti opzionali. Gli schemi di negoziazione della versione, in cui i due lati concordano un protocollo rigido, costringono invece a mantenere percorsi di codice paralleli.
