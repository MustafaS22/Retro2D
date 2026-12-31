import * as THREE from 'three';
import type { City } from './city';
import type { FX } from './fx';
import { Geo, W, hex, type Col } from './geo';
import { U, worldMat } from './mats';
import { PROPS } from './props';
import { T } from './tiles';
import { clamp, damp, lerp, rand } from './util';

type V3 = [number, number, number];
const DARK = hex(0x16171c), TYRE = hex(0x1a1a1e), CHROME = hex(0xc8ccd4);

export type CarType = 'sedan' | 'sports' | 'muscle' | 'suv' | 'van' | 'truck' | 'taxi' | 'police' | 'hatch' | 'super';

export interface Spec {
  name: string;
  /** half width, belt height, roof height, ground clearance */
  w: number; belt: number; roof: number; clr: number;
  /** z of rear bumper / front bumper, wheel centres, wheel radius */
  z0: number; z1: number; wr: number; wf: number; r: number;
  /** cabin base z0,z1 and roof z0,z1 */
  cab: [number, number, number, number]; tuck: number;
  /** hood / tail height at bumper */
  hood: number; tail: number;
  top: number; acc: number; grip: number; mass: number; hp: number; value: number;
}
export const SPEC: Record<CarType, Spec> = {
  sedan: { name: 'Marlowe', w: 0.94, belt: 0.92, roof: 1.44, clr: 0.24, z0: -2.35, z1: 2.35, wr: -1.4, wf: 1.42, r: 0.34, cab: [-1.75, 1.05, -1.05, 0.3], tuck: 0.2, hood: 0.8, tail: 0.88, top: 41, acc: 11, grip: 9, mass: 1.3, hp: 900, value: 900 },
  hatch: { name: 'Pixie', w: 0.86, belt: 0.93, roof: 1.5, clr: 0.24, z0: -1.9, z1: 1.95, wr: -1.18, wf: 1.2, r: 0.32, cab: [-1.85, 0.95, -1.55, 0.25], tuck: 0.16, hood: 0.82, tail: 0.9, top: 37, acc: 10.5, grip: 10, mass: 1, hp: 750, value: 500 },
  sports: { name: 'Banshee R', w: 0.97, belt: 0.78, roof: 1.2, clr: 0.17, z0: -2.15, z1: 2.3, wr: -1.32, wf: 1.42, r: 0.35, cab: [-1.35, 0.75, -0.75, -0.05], tuck: 0.24, hood: 0.6, tail: 0.8, top: 56, acc: 17, grip: 11, mass: 1.2, hp: 850, value: 3200 },
  super: { name: 'Venom GT', w: 1.02, belt: 0.72, roof: 1.1, clr: 0.14, z0: -2.2, z1: 2.35, wr: -1.35, wf: 1.45, r: 0.36, cab: [-1.5, 1.1, -0.55, 0.15], tuck: 0.3, hood: 0.5, tail: 0.84, top: 66, acc: 21, grip: 12.5, mass: 1.2, hp: 850, value: 6500 },
  muscle: { name: 'Stallion 71', w: 0.98, belt: 0.88, roof: 1.33, clr: 0.22, z0: -2.45, z1: 2.55, wr: -1.42, wf: 1.62, r: 0.36, cab: [-1.65, 0.55, -0.9, -0.15], tuck: 0.2, hood: 0.8, tail: 0.86, top: 50, acc: 16, grip: 7.6, mass: 1.5, hp: 1000, value: 2200 },
  suv: { name: 'Patron', w: 1.02, belt: 1.12, roof: 1.84, clr: 0.36, z0: -2.35, z1: 2.4, wr: -1.42, wf: 1.48, r: 0.42, cab: [-2.25, 1.15, -2.0, 0.55], tuck: 0.14, hood: 1.04, tail: 1.1, top: 42, acc: 11.5, grip: 8.5, mass: 2, hp: 1300, value: 1700 },
  van: { name: 'Hauler', w: 1.02, belt: 1.15, roof: 2.15, clr: 0.32, z0: -2.6, z1: 2.5, wr: -1.6, wf: 1.6, r: 0.38, cab: [-2.55, 1.95, -2.5, 1.2], tuck: 0.08, hood: 1.0, tail: 1.15, top: 35, acc: 8.5, grip: 7.5, mass: 2.3, hp: 1200, value: 800 },
  truck: { name: 'Mule', w: 1.18, belt: 1.3, roof: 2.3, clr: 0.45, z0: -3.7, z1: 3.3, wr: -2.2, wf: 2.2, r: 0.5, cab: [1.2, 2.9, 1.3, 2.4], tuck: 0.08, hood: 1.25, tail: 1.0, top: 30, acc: 7, grip: 7, mass: 4, hp: 2000, value: 1100 },
  taxi: { name: 'Sunny Cab', w: 0.94, belt: 0.94, roof: 1.48, clr: 0.24, z0: -2.45, z1: 2.4, wr: -1.45, wf: 1.45, r: 0.34, cab: [-1.75, 1.05, -1.1, 0.35], tuck: 0.18, hood: 0.82, tail: 0.9, top: 41, acc: 11, grip: 9, mass: 1.4, hp: 1000, value: 700 },
  police: { name: 'VCPD Interceptor', w: 0.96, belt: 0.94, roof: 1.47, clr: 0.24, z0: -2.45, z1: 2.45, wr: -1.45, wf: 1.48, r: 0.36, cab: [-1.75, 1.05, -1.1, 0.35], tuck: 0.18, hood: 0.82, tail: 0.9, top: 52, acc: 15.5, grip: 10.5, mass: 1.6, hp: 1100, value: 0 },
};
export const PAINTS = [0xe8e8ea, 0x1c1e24, 0x8a8f98, 0xc81e2a, 0x1f4fae, 0x18a0a8, 0xf26a1b, 0xf2c21a, 0x2f8a4a, 0xf07aa8, 0x6a2fa0, 0xb8d8e8, 0x7a1f2a].map(hex);

