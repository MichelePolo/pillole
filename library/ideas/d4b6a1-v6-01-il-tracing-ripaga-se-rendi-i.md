---
id: d4b6a1-v6-01-il-tracing-ripaga-se-rendi-i
lang: it
kind: metodo
context: Dan Luu, sul tracing distribuito a Twitter
topics:
  - tecnologia
subtopics:
  - infrastrutture
  - architettura-software
source:
  id: d4b6a16a2315
  lang: en
  title: A simple way to get more value from tracing
  site: danluu.com
  url: https://danluu.com/tracing-analytics/
anchor: Just having this set of tables, queryable with SQL queries
anchor_check: exact
quiz:
  q: Secondo Dan Luu, che cosa ha reso il tracing distribuito abbastanza utile da ripagare il suo costo a Twitter?
  a: Organizzare i dati in tabelle interrogabili con SQL, partizionate per giorno, invece di lasciarli come semplici blob da consultare traccia per traccia.
deep: Nel caso descritto, la tabella trace_index conteneva informazioni di alto livello per traccia, span_index dati su client e server, span_metrics le durate calcolate. Il problema iniziale era che, con uno schema a insiemi di span, qualsiasi domanda sulla struttura del grafo richiedeva di leggere ogni span della traccia. Secondo l'autore, circa due anni-persona di lavoro hanno reso il sistema utile.
image_subjects:
  - en:Distributed tracing
  - en:Twitter
image:
  key: 5287bacad7a03c70fa83cffc.webp
  w: 800
  h: 800
  credit: X Corp.
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:X_(formerly_Twitter)_logo_late_2025.svg
  article: en:X (social network)
  subject: Logo di X
  bg: "#ffffff"
  subject_by: model
prompt_version: v6
model: claude-haiku-5-5
created: 2026-12-11T08:22:36.468Z
---

# Il tracing ripaga se rendi i dati interrogabili

Il tracing distribuito sembra inutile solo quando si ferma alla vista grezza delle singole tracce. Al Twitter, secondo Dan Luu, il valore è arrivato quando i dati sono stati organizzati in tabelle partizionate per giorno, interrogabili con SQL, con indici su tracce e span. Così diventa possibile chiedere una traccia rappresentativa di un servizio, o quali servizi amplificano il carico verso un altro. Il lavoro non è stato enorme, ma ha reso evidente il valore a chi decideva i finanziamenti. Il costo alto del tracing sta spesso nel rendere i dati utilizzabili, non nel raccoglierli.
