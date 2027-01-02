---
id: 9644f3-v8-02-lo-scripting-compone-funzioni-non-estende
lang: it
kind: concetto
context: Redis, scripting Lua contro moduli
topics:
  - tecnologia
subtopics:
  - architettura-software
source:
  id: 9644f378c5df
  lang: en
  title: Redis Loadable Modules System
  site: antirez.com
  url: http://antirez.com/news/106
anchor: scripting is a way to “compose” existing features, but not a way to extend the capabilities of a system towards use cases it was not designed to cover.
anchor_check: exact
quiz:
  q: Perché secondo Sanfilippo lo scripting Lua non basta a estendere Redis come fanno i moduli?
  a: Perché lo scripting compone funzioni già esistenti, ma non permette di coprire casi d'uso nuovi né di creare comandi veloci e capaci come quelli nativi.
deep: "Sanfilippo descrive il tipo di operazioni necessarie: chiedere il valore associato a una chiave, conoscerne il tipo, eseguire un'operazione di basso livello su quel valore, ottenere un cursore in una posizione di un sorted set (insieme ordinato) e avanzare all'elemento successivo. Costruire uno strato intermedio che dia questo accesso è delicato, ma possibile."
image_subjects:
  - en:Lua (programming language)
  - en:Redis
image:
  key: a01f51afda3f01186e976753.webp
  w: 800
  h: 800
  credit: Alexandre Nakonechnyj (Graphic design) and Lua team (PostScript code)
  license: Pubblico dominio
  page: https://commons.wikimedia.org/wiki/File:Lua-Logo.svg
  article: en:Lua
  subject: Logo del linguaggio Lua
  subject_by: model
prompt_version: v8
model: claude-sonnet-5-5
created: 2026-12-27T02:20:21.239Z
---

# Lo scripting compone funzioni, non estende il sistema

Per anni Redis ha rimandato i moduli caricabili grazie allo scripting in Lua (un linguaggio di programmazione). Secondo Salvatore Sanfilippo, l'esperienza ha mostrato il limite di questo approccio: uno script permette di comporre funzioni già presenti nel sistema, ma non di portarlo oltre i casi d'uso per cui era stato progettato. Un'API di alto livello che richiama semplici comandi è anche troppo lenta e limitata per creare comandi capaci e veloci come quelli nativi. ==Un sistema di moduli ha senso solo se fa ciò che Lua non può già fare==, cioè manipolare direttamente le strutture dati.
