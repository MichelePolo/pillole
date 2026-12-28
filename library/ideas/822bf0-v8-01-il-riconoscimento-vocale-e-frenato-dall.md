---
id: 822bf0-v8-01-il-riconoscimento-vocale-e-frenato-dall
lang: it
kind: concetto
context: Salvatore Sanfilippo, il riconoscimento vocale su Android
topics:
  - tecnologia
subtopics:
  - altro
source:
  id: 822bf06334ef
  lang: en
  title: Three ideas about text messages
  site: antirez.com
  url: http://antirez.com/news/105
anchor: My theory is that the user interface to activate and use the voice recognition feature is so bad to be the main barrier to make this feature a big hit.
anchor_check: exact
quiz:
  q: Secondo Sanfilippo, perché il riconoscimento vocale di Android è poco usato nonostante sbagli di rado?
  a: Perché l'interfaccia per attivarlo e usarlo è scomoda, con ritardi e un uso poco chiaro, e questo toglie il vantaggio del parlare al telefono.
deep: Per Sanfilippo la soluzione è un pulsante da tenere premuto mentre si parla. Il sistema registra subito la voce e si collega ai server in modo asincrono, cioè senza bloccare la registrazione. Il testo compare man mano che arriva e, al rilascio, la dettatura finisce. Le parole inserite potrebbero essere in un grigio diverso, così da toccarle e scegliere alternative in caso di errore. È una sua proposta, non un risultato misurato.
image_subjects:
  - it:Riconoscimento vocale
  - it:Android
  - en:Android (operating system)
image_miss: "voce senza immagine libera: it:Riconoscimento vocale, e voce senza immagine libera: en:Speech recognition · licenza non ammessa (Apache License 2.0): Android_17_Beta_3_Screenshot_en-us.png · voce senza immagine libera: en:Android (operating system), e licenza non ammessa (Apache License 2.0): Android_17_Beta_3_Screenshot_en-us.png"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-28T02:19:26.586Z
---

# Il riconoscimento vocale è frenato dall'interfaccia, non dalla precisione

Secondo Salvatore Sanfilippo (antirez), il riconoscimento vocale di Android, appoggiato ai server di Google, sbaglia ormai di rado, eppure pochi lo usano ogni giorno. La sua ipotesi è che il collo di bottiglia sia l'interfaccia: il pulsante per attivarlo non è in evidenza, c'è un ritardo prima del segnale acustico e non è chiaro come fermare la registrazione, soprattutto in ambienti rumorosi. Con ritardi e un'esperienza confusa si perde il vantaggio principale del parlare al telefono. ==Un sistema accurato resta poco usato se attivarlo costa fatica.==