/** planar polygon wound so its normal agrees with the hint direction */
function face(g: Geo, pts: V3[], hint: V3, l: number, c: Col, uv = 0.25): void {
  const a = pts[0];
  let nx = 0, ny = 0, nz = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const b = pts[i], d = pts[i + 1], ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    nx += uy * vz - uz * vy; ny += uz * vx - ux * vz; nz += ux * vy - uy * vx;
  }
  if (nx * hint[0] + ny * hint[1] + nz * hint[2] < 0) { pts = [...pts].reverse(); nx = -nx; ny = -ny; nz = -nz; }
  const q = Math.hypot(nx, ny, nz) || 1, n: V3 = [nx / q, ny / q, nz / q];
  const f = (p: V3): [number, number] => (Math.abs(n[1]) > 0.7 ? [p[0] * uv, p[2] * uv] : Math.abs(n[0]) > 0.7 ? [p[2] * uv, p[1] * uv] : [p[0] * uv, p[1] * uv]);
  const i0 = g.p.length / 3;
  for (const p of pts) { const [u, v] = f(p); g.vert(p, n, u, v, c, l); }
  if (pts.length <= 4) for (let i = 1; i < pts.length - 1; i++) g.idx.push(i0, i0 + i, i0 + i + 1);
  else {
    const flat = pts.map((p) => (Math.abs(n[0]) > 0.7 ? new THREE.Vector2(p[2] * -Math.sign(n[0]), p[1]) : new THREE.Vector2(p[0], p[1])));
    for (const t of THREE.ShapeUtils.triangulateShape(flat, [])) {
      const [p, r, s] = t, A = pts[p], B = pts[r], C = pts[s];
      const cx = (B[1] - A[1]) * (C[2] - A[2]) - (B[2] - A[2]) * (C[1] - A[1]);
      if (cx * n[0] >= 0) g.idx.push(i0 + p, i0 + r, i0 + s);
      else g.idx.push(i0 + p, i0 + s, i0 + r);
    }
  }
}

