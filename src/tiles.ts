import * as THREE from 'three';
import { rng, type Rng } from './util';

/**
 * Every surface in the city samples one 64x64 texture array (16 texels per metre), so the whole
 * world is one material. RGB = albedo, A = glass mask: 1 = window (some lit at night),
 * 0.5 = shop glass (always lit at night).
 */
const S = 64;
const NAMES = [
  'white', 'road', 'cross', 'asphalt', 'sidewalk', 'concrete', 'grass', 'sand', 'gravel', 'terracotta', 'brick', 'stucco',
  'glassA', 'glassB', 'glassC', 'officeA', 'officeB', 'aptBrick', 'aptStucco', 'aptBalcony', 'deco', 'decoBlank',
  'corrugated', 'warehouseWin', 'shopA', 'shopB', 'shopC', 'garage', 'door', 'siding', 'houseWin', 'wood', 'metal',
  'bark', 'leaves', 'palm', 'hedge', 'container', 'neon', 'darkglass', 'planks', 'pool', 'hazard', 'tiles', 'lobby', 'dirt', 'shingle', 'paver',
] as const;
export type TileName = (typeof NAMES)[number];
export const T = Object.fromEntries(NAMES.map((n, i) => [n, i])) as Record<TileName, number>;

/** roughness, metalness, wettable (gets puddles), emissive (always glowing) */
const PARAMS: Partial<Record<TileName, [number, number, number, number]>> = {
  road: [0.86, 0, 1, 0], cross: [0.86, 0, 1, 0], asphalt: [0.88, 0, 1, 0], sidewalk: [0.85, 0, 0.6, 0], paver: [0.8, 0, 0.6, 0],
  concrete: [0.9, 0, 0.4, 0], grass: [1, 0, 0, 0], sand: [1, 0, 0, 0], glassA: [0.3, 0.1, 0, 0], glassB: [0.3, 0.2, 0, 0], glassC: [0.3, 0.1, 0, 0],
  metal: [0.45, 0.7, 0, 0], neon: [1, 0, 0, 1], darkglass: [0.08, 0, 0, 0], corrugated: [0.55, 0.3, 0, 0], container: [0.6, 0.2, 0, 0],
  pool: [0.08, 0, 0.9, 0], tiles: [0.5, 0, 0.8, 0], lobby: [0.4, 0, 0, 0],
};
export const TILE_PARAMS: THREE.Vector4[] = NAMES.map((n) => new THREE.Vector4(...(PARAMS[n] ?? [0.88, 0, 0, 0])));

type RGB = [number, number, number];
class Px {
  rgb = new Float32Array(S * S * 3);
  m = new Float32Array(S * S);
  constructor(public r: Rng) {}
  set(x: number, y: number, c: RGB, m = 0): void {
    if (x < 0 || y < 0 || x >= S || y >= S) return;
    const i = (y * S + x) * 3;
    this.rgb[i] = c[0];
    this.rgb[i + 1] = c[1];
    this.rgb[i + 2] = c[2];
    this.m[y * S + x] = m;
  }
  /** y is up: row 0 is the bottom of the tile */
  rect(x: number, y: number, w: number, h: number, c: RGB, m = 0): void {
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) this.set(i, j, c, m);
  }
  fill(c: RGB): void {
    this.rect(0, 0, S, S, c);
  }
  /** per-texel value noise, plus soft blotches so nothing is a flat fill */
  noise(a: number, blotch = 0): void {
    const g: number[] = [];
    for (let i = 0; i < 64; i++) g.push(this.r() - 0.5);
    for (let y = 0; y < S; y++)
      for (let x = 0; x < S; x++) {
        const k = 1 + (this.r() - 0.5) * a + g[(y >> 3) * 8 + (x >> 3)] * blotch;
        const i = (y * S + x) * 3;
        for (let c = 0; c < 3; c++) this.rgb[i + c] *= k;
      }
  }
  shade(x: number, y: number, w: number, h: number, k: number): void {
    for (let j = Math.max(0, y); j < Math.min(S, y + h); j++)
      for (let i = Math.max(0, x); i < Math.min(S, x + w); i++) for (let c = 0; c < 3; c++) this.rgb[(j * S + i) * 3 + c] *= k;
  }
  /** glass pane with a diagonal sheen, drawn curtains / furniture silhouettes and a frame */
  pane(x: number, y: number, w: number, h: number, c: RGB, frame: RGB, m = 1, f = 1): void {
    this.rect(x - f, y - f, w + f * 2, h + f * 2, frame);
    const cur = this.r();
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        let k = 0.75 + 0.35 * (j / h);
        if ((i + j) % 23 < 4) k *= 1.25;
        if (cur < 0.5 && j > h * 0.62) k *= 1.35;
        this.set(x + i, y + j, [c[0] * k, c[1] * k, c[2] * k], m);
      }
  }
}
const g = (v: number): RGB => [v, v, v];

