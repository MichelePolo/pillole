---
id: df68cd-v3-06-le-dipendenze-vanno-seguite-fino-alla
lang: it
kind: metodo
topics:
  - tecnologia
subtopics:
  - architettura-software
  - infrastrutture
source:
  id: df68cd1c8476
  lang: it
  title: "Cyber Resilience Act: come documentare rischi, prove e conformità"
  author: Francesco Capparelli, Lara Maugeri
  site: Agenda Digitale
  url: https://www.agendadigitale.eu/sicurezza/cyber-resilience-act-come-documentare-rischi-prove-e-conformita/
anchor: occorre seguire l’integrazione fino alla funzione esposta sul controllore
anchor_check: exact
quiz:
  q: Perché non basta sapere da dove proviene un componente software?
  a: Perché ciò che conta è se la funzione vulnerabile sia presente e raggiungibile nel prodotto consegnato.
image_subjects:
  - en:Software bill of materials
  - en:Software supply chain
  - en:Dependency (software)
deep: Sapere che un componente è noto e di provenienza chiara non dice ancora nulla sulla sua sicurezza. Una funzione vulnerabile può non comparire nel programma compilato, mentre un'interfaccia poco considerata può renderla raggiungibile. La valutazione, quindi, deve seguire il componente fino al prodotto consegnato. Una distinta software leggibile automaticamente permette poi di ritrovare gli esemplari coinvolti quando arriva una segnalazione.
deep_from: idea
image:
  key: 8f8887a11730385a0a867a4b.webp
  w: 800
  h: 698
  credit: Евгений Мирошниченко
  license: CC0
  page: https://commons.wikimedia.org/wiki/File:CouplingVsCohesion.svg
  article: en:Coupling (computer programming)
  subject: Accoppiamento e coesione a confronto
  subject_by: model
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-20T10:08:32.172Z
---

# Le dipendenze vanno seguite fino alla funzione esposta

Il fatto che un componente software sia noto e di provenienza chiara non basta a valutarne la sicurezza. Una funzione vulnerabile può essere assente dal programma compilato, mentre un'interfaccia poco considerata può renderla raggiungibile. Per questo la valutazione deve seguire l'integrazione del componente fino al prodotto consegnato, e una distinta software leggibile automaticamente aiuta a ritrovare gli esemplari interessati quando arriva una segnalazione.
