import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cleanCredit, licenseOk, parseSubject, unsafeCategory } from './images.js';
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
  assert.equal(cleanCredit('<a href="https://isas-gallery.jp/tag/mmx">https://isas-gallery.jp/tag/mmx</a>'), 'isas-gallery.jp');
  assert.equal(cleanCredit('This work is licensed under the Government of Japan Standard Terms'), '');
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
