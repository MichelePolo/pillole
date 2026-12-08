---
id: e626e5-v5-03-una-curva-piu-grande-puo-essere
lang: it
kind: concetto
context: Ed448 e le curve di Edwards
topics:
  - tecnologia
  - matematica
subtopics:
  - privacy-sicurezza
  - geometria-topologia
source:
  id: e626e5749b1c
  lang: en
  title: Goldilocks and Elliptic Curve Cryptography
  author: John D. Cook
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/06/ed448/
anchor: encryption using the Edwards curve Ed448 is faster than encryption using P-384
anchor_check: exact
quiz:
  q: Perché, nella crittografia a curve ellittiche, la curva Ed448 può essere più veloce di P-384 pur avendo chiavi più grandi?
  a: Perché le curve di Edwards si implementano in modo più efficiente, e i calcoli con Ed448 risultano più rapidi di quelli con P-384.
image_subjects:
  - en:Edwards curve
  - en:Curve448
deep: "Una chiave più lunga non implica un calcolo più lento: dipende dalla forma matematica della curva. Le curve di Edwards si implementano in modo più efficiente, e per questo le operazioni con Ed448 risultano più veloci di quelle con P-384, nonostante la chiave da 448 bit. Ed448 appartiene anche alle Safe Curves, pensate per ridurre gli errori di implementazione, cosa che P-384 non fa secondo Cook."
deep_from: idea
image:
  key: e7cd330a9ce3ae51f3c69997.webp
  w: 800
  h: 800
  credit: Georg-Johann
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Edward-curves.svg
  article: en:Edwards curve
  subject: Curve di Edwards per diversi valori di d
  subject_by: model
prompt_version: v5
model: claude-haiku-5-5
created: 2026-12-07T11:10:12.335Z
---

# Una curva più grande può essere più veloce

Ed448 usa chiavi da 448 bit, quindi a prima vista dovrebbe essere più lenta di P-384. Invece le operazioni con Ed448 risultano più veloci, perché le curve di Edwards si implementano in modo più efficiente delle altre. Ed448 rientra anche tra le Safe Curves, cioè quelle progettate per ridurre gli errori di implementazione, cosa che secondo Cook P-384 non fa. Il vantaggio nasce dalla struttura geometrica della curva, non dalla sua dimensione: una chiave più grande non significa sempre un calcolo più lento.