const PAINT: Record<TileName, (p: Px) => void> = {
  white: (p) => p.fill(g(0.93)),
  road: (p) => { p.fill(g(0.3)); p.noise(0.22, 0.1); for (let i = 0; i < 40; i++) p.shade((p.r() * S) | 0, (p.r() * S) | 0, 1 + (p.r() * 2) | 0, 1, 1.35); },
  cross: (p) => { p.fill(g(0.3)); p.noise(0.22, 0.1); },
  asphalt: (p) => { p.fill(g(0.33)); p.noise(0.2, 0.12); },
  sidewalk: (p) => { p.fill([0.62, 0.58, 0.55]); p.noise(0.08, 0.1); for (const k of [0, 32]) { p.shade(k, 0, 1, S, 0.72); p.shade(0, k, S, 1, 0.72); p.shade(k + 1, 0, 1, S, 1.08); p.shade(0, k + 1, S, 1, 1.08); } },
  paver: (p) => { p.fill([0.72, 0.5, 0.46]); p.noise(0.1, 0.2); for (let j = 0; j < 8; j++) for (let i = 0; i < 4; i++) { const x = i * 16 + (j % 2) * 8; p.shade(x % S, j * 8, 15, 7, 0.9 + p.r() * 0.25); p.shade((x + 15) % S, j * 8, 1, 8, 0.65); } for (let j = 0; j < 8; j++) p.shade(0, j * 8 + 7, S, 1, 0.65); },
  concrete: (p) => { p.fill(g(0.6)); p.noise(0.08, 0.14); p.shade(0, 0, S, 1, 0.75); p.shade(0, 0, 1, S, 0.85); },
  grass: (p) => { p.fill([0.27, 0.46, 0.16]); p.noise(0.3, 0.25); for (let i = 0; i < 130; i++) { const x = (p.r() * S) | 0, y = (p.r() * S) | 0; p.shade(x, y, 1, 2, p.r() < 0.5 ? 1.35 : 0.7); } },
  dirt: (p) => { p.fill([0.42, 0.33, 0.24]); p.noise(0.25, 0.2); },
  sand: (p) => { p.fill([0.86, 0.74, 0.54]); p.noise(0.1, 0.08); for (let i = 0; i < 50; i++) p.shade((p.r() * S) | 0, (p.r() * S) | 0, 2, 1, 0.86); },
  gravel: (p) => { p.fill(g(0.42)); p.noise(0.3, 0.2); },
  terracotta: (p) => { p.fill([0.72, 0.33, 0.2]); p.noise(0.12, 0.15); for (let x = 0; x < S; x += 8) { p.shade(x, 0, 1, S, 0.55); p.shade(x + 3, 0, 2, S, 1.2); } for (let y = 0; y < S; y += 16) p.shade(0, y, S, 2, 0.65); },
  shingle: (p) => { p.fill([0.42, 0.4, 0.42]); p.noise(0.15, 0.2); for (let y = 0; y < S; y += 8) { p.shade(0, y, S, 1, 0.55); for (let x = (y % 16) / 2; x < S; x += 8) p.shade(x, y, 1, 8, 0.7); } },
  brick: (p) => { brick(p, [0.55, 0.27, 0.2]); },
  stucco: (p) => { p.fill(g(0.86)); p.noise(0.05, 0.06); },
  glassA: (p) => glass(p, [0.16, 0.36, 0.5], [0.62, 0.7, 0.76], 2),
  glassB: (p) => glass(p, [0.2, 0.17, 0.2], [0.24, 0.2, 0.2], 3),
  glassC: (p) => glass(p, [0.12, 0.4, 0.4], [0.85, 0.87, 0.85], 1),
  officeA: (p) => { p.fill(g(0.78)); p.noise(0.05, 0.08); p.shade(0, 0, S, 2, 0.7); p.shade(0, 14, S, 2, 1.12); for (let i = 0; i < 2; i++) p.pane(3 + i * 32, 18, 26, 34, [0.18, 0.28, 0.38], g(0.3)); p.shade(0, 53, S, 2, 0.75); },
  officeB: (p) => { p.fill(g(0.72)); p.noise(0.05, 0.08); for (let i = 0; i < 2; i++) { p.pane(8 + i * 32, 12, 16, 48, [0.16, 0.24, 0.34], g(0.34)); p.rect(8 + i * 32, 0, 16, 11, [0.38, 0.36, 0.36]); p.shade(i * 32, 0, 2, S, 1.12); p.shade(i * 32 + 25, 0, 2, S, 0.78); } },
  aptBrick: (p) => { brick(p, [0.56, 0.29, 0.22]); p.rect(15, 15, 34, 3, g(0.78)); p.rect(15, 52, 34, 4, g(0.72)); p.pane(18, 19, 13, 32, [0.2, 0.3, 0.42], g(0.86), 1, 2); p.pane(33, 19, 13, 32, [0.2, 0.3, 0.42], g(0.86), 1, 2); p.rect(18, 34, 28, 2, g(0.86)); p.shade(15, 12, 34, 3, 0.7); },
  aptStucco: (p) => { p.fill(g(0.88)); p.noise(0.04, 0.06); p.pane(17, 18, 30, 32, [0.2, 0.32, 0.42], g(0.97), 1, 2); p.rect(31, 18, 2, 32, g(0.97)); p.rect(14, 13, 36, 3, g(0.98)); p.shade(14, 11, 36, 2, 0.75); p.shade(0, 0, S, 1, 0.85); },
  aptBalcony: (p) => { p.fill(g(0.88)); p.noise(0.04, 0.06); p.pane(12, 4, 19, 48, [0.2, 0.32, 0.42], g(0.97), 1, 2); p.pane(33, 4, 19, 48, [0.2, 0.32, 0.42], g(0.97), 1, 2); p.shade(0, 0, S, 1, 0.8); },
  deco: (p) => { p.fill(g(0.93)); p.noise(0.03, 0.04); p.pane(10, 18, 44, 28, [0.22, 0.38, 0.46], g(1), 1, 2); p.rect(24, 18, 2, 28, g(1)); p.rect(39, 18, 2, 28, g(1)); for (const y of [6, 9, 12]) p.shade(0, y, S, 1, 0.78); p.shade(6, 50, 52, 2, 0.72); },
  decoBlank: (p) => { p.fill(g(0.93)); p.noise(0.03, 0.04); for (const y of [6, 9, 12]) p.shade(0, y, S, 1, 0.78); },
  corrugated: (p) => { p.fill(g(0.66)); p.noise(0.06, 0.18); for (let x = 0; x < S; x += 6) { p.shade(x, 0, 2, S, 0.72); p.shade(x + 3, 0, 1, S, 1.15); } for (let i = 0; i < 9; i++) p.shade((p.r() * S) | 0, 0, 2, (p.r() * 30) | 0, 0.75); },
  warehouseWin: (p) => { PAINT.corrugated(p); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) p.pane(6 + i * 13, 24 + j * 13, 11, 11, [0.3, 0.38, 0.38], g(0.25)); },
  shopA: (p) => shop(p, g(0.16), [0.35, 0.4, 0.45]),
  shopB: (p) => { shop(p, g(0.85), [0.35, 0.42, 0.45]); p.rect(26, 0, 13, 44, g(0.85)); p.pane(28, 3, 9, 38, [0.3, 0.36, 0.4], g(0.8), 0.5, 0); },
  shopC: (p) => { shop(p, [0.45, 0.22, 0.14], [0.4, 0.36, 0.3]); },
  lobby: (p) => { p.fill([0.3, 0.28, 0.3]); p.noise(0.05); p.pane(4, 2, 26, 50, [0.4, 0.38, 0.34], [0.7, 0.6, 0.4], 0.5, 1); p.pane(34, 2, 26, 50, [0.4, 0.38, 0.34], [0.7, 0.6, 0.4], 0.5, 1); },
  garage: (p) => { p.fill(g(0.8)); p.noise(0.05, 0.05); for (let y = 0; y < S; y += 8) { p.shade(0, y, S, 1, 0.6); p.shade(0, y + 1, S, 1, 1.1); } },
  door: (p) => { p.fill(g(0.86)); p.noise(0.04); p.rect(18, 0, 28, 46, g(0.98)); p.rect(21, 0, 22, 43, [0.4, 0.24, 0.16]); p.rect(24, 24, 7, 14, [0.32, 0.18, 0.12]); p.rect(33, 24, 7, 14, [0.32, 0.18, 0.12]); p.rect(24, 5, 7, 14, [0.32, 0.18, 0.12]); p.rect(33, 5, 7, 14, [0.32, 0.18, 0.12]); p.rect(38, 21, 2, 2, [0.9, 0.75, 0.3]); },
  siding: (p) => { p.fill(g(0.9)); p.noise(0.04); for (let y = 0; y < S; y += 6) p.shade(0, y, S, 1, 0.72); },
  houseWin: (p) => { PAINT.siding(p); p.pane(16, 18, 32, 28, [0.2, 0.3, 0.4], g(1), 1, 3); p.rect(31, 18, 2, 28, g(1)); p.rect(16, 31, 32, 2, g(1)); p.rect(8, 16, 5, 32, [0.25, 0.35, 0.42]); p.rect(51, 16, 5, 32, [0.25, 0.35, 0.42]); },
  wood: (p) => { p.fill([0.52, 0.34, 0.2]); p.noise(0.12, 0.12); for (let x = 0; x < S; x += 16) p.shade(x, 0, 1, S, 0.55); },
  planks: (p) => { p.fill([0.58, 0.45, 0.33]); p.noise(0.12, 0.14); for (let y = 0; y < S; y += 8) { p.shade(0, y, S, 1, 0.5); p.shade(0, y + 1, S, 6, 0.88 + p.r() * 0.25); } },
  metal: (p) => { p.fill(g(0.6)); p.noise(0.06, 0.08); },
  bark: (p) => { p.fill([0.42, 0.3, 0.22]); p.noise(0.25); for (let x = 0; x < S; x += 5) p.shade(x, 0, 1, S, 0.65); },
  leaves: (p) => { p.fill([0.24, 0.42, 0.15]); p.noise(0.5, 0.5); for (let i = 0; i < 160; i++) p.shade((p.r() * S) | 0, (p.r() * S) | 0, 3, 2, p.r() < 0.45 ? 1.45 : 0.62); },
  palm: (p) => { p.fill([0.26, 0.46, 0.17]); p.noise(0.2); for (let y = 0; y < S; y += 4) p.shade(0, y, S, 1, 0.6); p.shade(30, 0, 4, S, 1.35); },
  hedge: (p) => { PAINT.leaves(p); },
  container: (p) => { p.fill(g(0.8)); p.noise(0.06, 0.12); for (let x = 0; x < S; x += 8) { p.shade(x, 0, 3, S, 0.74); p.shade(x + 4, 0, 1, S, 1.12); } p.shade(0, 0, S, 3, 0.6); p.shade(0, 61, S, 3, 0.7); },
  neon: (p) => p.fill(g(1)),
  darkglass: (p) => { p.fill([0.05, 0.07, 0.1]); for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) if ((i + j) % 40 < 7) p.set(i, j, [0.1, 0.13, 0.17]); },
  pool: (p) => { p.fill([0.2, 0.66, 0.74]); for (let i = 0; i < 60; i++) p.shade((p.r() * S) | 0, (p.r() * S) | 0, 5, 1, 1.25); },
  hazard: (p) => { for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) p.set(x, y, (x + y) % 32 < 16 ? [0.95, 0.72, 0.08] : [0.1, 0.1, 0.11]); p.noise(0.08, 0.1); },
  tiles: (p) => { for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) p.set(x, y, ((x >> 4) + (y >> 4)) % 2 ? [0.86, 0.82, 0.76] : [0.34, 0.5, 0.52]); p.noise(0.05, 0.06); for (let k = 0; k < S; k += 16) { p.shade(k, 0, 1, S, 0.8); p.shade(0, k, S, 1, 0.8); } },
};

