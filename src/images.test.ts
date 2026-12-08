import assert from 'node:assert/strict';
import { test } from 'node:test';
import sharp from 'sharp';
import { cleanCredit, ENCODE_STEPS, encodeWebp, licenseOk, parseSubject, subjectOf, TARGET_BYTES, unsafeCategory } from './images.js';
import { setFrontKeys } from './markdown.js';

test('licenze: CC BY, CC BY-SA, CC0 e dominio pubblico non solo statunitense', () => {
  assert.ok(licenseOk('cc-by-sa-4.0', []));
  assert.ok(licenseOk('cc-by-3.0-de', []));
  assert.ok(licenseOk('cc0', []));
  assert.ok(!licenseOk('cc-by-nc-2.0', []));
  assert.ok(!licenseOk('gfdl', []));
  assert.ok(!licenseOk('pd', ['Category:PD-US-expired'])); // il Metropolis di Dix: protetto in Italia
  assert.ok(licenseOk('pd', ['Category:PD-US-expired', 'Category:PD-old-70']));
  assert.ok(licenseOk('pd', ['Category:PD-user'])); // non è "PD-US"
  assert.ok(licenseOk('pd', ['Category:PD-USGov-NASA']));
});

test('licenze: il dominio pubblico solo statunitense non basta, anche dentro PD-Art', () => {
  // PD-Art e PD-scan valgono quanto il loro parametro.
  assert.ok(!licenseOk('pd', ['Category:PD-Art (PD-US-expired)', 'Category:PD US expired']));
  assert.ok(!licenseOk('pd', ['Category:PD-Art|PD-US-expired']));
  assert.ok(!licenseOk('pd', ['Category:PD-scan (PD-US-no notice)']));
  assert.ok(!licenseOk('pd', ['Category:PD-Art'])); // senza parametro non dice la licenza dell'opera
  assert.ok(!licenseOk('pd', ['Category:PD-Art (Yorck Project)']));
  assert.ok(licenseOk('pd', ['Category:PD-Art (PD-old-100)']));
  assert.ok(licenseOk('pd', ['Category:PD-Art|PD-old-100']));
  assert.ok(licenseOk('pd', ['Category:PD-Art (PD-old-auto-expired)', 'Category:PD-old-100-expired']));
  assert.ok(licenseOk('pd', ['Category:PD-scan (PD-old-70)']));
  // Le varianti con lo spazio, come le scrive Commons.
  assert.ok(!licenseOk('pd', ['Category:PD US no notice']));
  assert.ok(!licenseOk('pd', ['Category:PD US expired', 'Category:CC-PD-Mark'])); // il marchio non dice dove
  assert.ok(!licenseOk('pd', ['Category:PD US']));
  assert.ok(!licenseOk('pd', ['Category:PD-1996']));
  assert.ok(licenseOk('pd', ['Category:PD Old', 'Category:PD US expired']));
  // Ci vuole una categoria che valga anche in Italia: senza nessuna, no.
  assert.ok(!licenseOk('pd', []));
  assert.ok(!licenseOk('pd', ['Category:Hubble images of supernovas']));
  assert.ok(!licenseOk('pd', ['Category:PD-old missing SDC copyright status'])); // categoria di servizio
  assert.ok(!licenseOk('pd', ['Category:PD Canada', 'Category:PD US expired'])); // un altro paese
  // PD-old: almeno 70 anni dalla morte dell'autore.
  assert.ok(!licenseOk('pd', ['Category:PD-Art (PD-old-auto-1964)', 'Category:PD-old-50-1964']));
  assert.ok(!licenseOk('pd', ['Category:PD-old-60']));
  assert.ok(licenseOk('pd', ['Category:PD-old-80-expired']));
  assert.ok(licenseOk('pd', ['Category:Author died more than 100 years ago public domain images']));
  assert.ok(!licenseOk('pd', ['Category:Author died more than 50 years ago public domain images']));
  // Gli altri casi validi ovunque (o in Italia).
  for (const k of ['PD-self', 'PD-user', 'PD-author', 'PD textlogo', 'PD ineligible', 'PD-anon-70-EU', 'PD Italy (20 years after creation)', 'PD NASA', 'PD US Government', 'PD US Army'])
    assert.ok(licenseOk('pd', [`Category:${k}`]), k);
  assert.ok(licenseOk('pd', ['Categoria:PD Italia']));
});

