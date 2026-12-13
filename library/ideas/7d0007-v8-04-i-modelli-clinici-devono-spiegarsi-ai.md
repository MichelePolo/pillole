---
id: 7d0007-v8-04-i-modelli-clinici-devono-spiegarsi-ai
lang: it
kind: concetto
context: Harihar Rengan, l'interpretabilità nei modelli clinici
topics:
  - ai
subtopics:
  - altro
source:
  id: 7d0007210ba9
  lang: en
  title: "From high-school project to clinical design: screening for Alzheimer's disease"
  author: Tami Freeman
  site: Physics World
  url: https://physicsworld.com/a/from-high-school-project-to-clinical-design-screening-for-alzheimers-disease/
anchor: our models aren’t there to replace clinicians, but for clinicians to look at alongside
anchor_check: exact
quiz:
  q: Perché i modelli di AlziDetect mostrano ai medici in che cosa l'EEG di un paziente diverge da quello di controllo?
  a: "Perché i modelli affiancano i clinici senza sostituirli: vedendo la differenza, il medico può capire il suggerimento e verificare che il modello non sbagli."
deep: Il gruppo sta portando avanti studi che combinano EEG e test dello sguardo in modo multimodale, cioè usando più tipi di dati insieme, per migliorare la qualità del rilevamento. L'uso dei modelli di diffusione per mostrare le differenze ai clinici è un lavoro in corso, non un risultato già validato.
image_subjects:
  - en:Diffusion model
  - en:Explainable artificial intelligence
image_miss: "voce senza immagine libera: en:Diffusion model, e voce senza immagine libera: it:Modello di diffusione · voce senza immagine libera: en:Explainable artificial intelligence, e voce senza immagine libera: it:Intelligenza artificiale spiegabile"
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-13T02:20:19.396Z
---

# I modelli clinici devono spiegarsi ai medici

Secondo Harihar Rengan, i modelli di AlziDetect non sono pensati per sostituire i clinici ma per essere consultati insieme a loro, e per questo serve interpretabilità: il medico deve poter vedere che cosa dice il modello e capire perché lo suggerisce. Il gruppo usa modelli di diffusione, una famiglia di modelli generativi, per confrontare l'EEG di un paziente con quello di una persona di controllo e mostrare ai medici quali parti divergono. In questo modo il clinico può controllare il lavoro del modello e accertarsi che non commetta errori.
