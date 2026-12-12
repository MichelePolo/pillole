import assert from 'node:assert/strict';
import { test } from 'node:test';
import { costUsd } from './config.js';

test('il costo conta anche i token del prompt in cache', () => {
  // Sonnet 5.5: 2 $ in, 10 $ out per milione; scrivere in cache 1,25×, rileggere 0,1×.
  assert.equal(costUsd('claude-sonnet-5-5', 1_000_000, 0), 2);
  assert.equal(costUsd('claude-sonnet-5-5', 0, 1_000_000), 10);
  assert.equal(costUsd('claude-sonnet-5-5', 0, 0, { write: 1_000_000, read: 0 }), 2.5);
  assert.ok(Math.abs(costUsd('claude-sonnet-5-5', 0, 0, { write: 0, read: 1_000_000 }) - 0.2) < 1e-12);
});

test('la soglia delle tariffe lunghe conta tutto il prompt', () => {
  // Haiku 5.5 sopra i 100.000 token di prompt paga 0,5 $ invece di 0,1 $ per milione in ingresso.
  assert.ok(Math.abs(costUsd('claude-haiku-5-5', 90_000, 0) - 0.009) < 1e-12);
  assert.ok(Math.abs(costUsd('claude-haiku-5-5', 90_000, 0, { write: 0, read: 20_000 }) - (90_000 + 2_000) * 0.5 / 1e6) < 1e-12);
  assert.ok(Number.isNaN(costUsd('modello-sconosciuto', 1, 1)));
});
