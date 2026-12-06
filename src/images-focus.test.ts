import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { focusFromFaces, nms, uniformBorder, type Box } from './images-focus.js';

const box = (x0: number, y0: number, x1: number, y1: number, score = 0.99): Box => ({ x0, y0, x1, y1, score });

// Un'immagine w×h di un colore, con un rettangolo centrale di un altro (il "contenuto").
function image(w: number, h: number, bg: [number, number, number], fg: [number, number, number], noise = 0): Uint8Array {
  const out = new Uint8Array(w * h * 3);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const inside = x > w * 0.2 && x < w * 0.8 && y > h * 0.2 && y < h * 0.8;
      const c = inside ? fg : bg;
      for (let k = 0; k < 3; k++) out[(y * w + x) * 3 + k] = Math.max(0, Math.min(255, c[k] + (((x * 7 + y * 13 + k) % 5) - 2) * noise));
    }
  return out;
}

describe('punto di fuoco e fondo delle immagini', () => {
  it('un volto: il suo centro', () => {
    assert.deepEqual(focusFromFaces([box(0.4, 0.2, 0.6, 0.4)]), { x: 0.5, y: 0.3 });
  });

  it('foto di gruppo: i volti in primo piano insieme, non il volto piccolo sullo sfondo', () => {
    const f = focusFromFaces([box(0.1, 0.2, 0.3, 0.4), box(0.6, 0.2, 0.8, 0.4), box(0.9, 0.9, 0.95, 0.95)]);
    assert.deepEqual(f, { x: 0.45, y: 0.3 });
  });

  it('nessun volto: nessun punto', () => {
    assert.equal(focusFromFaces([]), undefined);
  });

  it('due riquadri sullo stesso volto ne lasciano uno, quello più sicuro', () => {
    const kept = nms([box(0.4, 0.2, 0.6, 0.4, 0.9), box(0.41, 0.21, 0.61, 0.41, 0.95), box(0.7, 0.2, 0.8, 0.3, 0.9)], 0.3);
    assert.equal(kept.length, 2);
    assert.equal(kept[0].score, 0.95);
  });

  it('schema su fondo bianco, anche con un po\' di grana: il colore del fondo', () => {
    assert.equal(uniformBorder(image(96, 96, [255, 255, 255], [20, 40, 200], 2), 96, 96), '#ffffff');
    assert.equal(uniformBorder(image(96, 96, [230, 205, 160], [90, 60, 30]), 96, 96), '#e6cda0');
  });

  it('foto con il soggetto fino al bordo: nessun fondo', () => {
    const photo = new Uint8Array(96 * 96 * 3).map((_, i) => (i * 37) % 256);
    assert.equal(uniformBorder(photo, 96, 96), undefined);
  });
});
