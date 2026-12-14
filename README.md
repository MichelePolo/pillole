# Pillole · passo 1: il distillatore

Trasforma articoli e testi in **idee atomiche** salvate come file Markdown, e ti aiuta a tarare il prompt finché scarti meno di un'idea su cinque. È il primo passo del progetto descritto nel documento *Deepstash — analisi funzionale e progetto*, sezione 13.

## Requisiti

- Node.js 20.12 o successivo
- Una chiave API di Claude ([Console](https://platform.claude.com/)); conviene impostare un limite di spesa mensile

## Installazione

```bash
npm install
cp .env.example .env    # poi inserisci ANTHROPIC_API_KEY
```

## Il ciclo del passo 1

1. Metti in `sources.txt` 10 articoli che hai letto davvero, mescolando AI, filosofia e tecnologia, italiano e inglese.
2. Controlla estrazione e costi senza spendere nulla:
   ```bash
   npm run distill -- --dry-run
   ```
3. Distilla:
   ```bash
   npm run distill
   ```
   Alla fine del giro `distill` controlla i duplicati delle idee nuove: per ognuna gli embedding scelgono le 5 idee più vicine in biblioteca (più le sorelle della stessa fonte) e Haiku (non Sonnet, che distilla: basta e costa un ventesimo) giudica se ripete la stessa affermazione. I duplicati finiscono in `library/reviews.jsonl` come scartati in automatico (`"by": "auto"`) e non arrivano alla revisione. Costa circa un decimo di centesimo per fonte. Il controllo è prudente: rifatto sulle 95 idee v3 trova 2 dei 4 duplicati scartati a mano e non scarta nessuna idea tenuta. `--no-dedup` lo salta; `npm run dedup` lo rilancia sulle idee non ancora riviste.

   Poi le idee rimaste passano dalla rifinitura (`src/polish.ts`). Haiku rilegge ogni scheda con il testo della fonte e propone due tipi di modifica:
   - un breve inciso, tra parentesi, dopo i termini che un profano non capirebbe;
   - la cancellazione di un'ultima frase a effetto.

   Le modifiche le applica il codice, solo se il pezzo da cambiare compare una volta sola, l'evidenziato resta intatto e l'inciso resta breve. Una chiusa si può solo togliere, mai riscrivere: nelle prove, quando Haiku la riscriveva, inventava. Allo stesso modo un termine si può solo spiegare, non sostituire: nella notte del 14 dicembre una sostituzione aveva tolto un fatto della fonte. Ogni modifica compare nel registro della notte con `~`.

   Sulle 48 idee della prima notte v8 ha aggiunto 41 incisi, quasi tutti esatti, e tolto 5 chiuse. È circa un terzo dei termini segnalati dalla revisione: il resto lo corregge ancora la revisione. Costa circa 5 centesimi a notte. `--no-polish` la salta; `npm run polish -- --ids …` la rilancia.
4. Rivedi ogni idea dal terminale: `k` la tieni, `d` la scarti indicando il motivo, `s` la salti, `q` esci.
   ```bash
   npm run review
   npm run review -- --auto   # ricontrolla gli scarti automatici: con k l'idea torna nella biblioteca
   ```
5. Guarda il tasso di scarto per versione del prompt:
   ```bash
   npm run stats
   ```
6. Se scarti il 20% o più, correggi `src/prompt.ts` partendo dal motivo più frequente, incrementa `PROMPT_VERSION` in `src/config.ts` (per esempio `v2`) e ridistilla le stesse fonti dalla cache:
   ```bash
   npm run distill -- --force
   npm run review
   ```
   Le idee di ogni versione restano separate, così puoi confrontare v1 e v2 sulle stesse fonti.

   Se la nuova versione non rende vecchie le idee già fatte (per esempio aggiunge solo argomenti al vocabolario, come `v3`), mettila in `COMPATIBLE_PROMPT_VERSIONS`: l'app continua a pubblicare le idee delle versioni compatibili e `distill` non ridistilla le fonti già fatte con una di queste, se non con `--force`.

### Dove intervenire per ogni motivo di scarto

| Motivo | Cosa significa | Regola del prompt da rafforzare |
| --- | --- | --- |
| vago | Non si capisce cosa sostiene | 1 e 3: un solo concetto, titolo come affermazione |
| banale | Lo sapevi già | 8: meno idee, niente ovvio |
| effimero | È una notizia, non un'idea | 7: filtro di durata |
| infedele | Non dice ciò che dice la fonte | 5, 6 e 13; prova anche `--think` |
| duplicato | Ripete un'altra idea | 8; quelli evidenti li scarta già il controllo automatico dopo `distill` |
| forma | Lunghezza, lingua o stile sbagliati | 2, 3, 4 e 4c (registro per tema) |

## Cosa produce

```
library/
  ideas/        un file .md per idea: la libreria da cui nasce ideas.json
  sources/      cache dei testi estratti (esclusa da git)
  reviews.jsonl le tue revisioni
  runs.jsonl    token e costo di ogni chiamata
```

Le idee sono sempre in italiano, anche quando la fonte è in inglese; solo `anchor` resta nella lingua originale, perché deve combaciare con il testo della fonte. Ogni idea ha un frontmatter YAML con lingua dell'idea (`lang`) e della fonte (`source.lang`), tipo, argomenti, fonte, quiz e due controlli automatici:

- **anchor_check**: verifica che la frase citata come appoggio esista davvero nella fonte (`exact`, `near` o `missing`). Un `missing` è il segnale più rapido di un'idea inventata.
- **warnings**: titolo oltre le 10 parole (il prompt ne chiede al massimo 8), corpo fuori dall'intervallo 60–120 parole, elenchi o HTML nel corpo.

Il corpo può contenere `==evidenziazioni==`, che mdlib-pure renderizza con il plugin `mark`.

## Costi

Le idee le distilla Claude Sonnet 5.5 (`DISTILL_MODEL` in `src/config.ts`, o la variabile `PILLOLE_DISTILL_MODEL`): la chiamata sincrona costa 2 $ per milione di token in ingresso e 10 $ in uscita. Una voce lunga della Stanford Encyclopedia of Philosophy sono circa 34.000 token, cioè circa 10 centesimi con le idee in uscita; un articolo di rivista ne costa circa 6. Il prompt di sistema (regole ed esempi di stile) è uguale per ogni fonte e va in cache. Il controllo dei duplicati, la rifinitura, le immagini e i box di approfondimento usano Claude Haiku 5.5 (`MODEL`, o `PILLOLE_MODEL`), a 0,10 $ e 0,50 $ per milione. Il costo reale di ogni chiamata finisce in `runs.jsonl`. Il job notturno usa l'API batch, che costa la metà.

Perché Sonnet: a dicembre 2026, con il prompt `v7` (un registro per tema), un confronto alla cieca sulle stesse 14 fonti ha dato a Sonnet il registro migliore in 12 casi su 13 contro Haiku `v6`, con 1 errore grave contro 10. Con Haiku, invece, il prompt `v7` cambiava poco il registro.

## Note di sicurezza

Il testo delle fonti arriva dal web ed è trattato come dati: il prompt chiede al modello di ignorare eventuali istruzioni contenute nella pagina, e un corpo con HTML viene segnalato in revisione. In più mdlib-pure non interpreta HTML grezzo.

## Dalla PWA all'app Nòus

I passi 2–4 (lettore a card, pillola quotidiana con selezione personalizzata, ripasso con quiz) sono nati come PWA in `app/`. A novembre 2026 sono diventati **Nòus, un'app per Android**, sviluppata in un repository a parte; la PWA è stata dismessa e il suo codice è nella storia di questo repository (fino alla release 0.1.26). Le regole della pillola sono descritte in [Come si sceglie la pillola](docs/selezione-pillola.md).

Questo repository resta la **fonte delle idee**: la pipeline (feed, distillazione, revisione) produce la libreria in `library/ideas/`, e `app/` la pubblica.

```bash
cd app
npm install
npm run index     # rigenera public/ideas.json dalla libreria
npm run build     # index + dist/ (pagina di rimando all'app, icone, ideas.json)
```

- **`ideas.json`**: le idee delle versioni compatibili del prompt (per ogni fonte, la più recente), escluse quelle scartate in revisione, con la data di creazione e l'embedding `multilingual-e5-small` centrato sulla media della libreria (384 interi a 8 bit in base64). `npm run embed` calcola gli embedding delle idee nuove, di solito già fatti da `distill`. `npm run index` si ferma se un argomento del vocabolario non ha il suo tema in `app/scripts/themes.ts`.
- **Chi lo legge**: l'app Nòus fino alla 0.1.x lo scarica intero; dalla 0.2.0 le idee arrivano dall'API di Nòus, che copia `ideas.json` nel suo database ogni ora.
- **Il sito** `https://pillole.michele-polo.workers.dev` (Cloudflare Workers, static assets): la pagina che rimanda a Nòus su Google Play e `/ideas.json`. Chi aveva installato la PWA riceve un service worker (`app/site/sw.js`) che svuota le cache e si disinstalla.

### Pubblicare

- **Al rilascio**: unire la PR `chore(main): release x.y.z` pubblica da sola il sito costruito da `main` (workflow `deploy`).
- **A mano**: le idee nuove entrano con un `chore:`, che non produce release. Per pubblicarle subito: *Actions → deploy → Run workflow* su `main`, oppure `gh workflow run deploy.yml`.
- **Dal PC**, se serve: `cd app && npx wrangler login` (una volta sola), poi `npm run deploy`.

Il workflow usa il secret `CLOUDFLARE_API_TOKEN` (token con il modello *Edit Cloudflare Workers*) e la variabile `CLOUDFLARE_ACCOUNT_ID`.

## Il job notturno

Ogni notte GitHub Actions (workflow `nightly`) porta idee nuove dai feed di `feeds.txt`. Lo fa partire alle 3:17 italiane il cron del Worker `nous-api` (repository nous-mobile), perché i cron di GitHub slittano di ore; quello del workflow resta come riserva alle 5:17 e si ferma se il giro del giorno è già partito. Il giro:

1. `npm run feeds` sceglie per ogni feed fino a 2 articoli nuovi, i più recenti (meno se la riga del feed ha `max=N`: i feed di AI e tecnologia ne portano uno, per bilanciare i temi). Esclude video, podcast e articoli già in biblioteca. Li segna come visti in `library/feeds.json`.
2. `npm run distill -- --batch` li distilla con l'[API batch](https://platform.claude.com/docs/en/build-with-claude/batch-processing), a metà prezzo: la risposta arriva in qualche minuto, al massimo in 5 ore. Alla fine calcola gli embedding, scarta i duplicati e rifinisce le idee rimaste.
3. Il job apre una PR `chore: idee della notte del …` con le idee nuove e il registro del giro.

Per rivedere le idee: `git switch chore/notte-…`, poi `npm run review`, poi commit e push. Il push fa partire la CI, che nelle PR aperte dal bot non parte da sola. Poi unisci la PR e pubblica (*Actions → deploy → Run workflow*). Se la PR della notte è ancora aperta, il giro successivo non si salta: lavora sul suo ramo (con dentro `main`) e aggiunge lì le idee nuove, con il registro in un commento. Così nessun articolo si perde e gli stessi articoli non vengono scelti due volte; prima di rivedere basta un `git pull` sul ramo. Se nel frattempo arriva una revisione, il job la unisce prima di spingere (`reviews.jsonl` si unisce per righe, vedi `.gitattributes`).

- **A mano**: *Actions → nightly → Run workflow*, anche con meno articoli per feed. In locale si fa lo stesso con `npm run feeds -- --out coda.txt` e poi `npm run distill -- --batch coda.txt`.
- **Costi**: ogni articolo costa circa 0,03 $ con il batch, più circa 0,001 $ di controllo dei duplicati e 0,003 $ di rifinitura. Un giro pieno (34 feed, al massimo 2 articoli ciascuno, 1 per i feed con `max=1`) sono circa 59 articoli, cioè meno di 2 $; di solito i feed portano meno articoli nuovi e una notte costa fra 0,50 $ e 1,50 $.
- **Secret**: `ANTHROPIC_API_KEY` nelle impostazioni del repository.
- **Fonti che rifiutano i lettori automatici**: con un 403 o una pagina anti-bot (testo sotto i 1.500 caratteri) l'articolo si salta e resta visto. Prima di aggiungere un feed, prova un suo articolo con `npm run distill -- --dry-run URL`.
- **PDF**: `distill` legge anche i PDF, da URL o da file. Il titolo viene dai metadati oppure dal primo blocco di testo della prima pagina.

## Prossimi passi

- Fonti nuove per i temi ancora scarsi (cinema, arte) e un prompt che sbagli meno spesso chi parla dietro «l'autore».

## Come contribuire

Vedi [CONTRIBUTING.md](CONTRIBUTING.md): ramo, PR verso `main`, CI verde, squash.

## Licenza

Il codice è distribuito con licenza [MIT](LICENSE). Le idee in `library/ideas/` sono parafrasi delle fonti citate in ogni file; i diritti sui testi originali restano ai rispettivi autori.
