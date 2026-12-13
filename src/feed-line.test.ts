import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isSkipped, parseFeedLine } from './feed-line.js';

test('parseFeedLine legge URL, max, skip e nome', () => {
  assert.deepEqual(parseFeedLine('https://quinlan.it/feed/ max=2 skip=palestina-citazione # Quinlan (IT)'), {
    url: 'https://quinlan.it/feed/',
    name: 'Quinlan (IT)',
    max: 2,
    skip: ['palestina-citazione'],
  });
  assert.deepEqual(parseFeedLine('https://example.org/rss'), { url: 'https://example.org/rss', name: 'example.org' });
  assert.deepEqual(parseFeedLine('https://example.org/rss skip=A skip=b # x')?.skip, ['a', 'b']);
  assert.equal(parseFeedLine('# commento'), null);
  assert.equal(parseFeedLine(''), null);
});

test('isSkipped guarda solo il percorso, senza maiuscole', () => {
  const feed = parseFeedLine('https://quinlan.it/feed/ skip=palestina-citazione # Quinlan')!;
  assert.equal(isSkipped('https://quinlan.it/2026/12/08/palestina-citazione/', feed), true);
  assert.equal(isSkipped('https://quinlan.it/2026/11/24/Palestina-Citazione/', feed), true);
  assert.equal(isSkipped('https://quinlan.it/2026/12/08/fiji/', feed), false);
  assert.equal(isSkipped('https://quinlan.it/2026/12/08/fiji/?ref=palestina-citazione', feed), false);
  assert.equal(isSkipped('https://quinlan.it/2026/12/08/fiji/', parseFeedLine('https://quinlan.it/feed/')!), false);
});