function brick(p: Px, c: RGB): void {
  p.fill([0.62, 0.56, 0.5]);
  for (let j = 0; j < 16; j++)
    for (let i = -1; i < 8; i++) {
      const k = 0.75 + p.r() * 0.45;
      p.rect(i * 8 + (j % 2) * 4, j * 4, 7, 3, [c[0] * k, c[1] * k, c[2] * k]);
    }
  p.noise(0.08);
}
function glass(p: Px, c: RGB, f: RGB, cols: number): void {
  p.fill(f);
  const w = Math.floor(S / cols);
  for (let i = 0; i < cols; i++) p.pane(i * w + 1, 10, w - 2, 52, c, f, 1, 0);
  p.rect(0, 0, S, 9, [c[0] * 0.55, c[1] * 0.55, c[2] * 0.6]);
  p.shade(0, 9, S, 1, 1.2);
}
function shop(p: Px, frame: RGB, c: RGB): void {
  p.fill(frame);
  p.noise(0.05);
  p.pane(3, 8, 58, 36, c, frame, 0.5, 0);
  // goods on display, silhouetted against the lit interior
  for (let i = 0; i < 7; i++) {
    const x = 5 + i * 8, h = 4 + ((p.r() * 13) | 0);
    for (let y = 8; y < 8 + h; y++) for (let k = 0; k < 5; k++) p.set(x + k, y, [0.2 + p.r() * 0.35, 0.12 + p.r() * 0.2, 0.15 + p.r() * 0.2], 0.5);
  }
  p.rect(31, 8, 2, 36, frame);
  p.rect(0, 46, S, 18, frame);
  p.shade(0, 45, S, 1, 1.4);
}

export function buildTiles(aniso: number): THREE.DataArrayTexture {
  const n = NAMES.length;
  const data = new Uint8Array(S * S * 4 * n);
  NAMES.forEach((name, l) => {
    const p = new Px(rng(l * 977 + 13));
    PAINT[name](p);
    for (let i = 0; i < S * S; i++) {
      const o = (l * S * S + i) * 4;
      for (let c = 0; c < 3; c++) data[o + c] = Math.max(0, Math.min(255, p.rgb[i * 3 + c] * 255));
      data[o + 3] = p.m[i] * 255;
    }
  });
  const t = new THREE.DataArrayTexture(data, S, S, n);
  t.format = THREE.RGBAFormat;
  t.type = THREE.UnsignedByteType;
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
}
