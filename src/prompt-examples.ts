// Esempi di stile per i tre registri del prompt v7 (regola 4c): idee della biblioteca scelte da
// Michele e ritoccate per mostrare il registro. Servono a imitare lo stile, non gli argomenti:
// fonti e temi diversi tra loro, così il modello non copia struttura e contenuti.
// Ogni modifica a questi testi richiede di aggiornare PROMPT_VERSION in config.ts.

export type Register = 'scientifico' | 'saggistico' | 'accessibile';

export interface StyleExample {
  register: Register;
  topic: string; // il primo tema dell'idea
  context: string;
  title: string;
  body: string;
  deep: string;
}

export const STYLE_EXAMPLES: readonly StyleExample[] = [
  {
    register: "scientifico",
    topic: "biologia",
    context: "Lo studio sul pangenoma di 211 persone",
    title: "Un riferimento genetico più vario trova più varianti",
    body: "Gran parte degli studi genetici confronta il DNA dei pazienti con un genoma di riferimento, una sequenza modello costruita su pochi donatori di ascendenza europea: così rischia di non vedere le varianti tipiche di altre popolazioni. Un pangenoma unisce invece le sequenze di molte persone in un unico riferimento e rappresenta meglio la diversità genetica umana. Nello studio ha fatto emergere circa 3,9 milioni di piccole varianti non documentate, contro 1,6 milioni del metodo tradizionale. ==Un riferimento più vario rende visibili varianti che il confronto con un solo genoma nasconde.==",
    deep: "Lo studio ha analizzato 211 persone con condizioni del neurosviluppo, 125 delle quali autistiche, e ne ha unito i genomi a quelli di 284 persone neurotipiche per costruire il pangenoma. Il campione però è sbilanciato: l'81 per cento dei partecipanti aveva ascendenza mediorientale, e 15 delle 24 nazionalità erano rappresentate da tre persone o meno.",
  },
  {
    register: "scientifico",
    topic: "fisica",
    context: "Lo studio sui confini gemellari del rame",
    title: "I confini gemellari lasciano passare gli elettroni",
    body: "Nel rame monocristallino gli elettroni attraversano i confini gemellari, cioè i piani in cui la sequenza degli strati di atomi si ribalta come in uno specchio, molto più facilmente del previsto. Gli sperimentatori hanno misurato una probabilità di trasmissione di circa il 50 per cento, contro il 26 per cento dei gradini atomici sulla superficie. Il motivo, secondo gli autori, è la somiglianza strutturale dei due lati: da una parte e dall'altra del confine gli elettroni trovano lo stesso ambiente, e il loro moto è disturbato molto meno che ai normali bordi di grano, dove si incontrano cristalli orientati in modo diverso.",
    deep: "La coerenza quantistica è stata osservata direttamente con la microscopia a effetto tunnel, che mostra figure di interferenza anche dopo il passaggio del confine: l'elettrone lo attraversa senza perdere il suo comportamento ondulatorio. Il risultato vale però per cristalli di qualità eccezionale, e la stessa trasparenza non va data per scontata nei materiali reali.",
  },
  {
    register: "saggistico",
    topic: "filosofia",
    context: "Felice Cimatti, l'umano come ponte",
    title: "L'umano come ponte, né bestia né dio",
    body: "Nello Zarathustra Nietzsche descrive l'uomo come un cavo teso tra la bestia e l'oltreuomo (Übermensch). Felice Cimatti legge quell'immagine come una tensione tra due condizioni: da una parte la vita puramente corporea, dall'altra un essere disincarnato, che un tempo era l'angelo e oggi può essere un'intelligenza artificiale. L'umano non abita stabilmente nessuna delle due sponde. Non attraversa il ponte per arrivare da qualche parte: vive sospeso nel mezzo, sempre esposto al rischio di cadere. ==Per questo l'umanità non è mai compiuta==: resta un tentativo.",
    deep: "Cimatti nota che Nietzsche è più pessimista dell'immagine del ponte: l'uomo, per lui, è soltanto un cavo, qualcosa di ancora più fragile. Le due sponde, poi, non sono mete. Quella animale è un passato da cui ci si vuole allontanare, quella divina sta oltre le possibilità umane: la condizione umana non offre approdi, solo una tensione che non si scioglie.",
  },
  {
    register: "saggistico",
    topic: "letteratura",
    context: "Tommaso Lisa, le farfalle di Lea Korsgaard",
    title: "Ridurre la natura a simbolo la impoverisce",
    body: "Vladimir Nabokov era entomologo oltre che scrittore, e non sopportava le letture allegoriche dei suoi libri. Tommaso Lisa rivolge la stessa insofferenza alle pagine di Lea Korsgaard sulle farfalle, che ne fanno simboli dell'anima, della condizione umana o del cambiamento climatico. Quando un animale diventa un pretesto per parlare di noi, smettiamo di guardarlo: la farfalla diventa un sentimento umano invece di una specie con una sua anatomia, un suo ciclo, un suo ambiente. ==Il significato imposto dall'esterno copre il dettaglio concreto.==",
    deep: "Il paradosso è che a ricordare l'avversione di Nabokov per le allegorie è proprio Korsgaard, nelle stesse pagine in cui legge le farfalle bianche come l'anima che lascia il corpo. Per Lisa un lettore di Nabokov, abituato allo studio minuzioso della struttura e della vita dei lepidotteri, non può accettare che diventino pretesti spirituali, segni di qualcos'altro invece che animali da guardare.",
  },
  {
    register: "accessibile",
    topic: "arte",
    context: "Nicéphore Niépce, la vista dalla finestra",
    title: "La più antica fotografia nasce da una finestra",
    body: "Intorno al 1826 Nicéphore Niépce mise una lastra di peltro ricoperta di bitume, una sostanza simile al catrame che indurisce dove la colpisce la luce, dentro una camera oscura: una scatola chiusa con un piccolo foro, da cui la luce entra e proietta all'interno l'immagine di ciò che sta fuori. Puntò la scatola dalla finestra della sua casa in Borgogna e la lasciò lì per ore. Sulla lastra comparve una vista sfocata di tetti e di un cortile. È la fotografia più antica che possediamo: ==tutto comincia da un gesto quotidiano, guardare fuori dalla finestra.==",
    deep: "Il soggetto non fu scelto per la sua bellezza: era semplicemente ciò che stava davanti alla finestra, abbastanza fermo da reggere ore di posa. Per questo la prima fotografia non ritrae persone, ma tetti e un cortile. L'immagine si intitola Veduta dalla finestra a Le Gras, e la lastra originale è conservata all'Università del Texas ad Austin.",
  },
  {
    register: "accessibile",
    topic: "cinema",
    context: "Rocky (1976), il film di Avildsen",
    title: "Rocky racconta la sconfitta, non il trionfo",
    body: "Rocky Balboa vive in una Philadelphia degradata: riscuote crediti per il boss del quartiere, passa le serate al bar, si arrangia con lavori umili. Secondo il critico Roberto Baldassarre è questo il vero centro del film di John G. Avildsen: un ritratto di perdenti, in cui la storia del pugile che arriva alla fama fa solo da sfondo alla desolazione della città e delle persone. Il trionfo arriva dopo, con i seguiti, che addolciscono e glorificano quella visione. ==Il soggetto del primo Rocky è l'America che perde, non la vittoria sportiva.==",
    deep: "Il film fu scritto di getto da Sylvester Stallone, allora in cerca di riscatto personale, e Avildsen ne sottolinea il tono dimesso. Lo stesso sguardo sulla società ai margini attraversa il cinema americano di quegli anni, da Un uomo da marciapiede (1969) a Taxi Driver (1976). Nella saga, Rocky IV, figlio dell'America di Reagan, segna il culmine della glorificazione; Rocky V torna al realismo.",
  },
];

export function renderExamples(examples: readonly StyleExample[] = STYLE_EXAMPLES): string {
  if (examples.length === 0) return '';
  const cards = examples.map((e) =>
    [`<esempio registro="${e.register}" tema="${e.topic}">`, `context: ${e.context}`, `title: ${e.title}`, `body: ${e.body}`, `deep: ${e.deep}`, '</esempio>'].join('\n'),
  );
  return `\n\nEsempi di idee ben scritte nei tre registri (imitane lo stile, non gli argomenti né la struttura):\n<esempi>\n${cards.join('\n')}\n</esempi>`;
}
