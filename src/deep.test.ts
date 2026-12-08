import assert from 'node:assert/strict';
import { test } from 'node:test';
import type Anthropic from '@anthropic-ai/sdk';
import { cleanDeep, parseResponse } from './deep.js';
import type { IdeaFile } from './markdown.js';

const idea = (id: string) => ({ meta: { id }, title: id, body: '', path: '' }) as unknown as IdeaFile;
const reply = (json: unknown, stop = 'end_turn') => ({ stop_reason: stop, content: [{ type: 'text', text: JSON.stringify(json) }] }) as unknown as Anthropic.Message;

test('parseResponse: testi per id, senza numeri fuori elenco, vuoti o doppi', () => {
  const ideas = [idea('a'), idea('b'), idea('c')];
  const out = parseResponse(reply({ idee: [{ n: 1, testo: ' Uno  **due**\ntre ' }, { n: 1, testo: 'doppio' }, { n: 2, testo: '  ' }, { n: 9, testo: 'fuori' }] }), ideas);
  assert.deepEqual([...out], [['a', 'Uno due tre']]);
});

test('parseResponse: una risposta interrotta è un errore', () => {
  assert.throws(() => parseResponse(reply({ idee: [] }, 'max_tokens'), [idea('a')]), /max_tokens/);
});

test('cleanDeep: niente Markdown né evidenziato', () => {
  assert.equal(cleanDeep('Il ==punto== è _questo_ `qui`'), 'Il punto è questo qui');
});
