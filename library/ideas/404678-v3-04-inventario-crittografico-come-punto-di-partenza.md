---
id: 404678-v3-04-inventario-crittografico-come-punto-di-partenza
lang: it
kind: metodo
topics:
  - tecnologia
subtopics:
  - privacy-sicurezza
  - architettura-software
source:
  id: 404678973fa7
  lang: it
  title: "Quantum computing e sicurezza: cosa devono fare oggi le aziende"
  author: Livio Pianura
  site: Agenda Digitale
  url: https://www.agendadigitale.eu/sicurezza/quantum-computing-e-sicurezza-cosa-devono-fare-oggi-le-aziende/
anchor: Costruire una mappa, detta CBOM (Cryptographic Bill of Materials)
anchor_check: exact
quiz:
  q: Perché l'inventario crittografico è il prerequisito di un piano post-quantistico?
  a: Perché senza sapere dove si usa la crittografia non si possono stabilire priorità né pianificare le sostituzioni.
image_subjects:
  - it:Certificato digitale
  - en:Cryptography
deep: Prima di cambiare qualsiasi algoritmo bisogna sapere dove viene usato, e questo vale anche per componenti che nessuno considera crittografici, come una libreria di terze parti. Una distinta dei componenti crittografici, costruita come la distinta del software, rende visibili le dipendenze nascoste. Senza di essa le priorità restano supposizioni, e un sistema vulnerabile può passare inosservato per anni.
deep_from: idea
image:
  key: 56749e435f7ed4a49e457e08.webp
  w: 800
  h: 566
  credit: I, Giaros
  license: CC BY-SA 3.0
  page: https://commons.wikimedia.org/wiki/File:PublicKeyCertificateDiagram_It.svg
  article: it:Certificato digitale
  subject: Schema di un certificato a chiave pubblica
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-06T09:31:46.699Z
---

# Inventario crittografico come punto di partenza

Il primo passo di qualsiasi piano è sapere dove e come si usa la crittografia: certificati, VPN, protocolli applicativi, firme del codice, dischi cifrati e librerie di terze parti. La mappa, detta CBOM, è analoga alla SBOM del software. Senza questo inventario non si possono stabilire priorità né valutare quali sistemi cambiare, perché molte organizzazioni non sanno con precisione quali componenti dipendano da algoritmi vulnerabili.
