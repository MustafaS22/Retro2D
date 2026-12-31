import * as THREE from 'three';
import { Geo, W, hex, type Col } from './geo';
import { T } from './tiles';
import { rng } from './util';

const DARK = hex(0x2b2d36), STEEL = hex(0x9aa0aa), RED = hex(0xc8262c);

function blob(g: Geo, x: number, y: number, z: number, r: number, l: number, c: Col, seed: number, sy = 0.8): void {
  const ico = new THREE.IcosahedronGeometry(1, 1);
  const p = ico.getAttribute('position');
  const v = (i: number): [number, number, number] => {
    const a = p.getX(i), b = p.getY(i), d = p.getZ(i);
    const k = r * (0.84 + 0.3 * Math.abs(Math.sin(a * 5.1 + b * 7.3 + d * 3.7 + seed)));
    return [x + a * k, y + b * k * sy, z + d * k];
  };
  for (let i = 0; i < p.count; i += 3) {
    const lum = 0.72 + 0.4 * Math.max(0, p.getY(i) * 0.6 + 0.4);
    g.tri(v(i), v(i + 1), v(i + 2), l, [c[0] * lum, c[1] * lum, c[2] * lum], 0.35);
  }
}

function palm(seed: number, h: number): Geo {
  const g = new Geo(), r = rng(seed);
  const lx = (r() - 0.5) * 2.2, lz = (r() - 0.5) * 1.4;
  let px = 0, pz = 0;
  const seg = 6;
  for (let i = 0; i < seg; i++) {
    const t1 = (i + 1) / seg, nx = lx * t1 * t1, nz = lz * t1 * t1;
    g.beam([px, (i / seg) * h, pz], [nx, t1 * h, nz], 0.2 - 0.07 * (i / seg), T.bark, hex(0xd8b890), 0.2 - 0.07 * t1);
    px = nx; pz = nz;
  }
  for (let k = 0; k < 4; k++) blob(g, px + Math.sin(k * 1.6) * 0.22, h - 0.12, pz + Math.cos(k * 1.6) * 0.22, 0.17, T.bark, hex(0x9a6a38), k);
  const n = 13;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2 + r() * 0.3, up = 0.55 + (k % 3) * 0.32 - 0.1, len = 3.1 + r() * 0.9;
    const dx = Math.sin(a), dz = Math.cos(a), sx = dz, sz = -dx;
    let x = 0, y = 0, sl = up;
    const N = 5;
    for (let i = 0; i < N; i++) {
      const st = len / N, x2 = x + st * Math.cos(sl), y2 = y + st * Math.sin(sl);
      const w0 = 0.5 * Math.sin(Math.min(1, (i + 0.35) / N * 1.25) * Math.PI * 0.86), w1 = i === N - 1 ? 0.03 : 0.5 * Math.sin(Math.min(1, (i + 1.35) / N * 1.25) * Math.PI * 0.86);
      const P = (d: number, yy: number, w: number, s: number): [number, number, number] => [px + dx * d + sx * w * s, h + yy - w * 0.55 * Math.abs(s), pz + dz * d + sz * w * s];
      const c = k % 2 ? hex(0xf2ffd8) : hex(0xc4e8a0);
      g.e = (i + 1) * 0.8;
      g.quad(P(x, y, w0, 0), P(x, y, w0, 1), P(x2, y2, w1, 1), P(x2, y2, w1, 0), T.palm, c, 0.5, i / N * 2, 0, (i + 1) / N * 2);
      g.quad(P(x, y, w0, -1), P(x, y, w0, 0), P(x2, y2, w1, 0), P(x2, y2, w1, -1), T.palm, c, 0, i / N * 2, 0.5, (i + 1) / N * 2);
      g.e = 0;
      x = x2; y = y2; sl -= 0.42;
    }
  }
  return g;
}

function tree(seed: number, c: Col, leaf = T.leaves): Geo {
  const g = new Geo();
  g.beam([0, 0, 0], [0.1, 2.6, 0], 0.19, T.bark, W, 0.13);
  g.beam([0.1, 2.3, 0], [1, 3.6, 0.4], 0.09, T.bark, W);
  g.beam([0.1, 2.3, 0], [-0.9, 3.7, -0.3], 0.09, T.bark, W);
  g.e = 0.7;
  blob(g, 0, 4.7, 0, 1.75, leaf, c, seed);
  blob(g, 1.3, 3.9, 0.5, 1.25, leaf, c, seed + 1);
  blob(g, -1.2, 4.0, -0.4, 1.3, leaf, c, seed + 2);
  blob(g, 0.2, 3.9, -1.3, 1.15, leaf, c, seed + 3);
  blob(g, -0.2, 4.0, 1.3, 1.15, leaf, c, seed + 4);
  g.e = 0;
  return g;
}