export function body(type: CarType): THREE.BufferGeometry {
  const s = SPEC[type], g = new Geo(), P = 1;
  const { w, belt, clr, z0, z1, r } = s, ar = r + 0.07, by = r;
  g.e = P;
  // side outline: rear bumper up over the deck to the nose, then back along the sill with two wheel arches
  const cz0 = Math.max(s.cab[0], z0 + 0.1), cz1 = Math.min(s.cab[1], z1 - 0.1);
  const top: [number, number][] = [[z0, clr + 0.12], [z0 - 0.02, s.tail - 0.14], [z0 + 0.12, s.tail], [cz0, belt], [cz1, belt - 0.02], [lerp(cz1, z1, 0.6), lerp(belt, s.hood, 0.55)], [z1 - 0.16, s.hood], [z1, s.hood - 0.16], [z1 + 0.02, clr + 0.12]];
  const arch = (c: number): [number, number][] => Array.from({ length: 9 }, (_, i) => { const a = (i / 8) * Math.PI; return [c + Math.cos(a) * ar, Math.max(clr, by + Math.sin(a) * ar)]; });
  const bottom: [number, number][] = [[z1 - 0.12, clr], [s.wf + ar + 0.01, clr], ...arch(s.wf), [s.wf - ar - 0.01, clr], [s.wr + ar + 0.01, clr], ...arch(s.wr), [s.wr - ar - 0.01, clr], [z0 + 0.12, clr]];
  const bv = 0.08, wide = (z: number): number => w - 0.09 * Math.pow(Math.abs(z) / Math.max(z1, -z0), 5);
  const inset = (p: [number, number], i: number): [number, number] => (i > 0 && i < top.length - 1 ? [p[0] * 0.985, p[1] - bv] : p);
  for (const sx of [-1, 1]) {
    const pts: V3[] = [...top.map((p, i) => inset(p, i)), ...bottom].map(([z, y]) => [sx * wide(z), y, z]);
    face(g, pts, [sx, 0, 0], T.white, W);
    for (let i = 0; i < top.length - 1; i++) {
      const a = top[i], b = top[i + 1], ia = inset(a, i), ib = inset(b, i + 1);
      const ea = i === 0 ? 0 : bv, eb = i + 1 === top.length - 1 ? 0 : bv;
      face(g, [[sx * wide(ia[0]), ia[1], ia[0]], [sx * wide(ib[0]), ib[1], ib[0]], [sx * (wide(b[0]) - eb), b[1], b[0]], [sx * (wide(a[0]) - ea), a[1], a[0]]], [sx, 1, 0], T.white, [0.92, 0.92, 0.92]);
    }
  }
  for (let i = 0; i < top.length - 1; i++) {
    const a = top[i], b = top[i + 1], ea = i === 0 ? 0 : bv, eb = i + 1 === top.length - 1 ? 0 : bv;
    const wa = wide(a[0]) - ea, wb = wide(b[0]) - eb;
    face(g, [[-wa, a[1], a[0]], [wa, a[1], a[0]], [wb, b[1], b[0]], [-wb, b[1], b[0]]], [0, i < 2 ? 0.2 : 1, i < 2 ? -1 : i > 6 ? 1 : 0], T.white, W);
  }
  g.e = 0;
  // underside and dark arch liners
  g.box(-w + 0.12, clr + 0.02, z0 + 0.15, w - 0.12, belt - 0.12, z1 - 0.15, { side: T.metal, c: DARK });
  // cabin
  const roofCab = (cab: [number, number, number, number], rh: number, tk: number, paintRoof: boolean): void => {
    const [a, b, c, d] = cab, wb = w - 0.1, wt = w - 0.1 - tk, y0 = belt - 0.03;
    const B: V3[] = [[-wb, y0, a], [wb, y0, a], [wb, y0, b], [-wb, y0, b]], R: V3[] = [[-wt, rh, c], [wt, rh, c], [wt, rh, d], [-wt, rh, d]];
    const gl = hex(0xbfd8e8);
    face(g, [B[2], B[3], R[3], R[2]], [0, 0.5, 1], T.darkglass, gl);
    face(g, [B[0], B[1], R[1], R[0]], [0, 0.5, -1], T.darkglass, gl);
    face(g, [B[1], B[2], R[2], R[1]], [1, 0.2, 0], T.darkglass, gl);
    face(g, [B[3], B[0], R[0], R[3]], [-1, 0.2, 0], T.darkglass, gl);
    g.e = paintRoof ? P : 0;
    const pc = paintRoof ? W : DARK;
    const k = 0.045;
    for (let i = 0; i < 4; i++) g.beam(B[i], R[i], k, T.white, pc);
    for (const sx of [-1, 1]) { const m = lerp(c, d, 0.42); g.beam([sx * wb, y0, lerp(a, b, 0.45)], [sx * wt, rh, m], k * 0.9, T.white, pc); }
    g.box(-wt - 0.03, rh - 0.03, c - 0.04, wt + 0.03, rh + 0.035, d + 0.04, { side: T.white, c: pc });
    g.e = 0;
  };
  if (type === 'van') {
    roofCab([0.6, s.cab[1], 0.7, s.cab[3]], s.roof, s.tuck, true);
    g.e = P;
    g.box(-w + 0.06, belt - 0.05, z0 + 0.06, w - 0.06, s.roof + 0.05, 0.75, { side: T.white });
    g.e = 0;
    for (const sx of [-1, 1]) g.box(sx > 0 ? w - 0.06 : -w + 0.03, 1.3, -2.2, sx > 0 ? w - 0.03 : -w + 0.06, 1.5, 0.4, { side: T.white, c: hex(0xe85a20) });
    g.box(-0.02, clr + 0.2, z0 - 0.03, 0.02, s.roof, z0 + 0.07, { side: T.white, c: DARK });
  } else if (type === 'truck') {
    roofCab(s.cab, s.roof, s.tuck, true);
    g.box(-w, 1.05, z0 + 0.02, w, 3.1, 1.05, { side: T.corrugated, c: hex(0xe8e4d8), m: 3 });
    g.box(-w - 0.01, 1.9, z0 + 0.3, w + 0.01, 2.45, 0.8, { side: T.white, c: hex(0xd8342a) });
    for (const sx of [-1, 1]) g.cyl(sx * 0.9, 1.15, 1.2, 3.2, 0.06, 0.06, 6, T.metal, CHROME);
  } else roofCab(s.cab, s.roof, s.tuck, true);
  // lamps, grille, bumpers, plates
  const ly = s.hood - 0.24, lh = type === 'super' || type === 'sports' ? 0.07 : 0.12;
  for (const sx of [-1, 1]) {
    const x = sx * (w - 0.27);
    g.e = 2;
    g.box(x - 0.17, ly - lh, z1 - 0.04, x + 0.17, ly + lh * 0.6, z1 + 0.035, { side: T.white, c: hex(0xe8ecf0) });
    g.e = 3;
    const ty = s.tail - 0.26;
    g.box(x - 0.2, ty - lh, z0 - 0.04, x + 0.2, ty + lh * 0.7, z0 + 0.05, { side: T.white, c: hex(0x9a1218) });
    g.e = 0;
    // mirrors, handles, exhaust, door line
    g.e = P;
    const mz = s.cab[1] - 0.35;
    g.box(sx > 0 ? w - 0.02 : -w - 0.17, belt, mz - 0.07, sx > 0 ? w + 0.17 : -w + 0.02, belt + 0.14, mz + 0.05, { side: T.white });
    g.e = 0;
    const dz = lerp(s.cab[0], s.cab[1], 0.45), fx = sx * (w + 0.003);
    if (type !== 'truck') for (const z of type === 'van' || type === 'sports' || type === 'super' || type === 'muscle' ? [dz - 0.25, mz + 0.05] : [dz - 0.75, dz, mz + 0.05]) g.box(Math.min(fx, fx - sx * 0.02), clr + 0.14, z - 0.01, Math.max(fx, fx - sx * 0.02), belt - 0.09, z + 0.01, { side: T.white, c: DARK });
    g.box(Math.min(fx, fx + sx * 0.02), belt - 0.2, dz - 0.32, Math.max(fx, fx + sx * 0.02), belt - 0.16, dz - 0.12, { side: T.metal, c: CHROME });
    g.box(sx * 0.55 - 0.06, clr, z0 - 0.08, sx * 0.55 + 0.06, clr + 0.1, z0 + 0.2, { side: T.metal, c: CHROME });
  }
  g.box(-w + 0.5, ly - 0.12, z1 - 0.02, w - 0.5, ly + 0.06, z1 + 0.03, { side: T.white, c: DARK });
  g.box(-w + 0.06, clr + 0.02, z1 - 0.16, w - 0.06, clr + 0.2, z1 + 0.07, { side: T.white, c: type === 'muscle' || type === 'sedan' || type === 'taxi' ? CHROME : DARK });
  g.box(-w + 0.06, clr + 0.02, z0 - 0.07, w - 0.06, clr + 0.2, z0 + 0.16, { side: T.white, c: type === 'muscle' || type === 'sedan' || type === 'taxi' ? CHROME : DARK });
  g.box(-0.2, clr + 0.24, z0 - 0.045, 0.2, clr + 0.36, z0, { side: T.white, c: hex(0xf0e8c8) });
  if (type === 'sports' || type === 'super') {
    g.e = P;
    const y = s.tail + (type === 'super' ? 0.24 : 0.17);
    g.box(-w + 0.08, y, z0 - 0.02, w - 0.08, y + 0.05, z0 + 0.32, { side: T.white });
    g.e = 0;
    for (const x of [-0.6, 0.6]) g.box(x - 0.03, s.tail - 0.02, z0 + 0.08, x + 0.03, y, z0 + 0.22, { side: T.white, c: DARK });
    g.box(-w - 0.02, clr - 0.02, -0.9, w + 0.02, clr + 0.06, 0.95, { side: T.white, c: DARK });
    g.box(-w - 0.02, clr - 0.03, z1 - 0.2, w + 0.02, clr + 0.03, z1 + 0.12, { side: T.white, c: DARK });
  }
  if (type === 'muscle') {
    for (const x of [-0.28, 0.28]) for (const [a, b, y, y2] of [[cz1, lerp(cz1, z1, 0.6), belt - 0.015, lerp(belt, s.hood, 0.55) + 0.005], [lerp(cz1, z1, 0.6), z1 - 0.16, lerp(belt, s.hood, 0.55) + 0.005, s.hood + 0.005]]) face(g, [[x - 0.13, y, a], [x + 0.13, y, a], [x + 0.13, y2, b], [x - 0.13, y2, b]], [0, 1, 0], T.white, W);
    for (const x of [-0.28, 0.28]) g.box(x - 0.13, s.roof + 0.036, s.cab[2] - 0.02, x + 0.13, s.roof + 0.045, s.cab[3] + 0.02, { side: T.white });
    g.box(-0.3, belt - 0.04, 1.0, 0.3, belt + 0.09, 1.7, { side: T.white, c: DARK });
  }
  if (type === 'suv') { for (const x of [-0.7, 0.7]) g.box(x - 0.03, s.roof + 0.09, -1.8, x + 0.03, s.roof + 0.13, 0.3, { side: T.metal, c: CHROME }); g.cyl(0, z0 - 0.12, 0.7, 1.35, 0.01, 0.01, 3, T.metal, DARK); }
  if (type === 'taxi') {
    g.box(-0.32, s.roof + 0.03, -0.5, 0.32, s.roof + 0.24, -0.25, { side: T.neon, c: hex(0xffc040) });
    for (const sx of [-1, 1]) for (let i = 0; i < 14; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) { const z = -1 + i * 0.12, x = sx * (w + 0.006); g.box(Math.min(x, x - sx * 0.01), 0.6 + j * 0.08, z, Math.max(x, x - sx * 0.01), 0.68 + j * 0.08, z + 0.12, { side: T.white, c: DARK }); }
  }
  if (type === 'police') {
    g.box(-0.62, s.roof + 0.035, -0.5, 0.62, s.roof + 0.08, -0.25, { side: T.metal, c: DARK });
    g.e = 4; g.box(0.08, s.roof + 0.08, -0.49, 0.6, s.roof + 0.2, -0.26, { side: T.white, c: hex(0xb01018) });
    g.e = 5; g.box(-0.6, s.roof + 0.08, -0.49, -0.08, s.roof + 0.2, -0.26, { side: T.white, c: hex(0x1030c0) });
    g.e = 0;
    // black ends, white doors
    for (const sx of [-1, 1]) face(g, [[sx * (w + 0.008), clr + 0.08, -0.95], [sx * (w + 0.008), clr + 0.08, 0.85], [sx * (w + 0.008), belt - 0.09, 0.85], [sx * (w + 0.008), belt - 0.09, -0.95]], [sx, 0, 0], T.white, W);
    for (const sx of [-1, 1]) face(g, [[sx * (w + 0.013), 0.62, -0.3], [sx * (w + 0.013), 0.62, 0.25], [sx * (w + 0.013), 0.74, 0.25], [sx * (w + 0.013), 0.74, -0.3]], [sx, 0, 0], T.white, hex(0x2040a0));
    g.box(-0.7, clr + 0.1, z1 + 0.05, 0.7, clr + 0.42, z1 + 0.13, { side: T.metal, c: DARK });
  }
  return g.build();
}
function wheel(): THREE.BufferGeometry {
  const g = new Geo();
  g.mat = new THREE.Matrix4().makeRotationZ(-Math.PI / 2);
  g.cyl(0, 0, -0.5, 0.5, 1, 1, 14, T.white, TYRE);
  g.cyl(0, 0, 0.5, 0.52, 0.66, 0.62, 10, T.metal, CHROME);
  g.mat = null;
  for (let i = 0; i < 5; i++) { const a = (i / 5) * 6.283; g.beam([0.53, 0, 0], [0.53, Math.cos(a) * 0.6, Math.sin(a) * 0.6], 0.09, T.metal, DARK); }
  g.box(0.5, -0.12, -0.12, 0.56, 0.12, 0.12, { side: T.metal, c: CHROME });
  return g.build();
}

