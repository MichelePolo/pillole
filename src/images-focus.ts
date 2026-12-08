// Dove tagliare l'immagine di un'idea (dicembre 2026). Nelle card dell'app l'immagine riempie un
// riquadro e il resto si taglia: senza indicazioni, nei ritratti si vedevano capelli e fronte.
// Per ogni immagine si calcolano, una volta sola, due indicazioni facoltative:
//  - focus: il centro dei volti principali (rilevatore UltraFace, 1 MB, licenza MIT), da tenere
//    al centro del ritaglio;
//  - bg: se non ci sono volti e il bordo è di un colore uniforme (schemi, formule, oggetti su
//    fondo neutro), quel colore: l'app mostra l'immagine intera su di esso, senza tagliarla.
// Se nessuna delle due si applica l'app ritaglia con la sua regola (il terzo alto nei ritratti).
// Senza rete né chiavi: gira uguale in locale e nella notte su GitHub.
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import * as ort from 'onnxruntime-node';
import sharp from 'sharp';

const MODEL_URL = 'https://github.com/onnx/models/raw/main/validated/vision/body_analysis/ultraface/models/version-RFB-320.onnx';
const MODEL_SHA256 = '34cd7e60aeff28744c657de7a3dc64e872d506741de66987f3426f2b79f88017';
const MODEL_FILE = path.resolve('.cache/models/ultraface-rfb-320.onnx');
const IN_W = 320;
const IN_H = 240;

const MIN_SCORE = 0.8; // sotto, troppi falsi volti in quadri e statue
const MIN_FACE = 0.03; // lato minimo di un volto, in frazione del lato corto: più piccoli non contano
const MAIN_FACES = 0.4; // contano i volti grandi almeno così rispetto al più grande (le foto di gruppo)

export interface Box { x0: number; y0: number; x1: number; y1: number; score: number } // 0–1 sull'immagine
export interface Focus { x: number; y: number }
export interface ImageHints { focus?: Focus; bg?: string }

const round2 = (v: number) => Math.round(v * 100) / 100;

let session: Promise<ort.InferenceSession> | null = null;
async function model(): Promise<ort.InferenceSession> {
  session ??= (async () => {
    let bytes = await readFile(MODEL_FILE).catch(() => null);
    if (!bytes) {
      const res = await fetch(MODEL_URL);
      if (!res.ok) throw new Error(`modello dei volti: HTTP ${res.status}`);
      bytes = Buffer.from(await res.arrayBuffer());
    }
    // Il modello è codice che gira sulla macchina: solo quello verificato.
    const sha = createHash('sha256').update(bytes).digest('hex');
    if (sha !== MODEL_SHA256) throw new Error(`modello dei volti: sha256 inatteso (${sha})`);
    await mkdir(path.dirname(MODEL_FILE), { recursive: true });
    await writeFile(MODEL_FILE, bytes);
    return ort.InferenceSession.create(bytes, { logSeverityLevel: 3 }); // 3: solo errori (il modello del 2019 dà avvisi innocui)
  })().catch((err: unknown) => {
    session = null; // un errore (rete, sha256) non resta in memoria: l'immagine dopo riprova
    throw err;
  });
  return session;
}