const mk = (f: (g: Geo) => void): Geo => {
  const g = new Geo();
  f(g);
  return g;
};

export type PropName = 'palmA' | 'palmB' | 'palmC' | 'treeA' | 'treeB' | 'treeC' | 'bush' | 'lamp' | 'lamp2' | 'signal' | 'hydrant' | 'bin' | 'bench' | 'meter' | 'news' | 'umbrella' | 'lounger' | 'bollard' | 'cone' | 'barrier' | 'dumpster' | 'planter' | 'busstop' | 'mailbox' | 'table' | 'crate';

export interface PropDef { geo: () => Geo; r?: number; solid?: [number, number, number]; brk?: boolean; sway?: boolean; debris?: number; h?: number }

/** r = breakable radius, solid = half-extents + height of a hard collider */
export const PROPS: Record<PropName, PropDef> = {
  palmA: { geo: () => palm(1, 9.5), solid: [0.22, 0.22, 8], sway: true },
  palmB: { geo: () => palm(5, 11.5), solid: [0.22, 0.22, 8], sway: true },
  palmC: { geo: () => palm(9, 7.4), solid: [0.22, 0.22, 7], sway: true },
  treeA: { geo: () => tree(2, hex(0xd6f0a8)), solid: [0.24, 0.24, 4], sway: true },
  treeB: { geo: () => tree(12, hex(0xa8dc98)), solid: [0.24, 0.24, 4], sway: true },
  // jacaranda / bougainvillea: colour accents that keep streets from reading all green
  treeC: { geo: () => tree(22, [0.5, 0.2, 0.72], T.sand), solid: [0.24, 0.24, 4], sway: true },
  bush: { geo: () => mk((g) => { blob(g, 0, 0.45, 0, 0.75, T.hedge, W, 3); blob(g, 0.6, 0.35, 0.2, 0.5, T.hedge, hex(0xd0ffb0), 5); }), sway: true },
  lamp: {
    r: 0.3, brk: true, debris: 0x9aa0aa, h: 8, geo: () => mk((g) => {
      g.cyl(0, 0, 0, 0.7, 0.2, 0.16, 8, T.metal, DARK);
      g.cyl(0, 0, 0.7, 7.6, 0.09, 0.07, 6, T.metal, DARK);
      g.beam([0, 7.5, 0], [0, 8.1, 1], 0.05, T.metal, DARK);
      g.beam([0, 8.1, 1], [0, 8.15, 2.4], 0.05, T.metal, DARK);
      g.box(-0.2, 8.05, 1.9, 0.2, 8.22, 2.9, { side: T.metal, c: DARK });
      g.box(-0.14, 8.0, 2.0, 0.14, 8.06, 2.8, { side: T.neon, c: hex(0xffd9a0) });
    }),
  },
  lamp2: {
    r: 0.3, brk: true, debris: 0x9aa0aa, h: 4, geo: () => mk((g) => {
      g.cyl(0, 0, 0, 0.5, 0.17, 0.1, 8, T.metal, hex(0x2f5a58));
      g.cyl(0, 0, 0.5, 3.6, 0.06, 0.05, 6, T.metal, hex(0x2f5a58));
      for (const x of [-0.55, 0.55]) {
        g.beam([0, 3.4, 0], [x, 3.6, 0], 0.035, T.metal, hex(0x2f5a58));
        blob(g, x, 3.85, 0, 0.21, T.neon, hex(0xffe2b8), 1, 1);
      }
      blob(g, 0, 4.0, 0, 0.23, T.neon, hex(0xffe2b8), 1, 1);
    }),
  },
  signal: {
    solid: [0.16, 0.16, 6], geo: () => mk((g) => {
      g.cyl(0, 0, 0, 6.2, 0.13, 0.1, 6, T.metal, DARK);
      g.beam([0, 6, 0], [0, 6.2, 7.6], 0.07, T.metal, DARK);
      for (const z of [3.9, 7.4]) g.box(-0.16, 5.35, z - 0.18, 0.16, 6.4, z + 0.18, { side: T.metal, c: hex(0x15161b) });
      g.box(-0.13, 2.4, 0.12, 0.13, 3.1, 0.4, { side: T.metal, c: hex(0x15161b) });
    }),
  },
  hydrant: { r: 0.3, brk: true, debris: 0xc8262c, h: 0.9, geo: () => mk((g) => { g.cyl(0, 0, 0, 0.62, 0.15, 0.13, 8, T.metal, RED); g.cyl(0, 0, 0.62, 0.82, 0.17, 0.05, 8, T.metal, RED); g.box(-0.24, 0.38, -0.07, 0.24, 0.52, 0.07, { side: T.metal, c: hex(0xe8b020) }); }) },
  bin: { r: 0.35, brk: true, debris: 0x3a5a48, h: 1, geo: () => mk((g) => { g.cyl(0, 0, 0, 0.9, 0.26, 0.3, 8, T.metal, hex(0x3a6a50)); g.cyl(0, 0, 0.9, 1.05, 0.32, 0.2, 8, T.metal, DARK); }) },
  bench: { r: 0.7, brk: true, debris: 0x8a5a34, h: 0.9, geo: () => mk((g) => { for (const x of [-0.8, 0.8]) g.box(x - 0.05, 0, -0.25, x + 0.05, 0.45, 0.25, { side: T.metal, c: DARK }); for (const z of [-0.18, 0, 0.18]) g.box(-1, 0.45, z - 0.07, 1, 0.51, z + 0.07, { side: T.wood }); for (const y of [0.65, 0.84]) g.box(-1, y, -0.3, 1, y + 0.13, -0.25, { side: T.wood }); }) },
  meter: { r: 0.2, brk: true, debris: 0x9aa0aa, h: 1.4, geo: () => mk((g) => { g.cyl(0, 0, 0, 1.05, 0.04, 0.04, 5, T.metal, STEEL); g.box(-0.1, 1.05, -0.08, 0.1, 1.4, 0.08, { side: T.metal, c: hex(0x556070) }); }) },
  news: { r: 0.35, brk: true, debris: 0x2a62c8, h: 1.1, geo: () => mk((g) => { g.box(-0.25, 0.25, -0.2, 0.25, 1.1, 0.2, { side: T.metal, c: hex(0x2a62c8) }); g.box(-0.05, 0, -0.05, 0.05, 0.25, 0.05, { side: T.metal, c: DARK }); g.box(-0.19, 0.55, 0.2, 0.19, 1.0, 0.22, { side: T.darkglass }); g.box(0.4, 0.25, -0.2, 0.9, 1.1, 0.2, { side: T.metal, c: hex(0xe04a2a) }); g.box(0.6, 0, -0.05, 0.7, 0.25, 0.05, { side: T.metal, c: DARK }); g.box(0.46, 0.55, 0.2, 0.84, 1.0, 0.22, { side: T.darkglass }); }) },
  umbrella: {
    r: 0.25, brk: true, debris: 0xffffff, h: 2.4, geo: () => mk((g) => {
      g.cyl(0, 0, 0, 2.3, 0.03, 0.03, 4, T.white, W);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * 6.2832, b = ((i + 1) / 8) * 6.2832;
        g.tri([Math.sin(a) * 1.4, 1.95, Math.cos(a) * 1.4], [Math.sin(b) * 1.4, 1.95, Math.cos(b) * 1.4], [0, 2.45, 0], T.white, i % 2 ? hex(0xf23c78) : W);
        g.tri([Math.sin(b) * 1.4, 1.94, Math.cos(b) * 1.4], [Math.sin(a) * 1.4, 1.94, Math.cos(a) * 1.4], [0, 2.4, 0], T.white, i % 2 ? hex(0xb02858) : hex(0xb0b0b0));
      }
    }),
  },
  lounger: { r: 0.6, brk: true, debris: 0xffffff, h: 0.5, geo: () => mk((g) => { g.box(-0.32, 0.25, -0.9, 0.32, 0.33, 0.4, { side: T.white, c: hex(0x38c4c0) }); g.beam([0, 0.3, 0.4], [0, 0.75, 0.95], 0.04, T.white, W); g.quad([-0.32, 0.33, 0.4], [-0.32, 0.8, 1], [0.32, 0.8, 1], [0.32, 0.33, 0.4], T.white, hex(0x38c4c0)); g.quad([0.32, 0.33, 0.4], [0.32, 0.8, 1], [-0.32, 0.8, 1], [-0.32, 0.33, 0.4], T.white, hex(0x38c4c0)); for (const z of [-0.8, 0.3]) g.box(-0.3, 0, z - 0.03, 0.3, 0.26, z + 0.03, { side: T.white }); }) },
  bollard: { solid: [0.14, 0.14, 0.9], geo: () => mk((g) => { g.cyl(0, 0, 0, 0.85, 0.12, 0.12, 6, T.metal, DARK); g.cyl(0, 0, 0.7, 0.78, 0.13, 0.13, 6, T.neon, hex(0xffc060)); }) },
  cone: { r: 0.25, brk: true, debris: 0xff6a1a, h: 0.7, geo: () => mk((g) => { g.box(-0.2, 0, -0.2, 0.2, 0.05, 0.2, { side: T.white, c: hex(0xff5a10) }); g.cyl(0, 0, 0.05, 0.35, 0.15, 0.09, 8, T.white, hex(0xff5a10)); g.cyl(0, 0, 0.35, 0.5, 0.09, 0.06, 8, T.white, W); g.cyl(0, 0, 0.5, 0.7, 0.06, 0.03, 8, T.white, hex(0xff5a10)); }) },
  barrier: { solid: [1, 0.3, 0.9], geo: () => mk((g) => { g.box(-1, 0, -0.3, 1, 0.3, 0.3, { side: T.concrete }); g.box(-1, 0.3, -0.13, 1, 0.9, 0.13, { side: T.concrete }); }) },
  dumpster: { solid: [1.1, 0.7, 1.4], geo: () => mk((g) => { g.box(-1.1, 0.15, -0.7, 1.1, 1.3, 0.7, { side: T.container, c: hex(0x2f7a52) }); g.box(-1.12, 1.3, -0.72, 1.12, 1.4, 0.72, { side: T.metal, c: DARK }); }) },
  planter: { solid: [0.8, 0.8, 0.7], sway: true, geo: () => mk((g) => { g.box(-0.8, 0, -0.8, 0.8, 0.6, 0.8, { side: T.concrete, top: T.dirt }); blob(g, 0, 0.95, 0, 0.75, T.leaves, [1.6, 0.8, 1.1], 7); }) },
  busstop: { solid: [1.9, 0.12, 2.5], geo: () => mk((g) => { for (const x of [-1.9, 1.9]) for (const z of [-0.1, 1.2]) g.box(x - 0.04, 0, z - 0.04, x + 0.04, 2.5, z + 0.04, { side: T.metal, c: DARK }); g.box(-2.1, 2.5, -0.3, 2.1, 2.62, 1.4, { side: T.metal, c: DARK }); g.box(-1.9, 0.3, -0.12, 1.2, 2.4, -0.08, { side: T.darkglass }); g.box(1.3, 0.3, -0.15, 1.95, 2.3, 1.1, { side: T.neon, c: hex(0x3a7ab0) }); g.box(-1.5, 0.45, 0, 1, 0.52, 0.4, { side: T.wood }); }) },
  mailbox: { r: 0.3, brk: true, debris: 0x2a52a8, h: 1.2, geo: () => mk((g) => { g.box(-0.25, 0.2, -0.22, 0.25, 1.0, 0.22, { side: T.metal, c: hex(0x2a52b8) }); g.cyl(0, 0, 1.0, 1.2, 0.3, 0.12, 8, T.metal, hex(0x2a52b8)); }) },
  table: { r: 0.6, brk: true, debris: 0xffffff, h: 0.8, geo: () => mk((g) => { g.cyl(0, 0, 0, 0.72, 0.04, 0.04, 5, T.metal, DARK); g.cyl(0, 0, 0.72, 0.77, 0.45, 0.45, 10, T.white, W); for (const a of [0.6, 2.7, 4.6]) { const x = Math.sin(a) * 0.85, z = Math.cos(a) * 0.85; g.box(x - 0.2, 0.4, z - 0.2, x + 0.2, 0.46, z + 0.2, { side: T.white, c: hex(0x40b8b0) }); g.box(x - 0.18, 0, z - 0.18, x + 0.18, 0.4, z + 0.18, { side: T.metal, c: DARK }); } }) },
  crate: { r: 0.6, brk: true, debris: 0x8a5a34, h: 1, geo: () => mk((g) => g.box(-0.5, 0, -0.5, 0.5, 1, 0.5, { side: T.wood, m: 1.5 })) },
};
