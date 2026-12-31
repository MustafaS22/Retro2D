import * as THREE from 'three';
import { CONTACTS, HERO, buildPart, partsOf, slots } from './body';
import { SPEC, body, type CarType } from './cars';
import type { Col } from './geo';
import { gunGeo, type GunId } from './people';
import { T } from './tiles';

interface Shot { g: THREE.BufferGeometry; col: (v: number) => Col }
const srgb = (v: number): number => Math.round(255 * Math.min(1, Math.max(0, v)) ** (1 / 2.2));

/** draw real game models into a small sprite: flat projection, depth buffer, four light steps, one pixel of ink around it */
function snap(shots: Shot[], yaw: number, w: number, h: number, box?: [number, number, number, number], flat?: Col): HTMLCanvasElement {
  const c = Math.cos(yaw), s = Math.sin(yaw), px = (x: number, z: number): number => x * c - z * s, pz = (x: number, z: number): number => x * s + z * c;
  if (!box) {
    box = [1e9, 1e9, -1e9, -1e9];
    for (const { g } of shots) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = px(p.getX(i), p.getZ(i)), y = p.getY(i); box = [Math.min(box[0], x), Math.min(box[1], y), Math.max(box[2], x), Math.max(box[3], y)]; } }
  }
  const [x0, y0, x1, y1] = box, k = Math.min((w - 2) / (x1 - x0), (h - 2) / (y1 - y0)), ox = w / 2 - ((x0 + x1) / 2) * k, oy = h / 2 + ((y0 + y1) / 2) * k;
  const zb = new Float32Array(w * h).fill(-1e9), out = new Uint8ClampedArray(w * h * 4);
  for (const { g, col } of shots) {
    const p = g.attributes.position, n = g.attributes.normal, ix = g.index!;
    for (let t = 0; t < ix.count; t += 3) {
      const v = [ix.getX(t), ix.getX(t + 1), ix.getX(t + 2)], X = v.map((i) => ox + px(p.getX(i), p.getZ(i)) * k), Y = v.map((i) => oy - p.getY(i) * k), Z = v.map((i) => pz(p.getX(i), p.getZ(i)));
      const area = (X[1] - X[0]) * (Y[2] - Y[0]) - (X[2] - X[0]) * (Y[1] - Y[0]);
      if (Math.abs(area) < 1e-6) continue;
      const base = v.map(col);
      for (let y = Math.max(0, Math.floor(Math.min(...Y))); y <= Math.min(h - 1, Math.ceil(Math.max(...Y))); y++) for (let x = Math.max(0, Math.floor(Math.min(...X))); x <= Math.min(w - 1, Math.ceil(Math.max(...X))); x++) {
        const a = x + 0.5, b = y + 0.5, u = ((X[1] - a) * (Y[2] - b) - (X[2] - a) * (Y[1] - b)) / area, q = ((X[2] - a) * (Y[0] - b) - (X[0] - a) * (Y[2] - b)) / area, r = 1 - u - q;
        if (u < -0.01 || q < -0.01 || r < -0.01) continue;
        const z = u * Z[0] + q * Z[1] + r * Z[2], o = y * w + x;
        if (z <= zb[o]) continue;
        zb[o] = z;
        const m = (f: 'getX' | 'getY' | 'getZ'): number => u * n[f](v[0]) + q * n[f](v[1]) + r * n[f](v[2]), nx = m('getX'), ny = m('getY'), nz = m('getZ');
        const l = 0.55 + 0.25 * Math.round(4 * Math.max(0, -px(nx, nz) * 0.45 + ny * 0.6 + pz(nx, nz) * 0.65)) / 2;
        for (let i = 0; i < 3; i++) out[o * 4 + i] = flat ? srgb(flat[i]) : srgb((u * base[0][i] + q * base[1][i] + r * base[2][i]) * l);
        out[o * 4 + 3] = 255;
      }
    }
  }
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const cx = cv.getContext('2d')!, im = new ImageData(out, w, h), ink = new Uint8ClampedArray(out);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const o = (y * w + x) * 4;
    if (out[o + 3]) continue;
    if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => x + a >= 0 && x + a < w && y + b >= 0 && y + b < h && out[((y + b) * w + x + a) * 4 + 3])) { ink[o] = 8; ink[o + 1] = 6; ink[o + 2] = 15; ink[o + 3] = 255; }
  }
  im.data.set(ink);
  cx.putImageData(im, 0, 0);
  return cv;
}
const cache = new Map<string, HTMLCanvasElement>();
const once = (k: string, f: () => HTMLCanvasElement): HTMLCanvasElement => { let c = cache.get(k); if (!c) cache.set(k, (c = f())); return c; };
const vc = (g: THREE.BufferGeometry, i: number): Col => [g.attributes.color.getX(i), g.attributes.color.getY(i), g.attributes.color.getZ(i)];

export function gunIcon(id: GunId, w: number, h: number, solid = false): HTMLCanvasElement | null {
  if (id === 'fist') return null;
  return once(`g${id}${w}${solid}`, () => { const g = gunGeo(id).build(); return snap([{ g, col: (i) => { const c = vc(g, i); return [c[0] * 3 + 0.05, c[1] * 3 + 0.05, c[2] * 3 + 0.07]; } }], -Math.PI / 2, w, h, undefined, solid ? [0.9, 0.9, 0.95] : undefined); });
}
export function carIcon(type: CarType, paint: Col, w: number, h: number): HTMLCanvasElement {
  return once(`c${type}${paint}${w}`, () => {
    const g = body(type), s = SPEC[type], ex = g.attributes.aEx, la = g.attributes.aLayer;
    const disc = (r: number, x: number, z: number, c: Col): Shot => ({ g: new THREE.CylinderGeometry(r, r, 0.25, 14).rotateZ(Math.PI / 2).translate(x, s.r, z), col: () => c });
    // the side facing the picture is -x; a pale hub sits just proud of each tyre
    const wheel = (z: number): Shot[] => [disc(s.r, -s.w - 0.02, z, [0.015, 0.015, 0.025]), disc(s.r * 0.58, -s.w - 0.06, z, [0.42, 0.42, 0.5])];
    return snap([{ g, col: (i) => { const c = vc(g, i), e = Math.round(ex.getX(i)), t = Math.round(la.getX(i)); return e === 1 ? [c[0] * paint[0], c[1] * paint[1], c[2] * paint[2]] : t === T.darkglass ? [0.03, 0.08, 0.16] : e === 3 ? [0.8, 0.05, 0.05] : e === 2 ? [1, 0.95, 0.8] : [c[0] * 0.5, c[1] * 0.5, c[2] * 0.5]; } }, ...wheel(s.wf), ...wheel(s.wr)], -Math.PI / 2 + 0.42, w, h);
  });
}
/** head and shoulders of a speaker, or null for a voice without a face */
export function portrait(who: string, w = 30): HTMLCanvasElement | null {
  const l = who === 'YOU' ? HERO : CONTACTS[who];
  if (!l) return null;
  return once('p' + who + w, () => {
    const S = slots(l), f = l.fem ? 0.02 : 0;
    return snap(partsOf(l).map((n) => { const g = buildPart(n), b = g.attributes.aBone; return { g, col: (i: number): Col => { const c = vc(g, i), s = Math.round(b.getW(i)); return s < 0 ? c : [c[0] * S[s][0], c[1] * S[s][1], c[2] * S[s][2]]; } }; }), -0.42, w, w, [-0.235, 1.45 - f, 0.235, 1.92 - f]);
  });
}