test('PEGI: le categorie di Commons su nudi e violenza scartano l’immagine', () => {
  assert.ok(unsafeCategory(['Category:Beach nudity in Germany']));
  assert.ok(unsafeCategory(['Category:Nude standing men']));
  assert.ok(unsafeCategory(['Category:Dead bodies in Ukraine']));
  assert.ok(unsafeCategory(['Category:Sexual violence']));
  assert.equal(unsafeCategory(['Category:Bisexual community']), undefined); // non è contenuto sessuale
  assert.equal(unsafeCategory(['Category:Portrait paintings by Lavinia Fontana', 'Category:Renaissance']), undefined);
  // le opere d'arte non si censurano: la Venere di Botticelli resta
  assert.equal(unsafeCategory(['Category:The Birth of Venus (Botticelli)', 'Category:Nude women in paintings', 'Category:PD-Art (PD-old-100)']), undefined);
  assert.equal(unsafeCategory(['Category:Nude sculptures in Florence']), undefined);
  // ma l'esenzione non copre i contenuti sessuali né il body painting
  assert.ok(unsafeCategory(['Category:Erotic paintings', 'Category:PD-Art (PD-old-100)']));
  assert.ok(unsafeCategory(['Category:Body painting', 'Category:Nude women']));
});

test('crediti ripuliti', () => {
  assert.equal(cleanCredit('<a href="x">Canticle</a> ( <a>talk</a> ) ( <a>Uploads</a> )'), 'Canticle');
  assert.equal(cleanCredit('Sconosciuto Unknown author'), 'Autore sconosciuto');
  assert.equal(cleanCredit('it:Carlo Alberto di Savoia'), 'Carlo Alberto di Savoia');
  assert.equal(cleanCredit('de:Benutzer:Verwüstung'), 'Verwüstung');
  assert.equal(cleanCredit('en:NASA, en:STScI, en:WikiSky'), 'NASA, STScI, WikiSky');
  assert.equal(cleanCredit('it:indeciso42'), 'indeciso42');
  assert.equal(cleanCredit('Eric Gaba (Sting - fr:Sting)'), 'Eric Gaba (Sting)');
  assert.equal(cleanCredit('https://example.org'), 'example.org');
  assert.equal(cleanCredit('<a href="https://isas-gallery.jp/tag/mmx">https://isas-gallery.jp/tag/mmx</a>'), 'isas-gallery.jp');
  assert.equal(cleanCredit('This work is licensed under the Government of Japan Standard Terms'), '');
});

test('crediti: le formule fisse di Commons lasciano solo il nome', () => {
  const cases: [string, string][] = [
    ['This image was created by me, Booyabazooka', 'Booyabazooka'],
    ['Photo taken by User:ZeroOne', 'ZeroOne'],
    ['photography taken by Christophe.Finot', 'Christophe.Finot'],
    ['This Photo was taken by Timothy A. Gonsalves . Feel free to use my photos, but please mention me', 'Timothy A. Gonsalves.'],
    ['No machine-readable author provided. SiGarb assumed (based on copyright claims).', 'SiGarb'],
    ["Nessun autore leggibile automaticamente. Robin S presunto (secondo quanto affermano i diritti d'autore).", 'Robin S'],
    ['The original uploader was Andwhatsnext at English Wikipedia .', 'Andwhatsnext (English Wikipedia)'],
    ["L'utente che ha caricato in origine il file è stato Adriano di Wikipedia in italiano", 'Adriano di Wikipedia in italiano'],
    ['en:User:Pealco', 'Pealco'],
    ['File:BrainCaudatePutamen.svg : User:Leevanjackson Derivative work: User:SUM1', 'File:BrainCaudatePutamen.svg: Leevanjackson Derivative work: SUM1'],
    ['Wykis ( discussione · contributi )', 'Wykis'],
    ['NASA , ESA , J. Hester ( ASU )', 'NASA, ESA, J. Hester (ASU)'],
    ['Rademacher, Anne ( ); Huseynov, Alik ( )', 'Rademacher, Anne; Huseynov, Alik'],
    ['https://wellcomeimages.org/a/b.jpg Gallery: https://wellcomeimages.org/x', 'wellcomeimages.org'],
  ];
  for (const [raw, want] of cases) assert.equal(cleanCredit(raw), want, raw);
});