export type CarMode = 'parked' | 'traffic' | 'player' | 'police' | 'mission' | 'idle' | 'race';
let uid = 1;

export class Car {
  id = uid++;
  s: Spec;
  y = 0; vx = 0; vz = 0; vy = 0; yr = 0;
  pitch = 0; roll = 0; pv = 0; rv = 0;
  steer = 0; throttle = 0; brake = 0; hand = false;
  spin = 0; hp: number; burn = -1; wreck = false; gone = false;
  air = false; airT = 0; slip = 0; siren = false; horn = 0; boost = 0;
  mode: CarMode = 'parked';
  /** traffic route */
  ai = { ax: 0, dir: 1, i: 0, j: 0, lane: 1.9, turn: 0, stuck: 0, panic: 0, rev: 0, cruise: 11, lx: 0, lz: 0 };
  occupied = false;
  tag = '';
  /** garage entry when the player owns it, and its nitro parts */
  own: import('./career').Owned | null = null;
  nos = 0;
  lastHitBy = '';
  shake = 0;
  private skidL = 0;
  constructor(readonly type: CarType, public x: number, public z: number, public yaw: number, public paint: Col, city: City) {
    this.s = SPEC[type];
    this.hp = this.s.hp;
    this.y = city.groundY(x, z, 3);
  }
  get speed(): number { return Math.hypot(this.vx, this.vz); }
  get fwd(): number { return this.vx * Math.sin(this.yaw) + this.vz * Math.cos(this.yaw); }
  get len(): number { return this.s.z1 - this.s.z0; }
  get mid(): number { return (this.s.z1 + this.s.z0) / 2; }

