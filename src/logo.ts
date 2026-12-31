type Mask = Uint8Array;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const LEAN = 0.2, INK = '#08060f';
export interface Logo { art: HTMLCanvasElement; face: HTMLCanvasElement; w: number; h: number }

/** letters on a 100-unit tall grid: [width, outline]; holes are cut with the even-odd rule */
const ring = (p: Path2D, x: number, w: number, t: number): void => { p.roundRect(x, 0, w, 100, 44); p.roundRect(x + t, t - 3, w - 2 * t, 106 - 2 * t, 23); };
const LETTERS: [number, (p: Path2D) => void][] = [
  [88, (p) => { p.moveTo(0, 0); p.lineTo(52, 0); p.bezierCurveTo(78, 0, 88, 14, 88, 33); p.bezierCurveTo(88, 48, 80, 58, 68, 62); p.lineTo(92, 100); p.lineTo(60, 100); p.lineTo(40, 66); p.lineTo(28, 66); p.lineTo(28, 100); p.lineTo(0, 100); p.closePath(); p.roundRect(28, 22, 33, 23, [0, 11, 11, 0]); }],
  [94, (p) => ring(p, 0, 94, 27)],
  [28, (p) => p.rect(0, 0, 28, 100)],
  [82, (p) => { p.moveTo(82, 0); p.lineTo(34, 0); p.bezierCurveTo(10, 0, 0, 12, 0, 31); p.bezierCurveTo(0, 50, 11, 60, 31, 60); p.lineTo(47, 60); p.bezierCurveTo(57, 60, 57, 77, 47, 77); p.lineTo(4, 77); p.lineTo(0, 100); p.lineTo(50, 100); p.bezierCurveTo(74, 100, 84, 88, 84, 68); p.bezierCurveTo(84, 49, 73, 39, 53, 39); p.lineTo(37, 39); p.bezierCurveTo(27, 39, 27, 23, 37, 23); p.lineTo(78, 23); p.closePath(); }],
  [82, (p) => { p.moveTo(0, 0); p.lineTo(82, 0); p.lineTo(82, 23); p.lineTo(55, 23); p.lineTo(55, 100); p.lineTo(27, 100); p.lineTo(27, 23); p.lineTo(0, 23); p.closePath(); }],
  [104, (p) => ring(p, 0, 104, 21)],
];
const GAP = 8, WIDE = LETTERS.reduce((s, l) => s + l[0] + GAP, -GAP);
/** drawn width for a letter height */
export const logoWidth = (h: number): number => Math.ceil(((WIDE + 100 * LEAN) * h) / 100) + Math.round(h * 0.13) + 4;

let last: { h: number; l: Logo } | undefined;
/** the ROISTO wordmark with letters h pixels tall, drawn once per size with hard pixels */
export function logo(h: number): Logo {
  if (last?.h === h) return last.l;
  const deep = Math.max(3, Math.round(h * 0.13)), w = logoWidth(h), H = h + deep + 4, s = h / 100, n = w * H;
  const canvas = (): HTMLCanvasElement => Object.assign(document.createElement('canvas'), { width: w, height: H });
  /** fill a path in letter space and keep only whole pixels */
  const mask = (f: (c: CanvasRenderingContext2D) => void): Mask => {
    const c = canvas().getContext('2d', { willReadFrequently: true })!;
    c.setTransform(s, 0, -LEAN * s, s, 2 + 100 * LEAN * s, 2);
    f(c);
    const d = c.getImageData(0, 0, w, H).data, m = new Uint8Array(n);
    for (let i = 0; i < n; i++) m[i] = d[i * 4 + 3] > 127 ? 1 : 0;
    return m;
  };
  const each = (f: (c: CanvasRenderingContext2D, x: number, i: number) => void) => (c: CanvasRenderingContext2D): void => { let x = 0; LETTERS.forEach(([lw], i) => { c.save(); c.translate(x, 0); f(c, x, i); c.restore(); x += lw + GAP; }); };
  const face = mask(each((c, _x, i) => { const p = new Path2D(); LETTERS[i][1](p); c.fill(p, 'evenodd'); }));
  const lastX = WIDE - 104, hole = mask((c) => { c.beginPath(); c.roundRect(lastX + 14, 12, 76, 76, 28); c.fill(); });
  const grow = (m: Mask): Mask => { const o = new Uint8Array(n); for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) for (let a = -1; a < 2 && !o[y * w + x]; a++) for (let b = -1; b < 2; b++) if (x + a >= 0 && x + a < w && y + b >= 0 && y + b < H && m[(y + b) * w + x + a]) o[y * w + x] = 1; return o; };
  // the block behind the letters
  const side = new Uint8Array(n);
  for (let d = deep; d > 0; d--) for (let y = d; y < H; y++) for (let x = d; x < w; x++) if (face[(y - d) * w + x - d]) side[y * w + x] = d;
  const solid = new Uint8Array(n);
  for (let i = 0; i < n; i++) solid[i] = face[i] || side[i] ? 1 : 0;
  const rim = grow(solid), art = canvas(), c = art.getContext('2d')!, fc = canvas(), f = fc.getContext('2d')!;
  // sunset chrome: sky above the horizon, its reflection below
  const SKY = ['#fff6fb', '#ffd0e6', '#ff9acb', '#ff64ad'], SEA = ['#8a1f86', '#d02f8e', '#ff5f7e', '#ff9a4a', '#ffd84a'], HORIZON = 0.55;
  const tone = (r: string[], k: number, x: number, y: number): string => { const q = Math.min(0.999, Math.max(0, k)) * (r.length - 1), i = Math.floor(q); return r[q - i > (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16 ? i + 1 : i]; };
  const at = (m: Mask, x: number, y: number): number => (x >= 0 && y >= 0 && x < w && y < H ? m[y * w + x] : 0);
  // the block hides the upper left of the opening, so the sun sits in the middle of what is left
  const sunX = 2 + (lastX + 52 + LEAN * 50) * s + deep * 0.45, sunY = 2 + h * 0.5 + deep * 0.45, R = h * 0.235;
  for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, k = (y - 2) / h;
    let col = '';
    if (face[i]) {
      col = k < HORIZON ? tone(SKY, k / HORIZON, x, y) : tone(SEA, (k - HORIZON) / (1 - HORIZON), x, y);
      if (!at(face, x, y - 1) || !at(face, x - 1, y)) col = k < HORIZON ? '#ffffff' : '#ffd0e6';
      else if (!at(face, x, y + 1) || !at(face, x + 1, y)) col = k < HORIZON ? '#d94a94' : '#c9356e';
      f.fillStyle = '#fff'; f.fillRect(x, y, 1, 1);
    } else if (hole[i] && !side[i]) {
      // the last O looks out on the sun going down
      const dx = x - sunX, dy = y - sunY, v = (dy + R) / (2 * R), cut = v > 0.5 && Math.floor(dy) % 4 === 0;
      col = dx * dx + dy * dy < R * R && !cut ? (v < 0.3 ? '#ffe04a' : v < 0.55 ? '#ffb13a' : v < 0.75 ? '#ff7a4a' : '#f0508c') : '#34125c';
    } else if (side[i]) col = side[i] === 1 ? INK : side[i] >= deep - 1 ? '#4a1268' : '#7f2191';
    else if (rim[i]) col = INK;
    if (col) { c.fillStyle = col; c.fillRect(x, y, 1, 1); }
  }
  last = { h, l: { art, face: fc, w, h: H } };
  return last.l;
}
