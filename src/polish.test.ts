import assert from 'node:assert/strict';
import { test } from 'node:test';
import { applyEdits, MAX_GROWTH, replaceBody, type Edit } from './polish.js';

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
  const r = applyEdits('Usa una pipe.', [e('una pipe', 'una pipe (un tubo tra due comandi)'), e('(un tubo tra due comandi)', '(un collegamento tra due comandi)')]);
  assert.equal(r.text, 'Usa una pipe (un collegamento tra due comandi).');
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