  step(dt: number, city: City, fx: FX, near: boolean): number {
    const s = this.s, sn = Math.sin(this.yaw), cs = Math.cos(this.yaw);
    let f = this.vx * sn + this.vz * cs, l = this.vx * cs - this.vz * sn;
    const surf = city.surface(this.x, this.z, this.y), rough = surf === 'grass' || surf === 'sand', wet = U.uWet.value;
    let impact = 0;
    if (!this.air) {
      const top = s.top * (rough ? 0.6 : 1) * (this.boost > 0 ? 1.25 : 1), pw = this.wreck ? 0 : s.acc * (this.boost > 0 ? 1.7 : 1) * (this.hp < s.hp * 0.25 ? 0.7 : 1);
      if (this.throttle > 0) f += this.throttle * pw * dt * (f < 0 ? 2 : Math.max(0, 1 - Math.pow(f / top, 2)));
      else if (this.throttle < 0) f += this.throttle * dt * (f > 0.5 ? 24 : pw * 0.65 * Math.max(0, 1 + f / 13));
      if (this.brake > 0) f -= Math.sign(f) * Math.min(Math.abs(f), this.brake * 26 * dt);
      if (this.hand) f -= Math.sign(f) * Math.min(Math.abs(f), 9 * dt);
      const drag = (this.throttle === 0 ? 1.6 : 0.2) + (rough ? 2.2 : 0) + (this.wreck ? 9 : 0);
      f -= Math.sign(f) * Math.min(Math.abs(f), drag * dt);
      // tyres: lateral speed bleeds off up to a friction limit, so hard turns slide and catch
      const g = s.grip * (rough ? 0.55 : 1) * (1 - wet * 0.28) * (this.hand ? 0.2 : 1);
      const want = -l * damp(g, dt), lim = g * 3.4 * dt;
      l += clamp(want, -lim, lim);
      this.slip = Math.abs(l);
      const sp = Math.abs(f), auth = clamp(sp / 5, 0, 1) * lerp(1, 0.34, clamp((sp - 8) / 38, 0, 1));
      const tgt = -this.steer * 2.55 * auth * Math.sign(f || 1) * (this.hand && sp > 8 ? 1.5 : 1);
      this.yr += (tgt - this.yr) * damp(this.hand ? 5 : 9, dt);
      // counter the slide a little so drifts are holdable, not spins
      this.yr += clamp(l * 0.03, -0.5, 0.5) * dt * (this.hand ? 2 : -1);
      this.vx = f * sn + l * cs;
      this.vz = f * cs - l * sn;
    } else this.airT += dt;
    this.yaw += this.yr * dt;
    this.x += this.vx * dt;
    this.z += this.vz * dt;
    // heights at both axles give pitch over kerbs and ramps
    const gy = (o: number): number => city.groundY(this.x + sn * o, this.z + cs * o, this.y + 0.6);
    const a = gy(s.wf), b = gy(s.wr), g = Math.max((a + b) / 2, city.groundY(this.x, this.z, this.y + 0.6));
    const slope = Math.atan2(a - b, s.wf - s.wr);
    if (this.air || this.y > g + 0.12) {
      if (!this.air) { this.air = true; this.airT = 0; }
      this.vy -= 21 * dt;
      this.y += this.vy * dt;
      if (this.y <= g) {
        impact = -this.vy;
        if (this.vy < -7) { this.damage((-this.vy - 7) * 22); fx.dust(this.x, g, this.z, 10, [0.5, 0.48, 0.45], 0.8, 3); this.pv += 2; }
        this.y = g; this.vy = 0; this.air = false;
      }
    } else {
      const old = this.y;
      this.y = g > this.y ? lerp(this.y, g, damp(22, dt)) : Math.max(g, this.y - 6 * dt);
      const v = (this.y - old) / Math.max(dt, 1e-4);
      // leaving the lip of a ramp keeps the climb rate
      this.vy = slope > 0.12 ? Math.max(this.vy, clamp(v, 0, Math.abs(f) * Math.sin(slope) + 0.6)) : v > 0 ? this.vy * 0.8 : 0;
      if (slope <= 0.02 && a < this.y - 0.5) this.air = true;
    }
    // body motion on springs
    const ax = clamp((this.throttle > 0 ? -0.035 : 0) + (this.brake > 0 || (this.throttle < 0 && f > 1) ? 0.05 : 0), -0.1, 0.1);
    const tp = this.air ? this.pitch + 0.25 * dt : -slope + ax, tr = clamp(-this.yr * f * 0.0055, -0.11, 0.11);
    this.pv += ((tp - this.pitch) * 130 - this.pv * 14) * dt;
    this.rv += ((tr - this.roll) * 110 - this.rv * 11) * dt;
    this.pitch = clamp(this.pitch + this.pv * dt, -0.6, 0.6);
    this.roll = clamp(this.roll + this.rv * dt, -0.4, 0.4);
    this.spin += (f / s.r) * dt;
    // walls: three circles along the body
    const R = s.w * 0.98, rest = 0.25;
    for (const o of [s.z1 - R, 0, s.z0 + R]) {
      const p = { x: this.x + Math.sin(this.yaw) * o, z: this.z + Math.cos(this.yaw) * o }, ox = p.x, oz = p.z;
      if (!city.col.push(p, R, this.y + 0.35, 0.9)) continue;
      const nx0 = p.x - ox, nz0 = p.z - oz, d = Math.hypot(nx0, nz0);
      if (d < 1e-4) continue;
      const nx = nx0 / d, nz = nz0 / d;
      this.x += nx0; this.z += nz0;
      const vn = this.vx * nx + this.vz * nz;
      if (vn < 0) {
        this.vx -= nx * vn * (1 + rest); this.vz -= nz * vn * (1 + rest);
        this.vx *= 0.985; this.vz *= 0.985;
        const lx = Math.cos(this.yaw) * nx - Math.sin(this.yaw) * nz;
        this.yr += clamp(lx * o * -vn * 0.09, -2.5, 2.5);
        if (-vn > 2) {
          impact = Math.max(impact, -vn);
          this.damage(Math.pow(-vn, 1.55) * 1.5);
          fx.sparks(p.x - nx * R, this.y + 0.6, p.z - nz * R, nx, 0.2, nz, Math.min(22, -vn * 1.4) | 0);
          if (-vn > 8) fx.chunk(p.x - nx * R, this.y + 0.5, p.z - nz * R, this.paint, 4, 4, 0.22);
        } else if (this.speed > 8 && Math.random() < 0.4) fx.sparks(p.x - nx * R, this.y + 0.5, p.z - nz * R, nx, 0.1, nz, 2);
      }
    }
    // smash through street furniture
    if (this.speed > 2) for (const o of [s.z1 - 0.6, 0]) city.breakNear(this.x + Math.sin(this.yaw) * o, this.z + Math.cos(this.yaw) * o, R + 0.15, (q) => {
      if (this.y > q.y + q.h || this.speed < 2) return;
      city.breakProp(q);
      fx.chunk(q.x, q.y + 0.5, q.z, hex(PROPS[q.name].debris ?? 0x888888), q.lamp ? 9 : 6, 4, q.lamp ? 0.5 : 0.35, this.vx * 0.7, this.vz * 0.7);
      fx.sparks(q.x, q.y + 0.6, q.z, 0, 1, 0, q.lamp ? 18 : 5);
      if (q.name === 'hydrant') fx.jet(q.x, q.y, q.z);
      const k = q.lamp ? 0.86 : 0.96;
      this.vx *= k; this.vz *= k;
      impact = Math.max(impact, q.lamp ? 6 : 3);
      this.damage(q.lamp ? 25 : 6);
    });
    if (near) this.trail(fx, surf, f, l, dt);
    if (this.y < -1.2 && city.baseY(this.x, this.z) < -1.6) { this.hp = Math.min(this.hp, 0); this.wreck = true; this.vx *= 0.9; this.vz *= 0.9; }
    if (this.hp < s.hp * 0.35 && near) { const h = s.z1 - 0.7; fx.smoke(this.x + Math.sin(this.yaw) * h, this.y + s.hood, this.z + Math.cos(this.yaw) * h, this.hp < s.hp * 0.15 ? 1 : 0.6, this.hp < s.hp * 0.15 ? 0.05 : 0.4); }
    if (this.burn > 0) { this.burn -= dt; const h = s.z1 - 0.7; fx.fire(this.x + Math.sin(this.yaw) * h, this.y + s.hood, this.z + Math.cos(this.yaw) * h, 1.2); fx.light(this.x, this.y + 1.5, this.z, 9, [2.4, 1, 0.3], 0.8 + Math.random() * 0.4); }
    return impact;
  }
  private trail(fx: FX, surf: string, f: number, l: number, dt: number): void {
    const s = this.s, skid = !this.air && (this.slip > 3.2 || (this.hand && Math.abs(f) > 5) || (this.throttle > 0.8 && Math.abs(f) < 5 && s.acc > 13));
    this.skidL += this.speed * dt;
    if (this.air || this.y < -1) return;
    const sn = Math.sin(this.yaw), cs = Math.cos(this.yaw);
    if (surf === 'grass' || surf === 'sand') { if (this.speed > 5 && Math.random() < 0.5) fx.dust(this.x + sn * s.wr, this.y, this.z + cs * s.wr, 1, surf === 'sand' ? [0.75, 0.6, 0.4] : [0.2, 0.28, 0.1], 0.7, 1); }
    else if (skid) {
      const mv = Math.atan2(this.vx, this.vz);
      for (const sx of [-1, 1]) {
        const x = this.x + sn * s.wr + cs * sx * (s.w - 0.18), z = this.z + cs * s.wr - sn * sx * (s.w - 0.18);
        if (this.skidL > 0.45) fx.decal(x, this.y, z, 0.11, 0.3, this.speed > 2 ? mv : this.yaw, [0.008, 0.008, 0.01], 0.55);
        if (Math.random() < 0.5) fx.part({ x, y: this.y + 0.12, z, vx: this.vx * 0.2 + rand(-0.5, 0.5), vy: rand(0.3, 1), vz: this.vz * 0.2 + rand(-0.5, 0.5), s0: 0.25, s1: rand(0.8, 1.6), life: rand(0.6, 1.3), r: 0.85, g: 0.85, b: 0.9, a: Math.min(0.5, 0.12 + Math.abs(l) * 0.05), shape: 2, drag: 1.5 });
      }
      if (this.skidL > 0.45) this.skidL = 0;
    } else if (U.uWet.value > 0.4 && this.speed > 8 && Math.random() < 0.6) fx.part({ x: this.x + sn * s.wr, y: this.y + 0.15, z: this.z + cs * s.wr, vx: this.vx * 0.4 + rand(-1, 1), vy: rand(0.6, 1.8), vz: this.vz * 0.4 + rand(-1, 1), s0: 0.15, s1: 0.8, life: 0.45, r: 0.6, g: 0.68, b: 0.8, a: 0.3, shape: 2 });
  }
  damage(d: number): void {
    if (this.wreck) return;
    this.hp -= d;
    if (this.hp <= 0 && this.burn < 0) this.burn = 4.2;
  }
}

