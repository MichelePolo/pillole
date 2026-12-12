---
id: dd41d3-v6-01-parametri-non-spiegati-generano-sospetto-legittimo
lang: it
kind: concetto
context: Le curve NIST progettate dalla NSA
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
source:
  id: dd41d39188bc
  lang: en
  title: The rehabilitation of curve P-384
  author: John D. Cook
  site: John D. Cook | Applied Mathematics Consulting
  url: https://www.johndcook.com/blog/2026/12/03/the-rehabilitation-of-a-curve/
anchor: After the Snowden revelations, researchers became suspicious that the curves may have been designed with a backdoor.
anchor_check: exact
quiz:
  q: Nelle curve NIST progettate dalla NSA, che cosa alimentava il sospetto di una porta di servizio nascosta?
  a: Il fatto che i parametri usati per generarle non fossero spiegati, e che chi aveva fissato i valori di partenza non ricordasse come li avesse scelti.
deep: John D. Cook ricorda il caso di Dual_EC_DRBG, un generatore di numeri casuali standardizzato con parametri sospetti, che giustifica la diffidenza. Secondo Cook, alcuni ricercatori di Anthropic hanno ricostruito a ritroso il processo usato per generare i seed delle curve NIST, un esito che non dipende dalla memoria di chi le ha scelte. Il sospetto si scioglie quindi con un controllo indipendente, non con una dichiarazione di fiducia.
image_subjects:
  - it:Curve ellittiche
  - it:National Security Agency
image:
  key: 451e2716aec3a056c18a2588.webp
  w: 800
  h: 1123
  credit: "Addition_on_cubic.jpg: Jean Brette derivative work: Beao"
  license: CC BY 3.0
  page: https://commons.wikimedia.org/wiki/File:Addition_on_cubic_(clean_version).svg
  article: it:Curva ellittica
  subject: Addizione geometrica su una cubica
  bg: "#ffffff"
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T18:19:23.852Z
---

# Parametri non spiegati generano sospetto legittimo

Le curve ellittiche standardizzate dal NIST sono state progettate dalla NSA, e dopo le rivelazioni di Snowden molti ricercatori temevano che contenessero una porta di servizio nascosta. Il sospetto non nasce da una prova, ma dal fatto che i parametri usati per generarle non erano spiegati: quando chi ne aveva fissato i valori di partenza (seed) fu interrogato, non ricordava come li avesse scelti. In crittografia la fiducia dipende dalla verificabilità: una costante che nessuno può ricostruire pesa quanto una costante sospetta, anche se è innocente.
