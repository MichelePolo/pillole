---
id: 9bdf9e-v8-05-la-crittografia-post-quantistica-gira-su
lang: it
kind: concetto
context: Crittografia post-quantistica, gli standard del 2024
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
source:
  id: 9bdf9ec13a03
  lang: it
  title: Crittografia, intelligenza artificiale e computer quantistici
  author: Rocco De Nicola
  site: Scienza in rete
  url: https://www.scienzainrete.it/articoli/crittografia-intelligenza-artificiale-computer-quantistici/
anchor: si esegue sui computer ordinari e cambia solo la matematica con cui si concordano le chiavi e si firma
anchor_check: exact
quiz:
  q: Che cosa cambia, rispetto alla crittografia attuale, con la crittografia post-quantistica?
  a: Cambia solo la matematica con cui si concordano le chiavi e si firma, con problemi ritenuti difficili anche per un computer quantistico; funziona su computer ordinari.
deep: La combinazione, già diffusa nei principali browser, protegge il segreto se almeno uno dei due metodi resiste, purché il protocollo li combini correttamente. L'autenticazione dei siti richiede invece aggiornamenti propri, e la NSA, l'agenzia statunitense per la sicurezza nazionale, indica il passaggio alla crittografia post-quantistica anche per i sistemi che trattano informazioni classificate. Anche i nuovi standard, però, vanno messi alla prova, perché la loro sicurezza poggia su ipotesi matematiche da verificare di continuo.
image_subjects:
  - en:Post-quantum cryptography
  - en:Lattice-based cryptography
  - en:Cryptography
image_miss: "voce senza immagine libera: en:Post-quantum cryptography · voce senza immagine libera: en:Lattice-based cryptography, e voce senza immagine libera: it:Crittografia basata sui reticoli · en:Cryptography: immagine già usata da un'idea della stessa fonte"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-14T02:21:04.600Z
---

# La crittografia post-quantistica gira su computer ordinari

La crittografia post-quantistica non richiede computer quantistici: si esegue sui computer ordinari e cambia solo la matematica con cui si concordano le chiavi e si firma, scegliendo problemi ritenuti difficili anche per una macchina quantistica. I primi standard statunitensi, approvati nel 2024, comprendono ML-KEM per lo scambio di chiavi e due metodi di firma, ML-DSA e SLH-DSA. I primi due si basano sui reticoli, strutture che generalizzano l'idea di una griglia a molte dimensioni; SLH-DSA si basa sulle funzioni di hash, cioè sulle impronte crittografiche dei dati. ==Sul web si può già combinare uno scambio tradizionale e uno post-quantistico==, per esempio X25519 con ML-KEM.