/** oriented contact between two cars using circle triplets; applies impulses and returns closing speed */
export function collideCars(a: Car, b: Car, fx: FX): number {
  const dx = b.x - a.x, dz = b.z - a.z, rr = (a.len + b.len) / 2 + 0.6;
  if (dx * dx + dz * dz > rr * rr || Math.abs(a.y - b.y) > 1.5) return 0;
  let best = 0, bx = 0, bz = 0, px = 0, pz = 0;
  const off = (c: Car): number[] => { const r = c.s.w; return [c.s.z1 - r, (c.s.z1 - r) / 2, 0, (c.s.z0 + r) / 2, c.s.z0 + r]; };
  for (const i of off(a)) for (const j of off(b)) {
    const ax = a.x + Math.sin(a.yaw) * i, az = a.z + Math.cos(a.yaw) * i, cx = b.x + Math.sin(b.yaw) * j, cz = b.z + Math.cos(b.yaw) * j;
    const ex = cx - ax, ez = cz - az, d = Math.hypot(ex, ez), pen = a.s.w + b.s.w - d;
    if (pen > best && d > 1e-3) { best = pen; bx = ex / d; bz = ez / d; px = ax + bx * a.s.w; pz = az + bz * a.s.w; }
  }
  if (best <= 0) return 0;
  const ma = a.s.mass * (a.mode === 'parked' ? 1.1 : 1), mb = b.s.mass * (b.mode === 'parked' ? 1.1 : 1), t = ma + mb;
  a.x -= bx * best * (mb / t); a.z -= bz * best * (mb / t);
  b.x += bx * best * (ma / t); b.z += bz * best * (ma / t);
  const rv = (a.vx - b.vx) * bx + (a.vz - b.vz) * bz;
  if (rv <= 0) return 0;
  const J = (rv * 1.3) / (1 / ma + 1 / mb);
  a.vx -= (bx * J) / ma; a.vz -= (bz * J) / ma;
  b.vx += (bx * J) / mb; b.vz += (bz * J) / mb;
  // torque from the contact arm
  const tq = (c: Car, s: number, m: number): void => { const lx = px - c.x, lz = pz - c.z; c.yr += clamp(((lz * bx - lx * bz) * J * s) / m * 0.22, -3, 3); };
  tq(a, -1, ma); tq(b, 1, mb);
  if (rv > 2.5) {
    const d = Math.pow(rv, 1.5) * 2;
    a.damage((d * mb) / t * 1.1); b.damage((d * ma) / t * 1.6);
    const y = Math.max(a.y, b.y) + 0.6;
    fx.sparks(px, y, pz, 0, 1, 0, Math.min(24, rv * 1.5) | 0);
    if (rv > 7) { fx.chunk(px, y, pz, b.paint, 4, 4, 0.22); fx.chunk(px, y, pz, [0.5, 0.65, 0.7], 6, 4, 0.08); }
  }
  return rv;
}