test('crediti: il modello «Unknown author» di Commons, anche incollato o ripetuto', () => {
  const cases: [string, string][] = [
    ['Unknown authorUnknown author', 'Autore sconosciuto'],
    ['<span>Unknown</span><span>author</span>', 'Autore sconosciuto'],
    ['Unknown photographer, 1906', 'Autore sconosciuto, 1906'],
    ['Bundesarchiv / Unknown authorUnknown author / CC-BY-SA 3.0', 'Bundesarchiv / Autore sconosciuto / CC-BY-SA 3.0'],
    // come erano salvati prima di questa regola
    ['Autore sconosciutoauthor Autore sconosciutoauthor', 'Autore sconosciuto'],
    ['Autore sconosciutoAutore sconosciutoartist', 'Autore sconosciuto'],
    ['Anonymous Autore sconosciutoauthor', 'Autore sconosciuto'],
    ['Autore sconosciutoauthor Autore sconosciutoauthor or not provided', 'Autore sconosciuto'],
    ['Autore sconosciutophotographer, Bell Telephone Laboratories', 'Autore sconosciuto, Bell Telephone Laboratories'],
  ];
  for (const [raw, want] of cases) assert.equal(cleanCredit(raw), want, raw);
});

test('crediti: niente indirizzi email, e riapplicare la pulizia non cambia nulla', () => {
  assert.equal(cleanCredit('© 2010 by Tomasz Sienicki [user: tsca , mail: nome at esempio.com]'), '© 2010 by Tomasz Sienicki');
  for (const t of ['Autore sconosciuto', 'Bundesarchiv, Bild 183 / Autore sconosciuto / CC-BY-SA 3.0', 'Fotografo Autore sconosciuto', 'Booyabazooka'])
    assert.equal(cleanCredit(t), t, t);
});

test('crediti: gli indirizzi email scritti per intero spariscono, con i separatori rimasti', () => {
  const cases: [string, string][] = [
    ["Steve_ballmer_2007_outdoors2.jpg: Martin Olsson (username 'mnemo' on en/sv wikipedia and commons, martin@minimum.se)…", "Steve_ballmer_2007_outdoors2.jpg: Martin Olsson (username 'mnemo' on en/sv wikipedia and commons)…"],
    ['Mario Rossi (<a href="mailto:mario.rossi@example.org">mario.rossi@example.org</a>)', 'Mario Rossi'],
    ['Mario Rossi, mario+foto@example.co.uk', 'Mario Rossi'],
    ['Mario Rossi &lt;mario@example.org&gt;', 'Mario Rossi'],
    ['Mario Rossi (mario@example.org; Wikipedia)', 'Mario Rossi (Wikipedia)'],
    ['Raysonho @ Open Grid Scheduler / Grid Engine', 'Raysonho @ Open Grid Scheduler / Grid Engine'], // non è un indirizzo
  ];
  for (const [raw, want] of cases) assert.equal(cleanCredit(raw), want, raw);
});

