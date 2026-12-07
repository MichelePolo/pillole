---
id: ce6829-v3-02-il-white-box-richiede-pesi-aperti
lang: it
kind: concetto
topics:
  - ai
subtopics:
  - sicurezza-allineamento
source:
  id: ce68292451aa
  lang: en
  title: Adversarial Attacks on LLMs
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2023-10-25-adv-attack-llm/
anchor: White-box attacks assume that attackers have full access to the model weights, architecture and training pipeline
anchor_check: exact
quiz:
  q: Perché gli attacchi white-box sono praticabili soprattutto su modelli open source?
  a: Perché richiedono pieno accesso ai pesi e all'architettura, necessario per calcolare i gradienti.
image_subjects:
  - en:Adversarial machine learning
  - en:Large language model
image_miss: "voce senza immagine libera: en:Adversarial machine learning, e voce senza immagine libera: it:Adversarial machine learning · en:Large language model: immagine già usata da un'idea della stessa fonte"
deep: La differenza tra attacchi white-box e black-box è una questione di accesso. Con i pesi e l'architettura a disposizione si possono calcolare i gradienti e costruire l'attacco in modo mirato. Con il solo servizio che riceve input e restituisce output bastano le risposte, e questo allarga la platea di chi può provarci.
deep_from: idea
prompt_version: v3
model: claude-haiku-5-5
created: 2026-11-06T09:31:46.877Z
---

# Il white-box richiede pesi aperti, il black-box no

Gli attacchi white-box presuppongono che l'attaccante abbia accesso completo a pesi, architettura e pipeline di addestramento, così da poter calcolare i gradienti. Gli attacchi black-box, invece, richiedono soltanto un servizio simile a un'API, in cui si inserisce un input e si riceve un output. La distinzione conta perché determina quali tecniche sono disponibili e quali modelli sono esposti a quali rischi.
