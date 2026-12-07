import assert from 'node:assert/strict';
import { test } from 'node:test';
import type Anthropic from '@anthropic-ai/sdk';
import { cleanCaption, parseResponse, type CaptionInput } from './images-captions.js';

const item = (page: string): CaptionInput => ({ page, article: 'it:Estetica', file: 'x', depicts: [] });
const reply = (json: unknown, stop = 'end_turn') => ({ stop_reason: stop, content: [{ type: 'text', text: JSON.stringify(json) }] }) as unknown as Anthropic.Message;

test('parseResponse: didascalie per pagina, senza vuote, troppo lunghe o fuori elenco', () => {
  const items = [item('a'), item('b'), item('c')];
  const out = parseResponse(
    reply({ immagini: [{ n: 1, didascalia: '«Le tre Grazie di Canova».' }, { n: 2, didascalia: ' ' }, { n: 3, didascalia: 'una due tre quattro cinque sei sette otto nove dieci undici' }, { n: 7, didascalia: 'X' }] }),
    items,
  );
  assert.deepEqual([...out], [['a', 'Le tre Grazie di Canova']]);
});

test('parseResponse: una risposta interrotta è un errore', () => {
  assert.throws(() => parseResponse(reply({ immagini: [] }, 'max_tokens'), [item('a')]), /max_tokens/);
});

test('cleanCaption: niente virgolette, Markdown né punto finale', () => {
  assert.equal(cleanCaption('  **Gufo reale**. '), 'Gufo reale');
});
