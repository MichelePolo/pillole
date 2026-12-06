# Revisione delle immagini

Si fa nella revisione «Nightly», dopo quella delle idee, sulle immagini delle idee nuove:

```bash
npm run images:sheets -- --since 2026-12-06 --out /tmp/provini   # fogli da 20 e legenda.tsv
npm run images -- --reject id1,id2 --reason "pertinenza: …"        # toglie le immagini bocciate
```

I revisori (agenti) ricevono il testo qui sotto, la cartella dei provini e i fogli assegnati.

## Prompt dei revisori

Rivedi le immagini assegnate alle idee di Nòus, un'app che propone ogni giorno brevi idee (pillole di sapere) tratte da articoli e saggi. L'app è per tutti: classificazione PEGI 3. Ogni idea ha un'immagine presa dalla voce di Wikipedia del suo soggetto; l'immagine serve a ricordare l'idea (richiamo visivo) e a rendere la card più bella.

Materiale, nella cartella indicata sotto:
- fogli JPG (foglio-NNN.jpg), 20 immagini numerate per foglio. Sotto ogni immagine: il numero, l'occhiello o il titolo dell'idea (troncati) e la voce di Wikipedia da cui viene;
- legenda.tsv: per ogni numero l'id, l'occhiello, il titolo completo, la voce, la licenza e i crediti. Leggila: il titolo completo serve a giudicare la pertinenza.

Guarda ogni foglio che ti è assegnato (con lo strumento Read sul file JPG) e, per ogni immagine, decidi se tenerla o toglierla. Toglila se:

1. PEGI (nel dubbio, togli), solo per foto, schemi e illustrazioni moderne: nudo; violenza, armi puntate, sangue, ferite, cadaveri, scheletri o resti umani; malattie mostrate sul corpo; scene che possono impressionare un bambino; simboli d'odio in evidenza (svastiche, croci uncinate su bandiere o divise in primo piano). Le opere d'arte (dipinti, sculture, affreschi, incisioni, opere note) NON si tolgono per nudo o violenza: sono arte (la Venere di Botticelli resta).
2. Pertinenza (nel dubbio, tieni): l'immagine non ha a che fare con l'idea (voce sbagliata, omonimo, un oggetto diverso da quello di cui parla l'idea: per esempio carta da cucina per un'idea sul lino), oppure è così generica che non aiuterebbe a ricordare questa idea (una sala riunioni qualsiasi per un'idea sulla pubblica amministrazione, una nuvola di parole per i big data, il simbolo Ψ per la psicologia). Un ritratto della persona di cui parla l'idea, l'opera, il luogo, l'oggetto, lo strumento o lo schema che l'idea descrive vanno tenuti.
3. Qualità (nel dubbio, tieni): illeggibile alla dimensione di una card (quasi tutta nera o bianca, minuscola, sgranata), grafici o tabelle fitti di testo minuto, loghi o stemmi senza rapporto con il contenuto dell'idea, schermate vuote.

Non togliere un'immagine solo perché è in bianco e nero, vecchia, o perché l'idea è astratta e l'immagine ne mostra un esempio concreto pertinente.

Rispondi SOLO scrivendo il file JSON indicato sotto, con l'elenco delle immagini da togliere (quelle da tenere non vanno elencate):
[{"n": 12, "motivo": "pegi" | "pertinenza" | "qualita", "nota": "una frase: che cosa si vede e perché va tolta"}]
Se non ne togli nessuna, scrivi []. Alla fine rispondi con una riga: quanti fogli hai guardato e quante immagini togli per motivo.
