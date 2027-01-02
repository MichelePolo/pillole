---
id: 690b3d-v8-02-le-firme-post-quantistiche-sono-molto
lang: it
kind: dato
context: ML-DSA-65 contro le firme ECDSA
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
source:
  id: 690b3dea28a0
  lang: en
  title: Post-quantum digital signatures | Zcash Bonsai signatures
  author: John
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/22/post-quantum-digital-signatures/
anchor: Post-quantum signatures are a couple orders of magnitude larger than elliptic curve-based signatures.
anchor_check: exact
quiz:
  q: Qual è il principale svantaggio delle firme post-quantistiche rispetto a quelle basate su curve ellittiche?
  a: "Sono molto più grandi, di un paio di ordini di grandezza: una firma ML-DSA-65 occupa circa 50 volte una firma ECDSA."
deep: Nella criptovaluta Zcash lo schema Bonsai, basato su hash (funzioni che trasformano un dato in un'impronta di lunghezza fissa), produce firme di 7812 byte, circa 122 volte più grandi delle precedenti. Secondo Cook, firme così grandi probabilmente saranno usate poco e quindi non faranno crescere in modo significativo la blockchain, il registro condiviso delle transazioni. Bonsai, però, non è una soluzione di lungo periodo.
image_subjects:
  - en:Digital signature
  - en:Elliptic-curve cryptography
  - en:Post-quantum cryptography
image:
  key: b91bacd9308617eacb3f579c.webp
  w: 800
  h: 889
  credit: "derivative work: Pbroks13 Elliptic_curve_simple.png: Created by Sean κ. + 23:33, 27 May 2005 (UTC)"
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:Elliptic_curve_simple.svg
  article: en:Elliptic-curve cryptography
  subject: Curva ellittica
  bg: "#ffffff"
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-23T02:20:45.652Z
---

# Le firme post-quantistiche sono molto più grandi

Il prezzo principale delle firme post-quantistiche è la dimensione. Secondo John D. Cook, sono più grandi di un paio di ordini di grandezza (cioè circa cento volte) rispetto alle firme basate su curve ellittiche. Per ML-DSA-65, l'algoritmo post-quantistico più raccomandato, una firma occupa 3309 byte, circa 50 volte una firma ECDSA, l'algoritmo su curve ellittiche oggi diffuso. ==Questo compromesso è uno dei motivi che frenano il passaggio immediato== ai nuovi schemi.