/** draws every car with one instanced body mesh per type plus shared wheels */
export class CarRenderer {
  private m = new Map<CarType, THREE.InstancedMesh>();
  private wh: THREE.InstancedMesh;
  private cap = 48;
  constructor(scene: THREE.Scene) {
    const mat = worldMat({ car: true });
    const add = (g: THREE.BufferGeometry, cap: number): THREE.InstancedMesh => {
      g.setAttribute('iPaint', new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3).setUsage(THREE.DynamicDrawUsage));
      g.setAttribute('iState', new THREE.InstancedBufferAttribute(new Float32Array(cap * 4).fill(1), 4).setUsage(THREE.DynamicDrawUsage));
      const m = new THREE.InstancedMesh(g, mat, cap);
      m.castShadow = m.receiveShadow = true;
      m.frustumCulled = false;
      scene.add(m);
      return m;
    };
    for (const t of Object.keys(SPEC) as CarType[]) this.m.set(t, add(body(t), this.cap));
    this.wh = add(wheel(), 480);
  }
  draw(cars: Car[], fx: FX, cam: THREE.Vector3): void {
    const n = new Map<CarType, number>();
    let w = 0;
    const M = new THREE.Matrix4(), L = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(0, 0, 0, 'YXZ'), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
    const night = U.uNight.value > 0.35 || U.uWet.value > 0.5;
    for (const c of cars) {
      const m = this.m.get(c.type)!, i = n.get(c.type) ?? 0, s = c.s;
      if (i >= this.cap || w + 4 > this.wh.instanceMatrix.count) continue;
      n.set(c.type, i + 1);
      const live = c.mode !== 'parked' && c.mode !== 'idle' && !c.wreck;
      const lit = live && night ? 1 : 0, brk = live && (c.brake > 0.1 || c.hand || (c.throttle < 0 && c.fwd > 1)) ? 1 : 0;
      M.compose(v.set(c.x, c.y + 0.02, c.z), q.setFromEuler(e.set(c.pitch, c.yaw, c.roll)), one);
      m.setMatrixAt(i, M);
      (m.geometry.getAttribute('iPaint') as THREE.InstancedBufferAttribute).setXYZ(i, c.paint[0], c.paint[1], c.paint[2]);
      const dm = c.wreck ? 0.05 : lerp(0.45, 1, clamp(c.hp / s.hp, 0, 1));
      (m.geometry.getAttribute('iState') as THREE.InstancedBufferAttribute).setXYZW(i, lit, brk, c.siren ? 1 : 0, dm);
      for (const [x, z, st] of [[1, s.wf, 1], [-1, s.wf, 1], [1, s.wr, 0], [-1, s.wr, 0]]) {
        if (c.wreck && x > 0 && z > 0) continue;
        e.set(c.spin, (st ? -c.steer * 0.5 : 0) + (x > 0 ? 0 : Math.PI), 0, 'YXZ');
        if (x < 0) e.x = -c.spin;
        L.compose(v.set(x * (s.w - 0.1), s.r - 0.02, z), q.setFromEuler(e), new THREE.Vector3(0.24, s.r, s.r));
        e.set(0, 0, 0, 'YXZ');
        // wheels stay planted while the body rolls
        const B = new THREE.Matrix4().compose(new THREE.Vector3(c.x, c.y, c.z), new THREE.Quaternion().setFromEuler(new THREE.Euler(c.air ? c.pitch : c.pitch * 0.55, c.yaw, 0, 'YXZ')), one);
        this.wh.setMatrixAt(w, B.multiply(L));
        (this.wh.geometry.getAttribute('iState') as THREE.InstancedBufferAttribute).setXYZW(w++, 0, 0, 0, c.wreck ? 0 : 1);
      }
      const dist = Math.hypot(c.x - cam.x, c.z - cam.z), sn = Math.sin(c.yaw), cs = Math.cos(c.yaw);
      if (lit) {
        for (const sx of [-1, 1]) {
          const lx = sx * (s.w - 0.27), hx = c.x + sn * (s.z1 + 0.05) + cs * lx, hz = c.z + cs * (s.z1 + 0.05) - sn * lx, hy = c.y + s.hood - 0.24;
          const face = (cam.x - hx) * sn + (cam.z - hz) * cs;
          if (face > 0) fx.corona(hx, hy, hz, 0.5 + Math.min(1.2, dist * 0.012), [1, 0.92, 0.75], 0.9);
          else fx.corona(c.x + sn * (s.z0 - 0.06) + cs * lx, c.y + s.tail - 0.26, c.z + cs * (s.z0 - 0.06) - sn * lx, 0.35 + brk * 0.25, [1, 0.06, 0.04], 0.6 + brk);
        }
        fx.light(c.x + sn * (s.z1 + 0.3), c.y + 0.75, c.z + cs * (s.z1 + 0.3), c.mode === 'player' ? 34 : 20, [1, 0.9, 0.7], c.mode === 'player' ? 2.6 : 1.6, 0.8, sn * 0.985, -0.17, cs * 0.985);
      }
      if (c.siren && !c.wreck) {
        const ph = (U.uTime.value * 2.6) % 1 > 0.5, y = c.y + s.roof + 0.2, ox = ph ? 0.35 : -0.35;
        fx.corona(c.x + cs * ox - sn * 0.35, y, c.z - sn * ox - cs * 0.35, 1.3, ph ? [1, 0.05, 0.08] : [0.08, 0.2, 1], 1.7);
        fx.light(c.x, y + 0.5, c.z, 17, ph ? [2.6, 0.1, 0.15] : [0.15, 0.4, 3.2], 0.55 + U.uNight.value * 0.6);
      }
    }
    for (const [t, m] of this.m) {
      m.count = n.get(t) ?? 0;
      m.visible = m.count > 0;
      m.instanceMatrix.needsUpdate = true;
      m.geometry.getAttribute('iPaint').needsUpdate = true;
      m.geometry.getAttribute('iState').needsUpdate = true;
    }
    this.wh.count = w;
    this.wh.instanceMatrix.needsUpdate = true;
    this.wh.geometry.getAttribute('iState').needsUpdate = true;
  }
}
