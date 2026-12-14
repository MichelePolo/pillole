---
id: 9bdf9e-v8-04-la-sicurezza-crittografica-poggia-su-problemi
lang: it
kind: concetto
context: RSA, Diffie-Hellman e problemi difficili
topics:
  - matematica
  - tecnologia
subtopics:
  - teoria-dei-numeri
  - privacy-sicurezza
source:
  id: 9bdf9ec13a03
  lang: it
  title: Crittografia, intelligenza artificiale e computer quantistici
  author: Rocco De Nicola
  site: Scienza in rete
  url: https://www.scienzainrete.it/articoli/crittografia-intelligenza-artificiale-computer-quantistici/
anchor: la si riconduce alla difficoltà presunta di un problema matematico, che nessuno ha mai provato in modo definitivo
anchor_check: exact
quiz:
  q: Su che cosa si fonda, di solito, la sicurezza di un sistema crittografico a chiave pubblica come RSA?
  a: "Sulla difficoltà presunta di un problema matematico, come la fattorizzazione, che nessuno ha provato in modo definitivo: un nuovo metodo di soluzione indebolirebbe tutti gli schemi che ne dipendono."
deep: Anthropic ha pubblicato lavori teorici sui reticoli, strutture che generalizzano una griglia a molte dimensioni e su cui poggiano gli standard post-quantistici ML-KEM e ML-DSA. Per alcuni problemi il costo di un attacco quantistico cresce più lentamente del previsto con il grado dei polinomi, fissato a 256 negli standard. Secondo un gruppo di 21 crittografi, a quel valore il metodo richiede molto più lavoro dei migliori attacchi noti, già impraticabili.
image_subjects:
  - en:RSA (cryptosystem)
  - en:Diffie–Hellman key exchange
  - en:Public-key cryptography
image:
  key: 7ba4a4811ce38ab75db3f31a.webp
  w: 800
  h: 703
  credit: Aleksander.adamowski
  license: CC BY-SA 4.0
  page: https://commons.wikimedia.org/wiki/File:DiffieHellman.svg
  article: en:Diffie–Hellman key exchange
  subject: Schema dello scambio di chiavi Diffie-Hellman
  focus:
    x: 0.51
    y: 0.21
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-14T02:21:04.600Z
---

# La sicurezza crittografica poggia su problemi presunti difficili

In crittografia la sicurezza di solito non si dimostra in modo assoluto: la si riconduce alla difficoltà presunta di un problema matematico, che nessuno ha mai provato in modo definitivo. Il sistema RSA si basa sulla fattorizzazione: moltiplicare due grandi numeri primi è facile, risalire ai due fattori dal prodotto è, per quanto se ne sa, difficilissimo. Altri sistemi, come lo scambio di Diffie e Hellman, poggiano sul logaritmo discreto, il problema di risalire da un valore pubblico a quello privato. ==Un nuovo metodo per risolvere uno di questi problemi indebolirebbe tutti gli schemi che vi si basano.==
