import assert from 'node:assert/strict';
import { test } from 'node:test';
import { applyEdits, isInsertion, MAX_GROWTH, replaceBody, type Edit } from './polish.js';

const e = (da: string, a: string, extra: Partial<Edit> = {}): Edit => ({ n: 1, campo: 'corpo', tipo: 'termine', da, a, motivo: '', ...extra });

test('aggiunge un inciso e toglie una chiusa a effetto', () => {
  const body = 'Redis usa i CRDT per le repliche. ==Restare semplice è una scelta.== Alla fine, la semplicità vince sempre.';
  const r = applyEdits(body, [
    e('usa i CRDT per', 'usa i CRDT (strutture di dati che si uniscono da sole) per'),
    e('Alla fine, la semplicità vince sempre.', '', { tipo: 'chiusa' }),
  ]);
  assert.equal(r.text, 'Redis usa i CRDT (strutture di dati che si uniscono da sole) per le repliche. ==Restare semplice è una scelta.==');
  assert.equal(r.applied.length, 2);
  assert.equal(r.rejected.length, 0);
});

test("non tocca l'evidenziato né un pezzo che compare più volte", () => {
  const body = 'Il rizoma cresce. ==Il rizoma non ha centro.== Il rizoma si espande.';
  const r = applyEdits(body, [e('==Il rizoma non ha centro.==', ''), e('Il rizoma', 'Il rizoma (una radice orizzontale)')]);
  assert.equal(r.text, body);
  assert.deepEqual(r.rejected.map((x) => x.why), ["tocca l'evidenziato", '«da» compare 3 volte']);
});

test("rifiuta un'aggiunta troppo lunga, un «da» assente o vuoto e gli a capo", () => {
  const body = 'La pala si piega.';
  const r = applyEdits(body, [e('pala', `pala ${'x'.repeat(MAX_GROWTH + 1)}`), e('turbina', 'turbina (macchina)'), e(' ', 'x'), e('pala', 'pala\n\n# altro')]);
  assert.equal(r.text, body);
  assert.deepEqual(r.rejected.map((x) => x.why), ['aggiunta troppo lunga', '«da» compare 0 volte', 'da vuoto', 'a capo o tag nel testo nuovo']);
});

test('le modifiche valgono sul testo lasciato dalle precedenti', () => {
  const r = applyEdits('Usa una pipe.', [e('una pipe', 'una pipe (un tubo tra due comandi)'), e('tra due comandi)', 'tra due comandi, in Unix)')]);
  assert.equal(r.text, 'Usa una pipe (un tubo tra due comandi, in Unix).');
});

test('replaceBody cambia solo il corpo', () => {
  const file = '---\nid: x\ndeep: "a: b"\n---\n\n# Titolo\n\nCorpo vecchio.\n\nSecondo paragrafo.\n';
  assert.equal(replaceBody(file, 'Corpo nuovo.'), '---\nid: x\ndeep: "a: b"\n---\n\n# Titolo\n\nCorpo nuovo.\n');
});

test('una chiusa a effetto si toglie soltanto', () => {
  const body = 'La pala si piega. Così la natura insegna.';
  const r = applyEdits(body, [e('Così la natura insegna.', 'La pala dura di più.', { tipo: 'chiusa' })]);
  assert.equal(r.text, body);
  assert.deepEqual(r.rejected.map((x) => x.why), ['una chiusa si toglie, non si riscrive']);
});

test('un termine si spiega con un inciso, senza togliere o cambiare parole', () => {
  assert.equal(isInsertion('la AGPL', 'la AGPL (una licenza libera)'), true);
  assert.equal(isInsertion('Rilke attraversò', 'Rilke (poeta di lingua tedesca) attraversò'), true);
  assert.equal(isInsertion('con il Requiem di Giuseppe Verdi,', 'con una musica solenne,'), false);
  assert.equal(isInsertion('agli archi', 'agli strumenti a corda'), false);
  assert.equal(isInsertion('la AGPL', 'la AGPL'), false);
  const body = 'Un utente lo ha pubblicato con il Requiem di Giuseppe Verdi, e il video è circolato.';
  const r = applyEdits(body, [e('con il Requiem di Giuseppe Verdi,', 'con una musica solenne,')]);
  assert.equal(r.text, body);
  assert.deepEqual(r.rejected.map((x) => x.why), ['un termine si spiega, non si sostituisce']);
});
