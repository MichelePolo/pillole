---
id: 607baf-v4-03-le-rappresentazioni-profonde-catturano-informazioni-diverse
lang: it
kind: dato
topics:
  - ai
subtopics:
  - modelli-linguistici
source:
  id: 607baf97b999
  lang: en
  title: Generalized Language Models
  author: Lilian Weng
  site: Lil'Log
  url: https://lilianweng.github.io/posts/2019-01-31-lm/
anchor: syntactic information is better represented at lower layers while semantic information is captured by higher layers
anchor_check: exact
quiz:
  q: Quale tipo di informazione tende a trovarsi negli strati alti di un modello linguistico bidirezionale?
  a: Quella semantica, cioè legata al significato, mentre quella sintattica sta negli strati bassi.
image_subjects:
  - en:ELMo
  - en:Word embedding
image_miss: "tolta in revisione: illeggibile in una card"
deep: Se strati diversi rispondono a domande diverse, scegliere un solo strato significa scartare parte dell'informazione disponibile. La sintassi tende a stare più in basso e il significato più in alto, secondo lo studio di Peters su ELMo. Lasciare che ogni compito decida quanto peso dare a ciascuno strato trasforma la struttura interna della rete in una risorsa che si adatta al problema.
deep_from: idea
prompt_version: v4
model: claude-haiku-5-5
created: 2026-11-29T10:33:24.148Z
---

# Le rappresentazioni profonde catturano informazioni diverse per strato

Secondo lo studio di Peters e colleghi su ELMo, gli strati bassi di un modello linguistico bidirezionale codificano meglio le informazioni sintattiche, come il ruolo grammaticale di una parola, mentre gli strati alti catturano meglio il significato. Combinare tutti gli strati con pesi appresi per ogni compito permette di sfruttare entrambi i tipi di informazione. ==Strati diversi di una rete trasportano tipi diversi di informazione==, e una combinazione pesata è più efficace di un singolo strato.