test('crediti: le entità HTML, numeriche e per nome', () => {
  const cases: [string, string][] = [
    ['Jean&#160;Dupont', 'Jean Dupont'],
    ['Jean&#xA0;Dupont&#x27;s', "Jean Dupont's"],
    ['Fran&#231;ois &amp; Co.', 'François & Co.'],
    ['&copy; 2010 Mario&nbsp;Rossi &ndash; Roma', '© 2010 Mario Rossi – Roma'],
    ['L&#039;autore', "L'autore"],
    ['a &amp;lt;b&amp;gt; c', 'a &lt;b&gt; c'], // una sola passata
    ['Foto &bogus; Rossi', 'Foto &bogus; Rossi'],
  ];
  for (const [raw, want] of cases) assert.equal(cleanCredit(raw), want, raw);
});

test('soggetti', () => {
  assert.deepEqual(parseSubject('it:Otto Dix'), { lang: 'it', title: 'Otto Dix' });
  assert.deepEqual(parseSubject(' en:Metropolis (Dix) '), { lang: 'en', title: 'Metropolis (Dix)' });
  assert.equal(parseSubject('fr:Paris'), null);
  assert.equal(parseSubject(''), null);
});

const IDEA = `---
id: abc
quiz:
  q: Domanda?
  a: Risposta.
prompt_version: v4
model: claude-haiku-5-5
---

# Titolo

Corpo.
`;

test('setFrontKeys aggiunge le chiavi prima di prompt_version senza toccare il resto', () => {
  const out = setFrontKeys(IDEA, { image_subjects: ['it:Otto Dix'], image: undefined, image_miss: undefined });
  assert.equal(out, IDEA.replace('prompt_version: v4', 'image_subjects:\n  - it:Otto Dix\nprompt_version: v4'));
});

test('setFrontKeys sostituisce e toglie chiavi esistenti', () => {
  const once = setFrontKeys(IDEA, { image_subjects: ['it:A'], image_miss: 'niente' });
  const twice = setFrontKeys(once, { image_subjects: ['it:B', 'en:C'], image_miss: undefined });
  assert.equal(twice, IDEA.replace('prompt_version: v4', 'image_subjects:\n  - it:B\n  - en:C\nprompt_version: v4'));
  assert.match(twice, /# Titolo\n\nCorpo\.\n$/);
});

test('soggetto: il titolo della voce, in italiano quando c’è', () => {
  assert.equal(subjectOf('en:Terry Riley'), 'Terry Riley');
  assert.equal(subjectOf('en:Wood-decay fungus', 'Carie del legno'), 'Carie del legno');
  assert.equal(subjectOf('it:Rivoluzione americana', 'American Revolution'), 'Rivoluzione americana');
  assert.equal(subjectOf('en:Metropolis_(Dix)'), 'Metropolis (Dix)');
  assert.equal(subjectOf('niente'), '');
});

test('tetto di peso: un\'immagine leggera resta alla prima codifica', async () => {
  const flat = await sharp({ create: { width: 1200, height: 800, channels: 3, background: '#2f6676' } }).png().toBuffer();
  const out = await encodeWebp(new Uint8Array(flat));
  assert.equal(out.step, 0);
  assert.equal(out.width, 800);
  assert.ok(out.bytes.length <= TARGET_BYTES);
});

test('tetto di peso: un\'immagine pesante si ricodifica fino a starci, o al tentativo più leggero', async () => {
  // Rumore casuale: il caso peggiore per la compressione.
  const w = 1200, h = 900;
  const raw = Buffer.alloc(w * h * 3);
  for (let i = 0; i < raw.length; i++) raw[i] = (i * 2654435761) >>> 24;
  const noisy = await sharp(raw, { raw: { width: w, height: h, channels: 3 } }).png().toBuffer();
  const out = await encodeWebp(new Uint8Array(noisy));
  assert.ok(out.step > 0);
  if (out.bytes.length > TARGET_BYTES) assert.equal(out.step, ENCODE_STEPS.length - 1);
  assert.ok(out.width <= 800);
});

test('crediti: le entità decodificate non diventano markup', () => {
  assert.equal(cleanCredit('Foto di &lt;script&gt;alert(1)&lt;/script&gt; Mario Rossi'), 'Foto di scriptalert(1)/script Mario Rossi');
});