// I volti nell'immagine. L'immagine si porta a 4:3 aggiungendo bande (senza deformarla), poi a
// 320×240; le coordinate tornano sull'immagine originale.
export async function detectFaces(input: Buffer): Promise<Box[]> {
  const meta = await sharp(input).metadata();
  const w = meta.width!, h = meta.height!;
  const scale = Math.min(IN_W / w, IN_H / h);
  const sw = Math.round(w * scale), sh = Math.round(h * scale);
  const padX = Math.floor((IN_W - sw) / 2), padY = Math.floor((IN_H - sh) / 2);
  const { data } = await sharp(input)
    .flatten({ background: '#ffffff' }) // la trasparenza diventa bianco, come appare nell'app
    .resize(sw, sh)
    .extend({ left: padX, right: IN_W - sw - padX, top: padY, bottom: IN_H - sh - padY, background: { r: 127, g: 127, b: 127 } })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const plane = IN_W * IN_H;
  const t = new Float32Array(3 * plane);
  for (let i = 0; i < plane; i++) for (let c = 0; c < 3; c++) t[c * plane + i] = (data[i * 3 + c] - 127) / 128;
  const s = await model();
  const out = await s.run({ [s.inputNames[0]]: new ort.Tensor('float32', t, [1, 3, IN_H, IN_W]) });
  const scores = out.scores.data as Float32Array; // [1, N, 2]: fondo, volto
  const boxes = out.boxes.data as Float32Array; // [1, N, 4]: x0 y0 x1 y1, 0–1 sull'ingresso 320×240
  const found: Box[] = [];
  for (let i = 0; i < scores.length / 2; i++) {
    const score = scores[i * 2 + 1];
    if (score < MIN_SCORE) continue;
    const back = (v: number, size: number, pad: number, len: number) => Math.min(1, Math.max(0, (v * size - pad) / len));
    found.push({
      x0: back(boxes[i * 4], IN_W, padX, sw),
      y0: back(boxes[i * 4 + 1], IN_H, padY, sh),
      x1: back(boxes[i * 4 + 2], IN_W, padX, sw),
      y1: back(boxes[i * 4 + 3], IN_H, padY, sh),
      score,
    });
  }
  return nms(found, 0.3).filter((b) => Math.min((b.x1 - b.x0) * w, (b.y1 - b.y0) * h) >= MIN_FACE * Math.min(w, h));
}

const area = (b: Box) => Math.max(0, b.x1 - b.x0) * Math.max(0, b.y1 - b.y0);
function iou(a: Box, b: Box): number {
  const i = area({ x0: Math.max(a.x0, b.x0), y0: Math.max(a.y0, b.y0), x1: Math.min(a.x1, b.x1), y1: Math.min(a.y1, b.y1), score: 0 });
  return i / (area(a) + area(b) - i || 1);
}
export function nms(boxes: Box[], threshold: number): Box[] {
  const keep: Box[] = [];
  for (const b of [...boxes].sort((p, q) => q.score - p.score)) if (keep.every((k) => iou(k, b) < threshold)) keep.push(b);
  return keep;
}

// Il punto da tenere al centro: il centro del riquadro che contiene i volti principali (in una foto
// di gruppo tutti quelli in primo piano, non il volto lontano sullo sfondo).
export function focusFromFaces(faces: Box[]): Focus | undefined {
  if (!faces.length) return undefined;
  const biggest = Math.max(...faces.map(area));
  const main = faces.filter((f) => area(f) >= MAIN_FACES * biggest);
  const x0 = Math.min(...main.map((f) => f.x0)), x1 = Math.max(...main.map((f) => f.x1));
  const y0 = Math.min(...main.map((f) => f.y0)), y1 = Math.max(...main.map((f) => f.y1));
  return { x: round2((x0 + x1) / 2), y: round2((y0 + y1) / 2) };
}

// Il colore del bordo, se è uniforme: quasi tutti i pixel della cornice esterna vicini alla mediana.
export function uniformBorder(rgb: Uint8Array | Buffer, w: number, h: number, ring = 3, tolerance = 20, share = 0.92): string | undefined {
  const px: [number, number, number][] = [];
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (x >= ring && x < w - ring && y >= ring && y < h - ring) continue;
      const i = (y * w + x) * 3;
      px.push([rgb[i], rgb[i + 1], rgb[i + 2]]);
    }
  const median = [0, 1, 2].map((c) => px.map((p) => p[c]).sort((a, b) => a - b)[px.length >> 1]);
  const near = px.filter((p) => Math.hypot(p[0] - median[0], p[1] - median[1], p[2] - median[2]) <= tolerance).length;
  if (near / px.length < share) return undefined;
  return `#${median.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

export async function analyzeImage(input: Buffer): Promise<ImageHints> {
  const focus = focusFromFaces(await detectFaces(input));
  if (focus) return { focus };
  const S = 96; // il bordo si guarda su una copia piccola: basta e non risente della grana
  const { data } = await sharp(input).flatten({ background: '#ffffff' }).resize(S, S, { fit: 'fill' }).raw().toBuffer({ resolveWithObject: true });
  const bg = uniformBorder(data, S, S);
  return bg ? { bg } : {};
}
