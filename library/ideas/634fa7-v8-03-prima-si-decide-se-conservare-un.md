---
id: 634fa7-v8-03-prima-si-decide-se-conservare-un
lang: it
kind: metodo
context: Cifratura e cancellazione dei dati secondo Pastore
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
source:
  id: 634fa7ac0e29
  lang: it
  title: "Nexi, CVV rubati: il rischio dei dati conservati senza motivo"
  author: Valerio Pastore
  site: Agenda Digitale
  url: https://www.agendadigitale.eu/sicurezza/nexi-cvv-rubati-il-rischio-dei-dati-conservati-senza-motivo/
anchor: Cifratura e cancellazione vengono spesso presentate come alternative.
anchor_check: exact
quiz:
  q: Perché cifratura e cancellazione dei dati non sono alternative, ma due passaggi in sequenza?
  a: Perché prima si decide se un dato serva davvero, e solo per quelli da tenere si sceglie come proteggerli; cifrare non giustifica conservare ciò che non serve.
deep: "La normativa europea riconosce il valore della cifratura: l'art. 34, paragrafo 3, lettera a), del GDPR (il regolamento europeo sulla protezione dei dati personali) esonera il titolare dall'avvisare gli interessati di una violazione se i dati sono resi incomprensibili a chi non è autorizzato. Dati illeggibili e dati in chiaro hanno quindi conseguenze diverse. L'avviso di Nexi non dice se i dati sottratti fossero cifrati."
image_subjects:
  - en:Key (cryptography)
  - en:Payment Card Industry Data Security Standard
image:
  key: a337af7a0f809aa60b42dc5f.webp
  w: 800
  h: 1489
  credit: Abraham von Franckenberg
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Postel-franckenberg-key-house-of-david-1646.jpg
  article: it:Chiave (crittografia)
  subject: Illustrazione della chiave di David
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-27T02:20:21.235Z
---

# Prima si decide se conservare un dato, poi come proteggerlo

Cancellare tutto è impossibile: una transazione va contabilizzata, se serve contestata e talvolta documentata davanti a un'autorità anche dopo anni. I dati che occorre conservare vanno cifrati (resi illeggibili senza una chiave segreta) fin dall'origine, con le chiavi di cifratura custodite separatamente dal sistema che li ospita; altrimenti chi viola il sistema trova sia l'archivio sia la chiave per leggerlo. Secondo Valerio Pastore cifratura e cancellazione non sono alternative, ma due domande in successione: ==prima si stabilisce se un dato sia necessario, poi come proteggerlo==. Per questo cifrare il CVV non giustifica la sua conservazione quando non serve più.
