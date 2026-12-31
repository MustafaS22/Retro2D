import * as THREE from 'three';
import type { Col } from './geo';
import { hex } from './geo';
import { clamp, lerp, pick, rand } from './util';

/** bones of the skinned body, each named by the joint it starts at */
export const B = { PEL: 0, CHE: 1, HED: 2, UL: 3, FL: 4, HL: 5, UR: 6, FR: 7, HR: 8, TL: 9, SL: 10, TOL: 11, TR: 12, SR: 13, TOR: 14 };
export const NB = 15;
/** colour slots a part can take from its owner's look */
const SKIN = 0, SHIRT = 1, ACC = 2, PANTS = 3, SHOES = 4, HAIR = 5, HAT = 6, GEAR = 7, RAW = -1;
/** rest heights of the joints, for a person of scale 1 */
export const REST = { hip: 0.94, chest: 1.28, neck: 1.48, head: 1.68, sh: 1.44, el: 1.16, wr: 0.88, th: 0.9, kn: 0.49, an: 0.08, hx: 0.095 };
export const shoulderX = (fem?: boolean): number => (fem ? 0.158 : 0.192);

type V = [number, number, number];
/** height, half width, front depth, back depth, then optional shade, centre x, centre z and front opening angle */
type Ring = [number, number, number, number, number?, number?, number?, number?];
type Bone = (x: number, y: number, z: number) => [number, number, number];
interface LoftOpt { slot: number; bone: Bone; n?: number; e?: number; top?: boolean; bottom?: boolean; c?: Col; grow?: number }
const sm = (a: number, b: number, v: number): number => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const spow = (v: number, e: number): number => Math.sign(v) * Math.pow(Math.abs(v), e);

/** vertex soup for one body part, modelled standing at rest with the arms down */
class Part {
  p: number[] = []; n: number[] = []; c: number[] = []; b: number[] = []; idx: number[] = [];
  private v(p: V, k: Col, slot: number, w: [number, number, number]): number {
    this.p.push(...p); this.n.push(0, 0, 0); this.c.push(...k); this.b.push(w[0], w[1], w[2], slot);
    return this.p.length / 3 - 1;
  }
  private face(a: number, b: number, c: number): void {
    const P = this.p, N = this.n, ax = P[a * 3], ay = P[a * 3 + 1], az = P[a * 3 + 2], ux = P[b * 3] - ax, uy = P[b * 3 + 1] - ay, uz = P[b * 3 + 2] - az, vx = P[c * 3] - ax, vy = P[c * 3 + 1] - ay, vz = P[c * 3 + 2] - az;
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
    if (x * x + y * y + z * z < 1e-16) return;
    for (const i of [a, b, c]) { N[i * 3] += x; N[i * 3 + 1] += y; N[i * 3 + 2] += z; }
    this.idx.push(a, b, c);
  }
  /** a grid of points, rows bottom to top and columns running round from the front to the left, smooth shaded */
  grid(rows: V[][], o: LoftOpt, shade: (r: number, i: number) => number = () => 1, closed = true): void {
    const c = o.c ?? [1, 1, 1], id = rows.map((r, j) => r.map((p, i) => { const s = shade(j, i); return this.v(p, [c[0] * s, c[1] * s, c[2] * s], o.slot, o.bone(...p)); }));
    const m = rows[0].length;
    for (let j = 0; j + 1 < rows.length; j++) for (let i = 0; i < (closed ? m : m - 1); i++) { const k = (i + 1) % m; this.face(id[j][i], id[j][k], id[j + 1][k]); this.face(id[j][i], id[j + 1][k], id[j + 1][i]); }
    for (const [on, j] of [[o.top, rows.length - 1], [o.bottom, 0]] as [boolean | undefined, number][]) {
      if (!on) continue;
      const q = rows[j], mid: V = [0, 1, 2].map((a) => q.reduce((s, p) => s + p[a], 0) / m) as V, s = shade(j, 0), k: Col = [c[0] * s, c[1] * s, c[2] * s];
      const ctr = this.v(mid, k, o.slot, o.bone(...mid)), rim = q.map((p) => this.v(p, k, o.slot, o.bone(...p)));
      for (let i = 0; i < m; i++) { const h = (i + 1) % m; if (j) this.face(rim[i], rim[h], ctr); else this.face(rim[h], rim[i], ctr); }
    }
  }
  loft(rings: Ring[], o: LoftOpt): void {
    const n = o.n ?? 14, e = o.e ?? 0.88, g = o.grow ?? 0, open = rings.some((r) => r[7]);
    const rows = rings.map(([y, w, f, b, , cx = 0, cz = 0, gap = 0]) => Array.from({ length: open ? n + 1 : n }, (_, i): V => {
      const a = open ? lerp(gap, Math.PI * 2 - gap, i / n) : (i / n) * Math.PI * 2, s = Math.sin(a), c = Math.cos(a);
      return [cx + spow(s, e) * (w + g), y, cz + spow(c, e) * ((c > 0 ? f : b) + g)];
    }));
    this.grid(rows, o, (r) => rings[r][4] ?? 1, !open);
  }
  /** a box given by centre and half size, leaned about x */
  box(x: number, y: number, z: number, hx: number, hy: number, hz: number, slot: number, bone: number, c: Col = [1, 1, 1], tilt = 0, yaw = 0): void {
    const ct = Math.cos(tilt), st = Math.sin(tilt), cy = Math.cos(yaw), sy = Math.sin(yaw), q = (a: number, b: number, d: number): V => { const Y = b * hy * ct - d * hz * st, Z = b * hy * st + d * hz * ct, X = a * hx; return [x + X * cy + Z * sy, y + Y, z - X * sy + Z * cy]; };
    const F: V[][] = [[q(-1, -1, 1), q(1, -1, 1), q(1, 1, 1), q(-1, 1, 1)], [q(1, -1, -1), q(-1, -1, -1), q(-1, 1, -1), q(1, 1, -1)], [q(1, -1, 1), q(1, -1, -1), q(1, 1, -1), q(1, 1, 1)], [q(-1, -1, -1), q(-1, -1, 1), q(-1, 1, 1), q(-1, 1, -1)], [q(-1, 1, 1), q(1, 1, 1), q(1, 1, -1), q(-1, 1, -1)], [q(-1, -1, -1), q(1, -1, -1), q(1, -1, 1), q(-1, -1, 1)]];
    for (const f of F) { const i = f.map((p) => this.v(p, c, slot, [bone, bone, 1])); this.face(i[0], i[1], i[2]); this.face(i[0], i[2], i[3]); }
  }
  /** a flat strap through points; `out` is a point the strap faces away from */
  strap(pts: V[], hw: number, t: number, slot: number, bone: Bone, c: Col = [1, 1, 1], side: V = [1, 0, 0], out: V = [0, 1.3, 0]): void {
    const o = { slot, bone, c }, rows = pts.map((p): V[] => { const d = new THREE.Vector3(p[0] - out[0], p[1] - out[1], p[2] - out[2]); d.addScaledVector(new THREE.Vector3(...side), -d.dot(new THREE.Vector3(...side))).normalize(); const k = (u: number, h: number): V => [p[0] + side[0] * u * hw + d.x * h, p[1] + side[1] * u * hw + d.y * h, p[2] + side[2] * u * hw + d.z * h]; return [k(-1, -0.004), k(-1, t), k(1, t), k(1, -0.004)]; });
    // wind whichever way faces outward
    const a = rows[0][1], b = rows[0][2], e = rows[1][1], u = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).cross(new THREE.Vector3(e[0] - a[0], e[1] - a[1], e[2] - a[2]));
    const f = u.dot(new THREE.Vector3(a[0] - out[0], a[1] - out[1], a[2] - out[2])) > 0;
    this.grid(f ? rows : [...rows].reverse(), o);
  }
  build(): THREE.InstancedBufferGeometry {
    const g = new THREE.InstancedBufferGeometry(), n = this.p.length / 3;
    for (let i = 0; i < n * 3; i += 3) { const l = Math.hypot(this.n[i], this.n[i + 1], this.n[i + 2]) || 1; this.n[i] /= l; this.n[i + 1] /= l; this.n[i + 2] /= l; }
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('aBone', new THREE.Float32BufferAttribute(this.b, 4));
    g.setIndex(this.idx);
    return g;
  }
}

// how the skeleton pulls on the skin ------------------------------------------------------------
const rigid = (b: number): Bone => () => [b, b, 1];
const spine: Bone = (_x, y) => [B.CHE, B.PEL, sm(0.98, 1.2, y)];
const throat: Bone = (_x, y) => [B.HED, B.CHE, sm(1.47, 1.6, y)];
const arm = (s: number): Bone => (_x, y) => { const u = s > 0 ? B.UL : B.UR, f = u + 1; return y > 1.4 ? [u, B.CHE, 1 - 0.4 * sm(1.43, 1.5, y)] : [u, f, sm(1.1, 1.22, y)]; };
const leg = (s: number): Bone => (_x, y) => { const t = s > 0 ? B.TL : B.TR, k = t + 1; return y > 0.7 ? [t, B.PEL, 1 - 0.5 * sm(0.86, 0.96, y)] : [t, k, sm(0.42, 0.56, y)]; };
const skirt: Bone = (x, y) => [x > 0 ? B.TL : B.TR, B.PEL, (1 - sm(0.7, 0.95, y)) * 0.75 * clamp(Math.abs(x) * 14, 0, 1)];

// sculpture -------------------------------------------------------------------------------------
const TORSO_M: Ring[] = [[0.86, 0.16, 0.108, 0.132], [0.94, 0.158, 0.106, 0.124], [1.02, 0.147, 0.102, 0.104], [1.12, 0.15, 0.108, 0.104], [1.22, 0.168, 0.124, 0.12], [1.31, 0.181, 0.13, 0.13], [1.385, 0.176, 0.113, 0.126], [1.44, 0.148, 0.083, 0.104], [1.475, 0.1, 0.064, 0.08], [1.505, 0.068, 0.054, 0.062]];
const TORSO_F: Ring[] = [[0.86, 0.162, 0.1, 0.138], [0.94, 0.152, 0.094, 0.124], [1.02, 0.122, 0.086, 0.092], [1.1, 0.112, 0.083, 0.082], [1.2, 0.128, 0.106, 0.094], [1.275, 0.141, 0.14, 0.102], [1.35, 0.143, 0.112, 0.104], [1.42, 0.124, 0.07, 0.088], [1.465, 0.082, 0.051, 0.066], [1.505, 0.053, 0.045, 0.052]];
/** torso rings between two heights, resampled so a hem or neckline can fall anywhere */
function torso(fem: boolean, y0: number, y1: number, gap: (y: number) => number = () => 0, flare = 0): Ring[] {
  const T = fem ? TORSO_F : TORSO_M, ys = [y0, ...T.map((r) => r[0]).filter((y) => y > y0 + 0.012 && y < y1 - 0.012), y1];
  return ys.map((y): Ring => {
    const i = clamp(T.findIndex((r) => r[0] >= y), 1, T.length - 1), a = T[i - 1], b = T[i], t = (y - a[0]) / (b[0] - a[0]), k = (q: number): number => lerp(a[q] as number, b[q] as number, t), fl = flare * (1 - sm(y0, y0 + 0.16, y));
    // hem and the hollow of the back sit in their own shade
    return [y, k(1) + fl, k(2) + fl, k(3) + fl * 0.6, y === y0 ? 0.8 : 1, 0, 0, gap(y)];
  });
}
const ARM: [number, number][] = [[0.88, 0.027], [0.96, 0.033], [1.04, 0.042], [1.11, 0.045], [1.16, 0.041], [1.21, 0.044], [1.29, 0.053], [1.36, 0.058], [1.42, 0.061], [1.46, 0.054], [1.485, 0.034], [1.495, 0.012]];
function arms(p: Part, fem: boolean, y0: number, slot: number, grow = 0, cuff = 0): void {
  const k = fem ? 0.8 : 1, x = shoulderX(fem);
  for (const s of [1, -1]) {
    const rs = ARM.filter((r) => r[0] > y0 + 0.015), i = ARM.findIndex((r) => r[0] >= y0), a = ARM[Math.max(0, i - 1)], b = ARM[i], r0 = i ? lerp(a[1], b[1], (y0 - a[0]) / (b[0] - a[0])) : b[1];
    p.loft([[y0, r0], ...rs].map(([y, r], q): Ring => { const w = r * k + grow + (cuff ? cuff * (1 - sm(y0, y0 + 0.14, y)) : 0); return [y, w, w * 1.08, w * 1.08, q ? 1 : 0.8, s * (x - (y > 1.44 ? (y - 1.44) * 0.35 : 0))]; }), { slot, bone: arm(s), n: 10, e: 1, bottom: grow > 0 });
  }
}
function hands(p: Part, fem: boolean): void {
  const k = fem ? 0.85 : 1, x = shoulderX(fem);
  for (const s of [1, -1]) {
    const b = rigid(s > 0 ? B.HL : B.HR);
    p.loft(([[0.7, 0.01, 0.016, 0.018, 0.82, -0.014, 0.022], [0.722, 0.016, 0.028, 0.026, 0.86, -0.01, 0.017], [0.755, 0.019, 0.037, 0.034, 0.95, -0.004, 0.01], [0.79, 0.02, 0.042, 0.038, 1, 0, 0.006], [0.83, 0.021, 0.038, 0.034, 1, 0, 0.003], [0.865, 0.023, 0.028, 0.028], [0.9, 0.024, 0.027, 0.027]] as Ring[]).map((r): Ring => [r[0], r[1] * k, r[2] * k, r[3] * k, r[4], s * (x + (r[5] ?? 0)), r[6] ?? 0]), { slot: SKIN, bone: b, n: 8, e: 0.85, bottom: true });
    p.loft([[0.765, 0.009, 0.01, 0.01, 0.9, s * (x - 0.012), 0.05], [0.8, 0.011, 0.012, 0.012, 1, s * (x - 0.008), 0.047], [0.845, 0.012, 0.014, 0.014, 1, s * x, 0.024]], { slot: SKIN, bone: b, n: 6, e: 1, bottom: true });
  }
}
const LEG: Ring[] = [[0.1, 0.033, 0.035, 0.037], [0.18, 0.037, 0.038, 0.046], [0.28, 0.047, 0.044, 0.063], [0.37, 0.054, 0.05, 0.068], [0.44, 0.052, 0.054, 0.056], [0.49, 0.053, 0.06, 0.05], [0.55, 0.058, 0.062, 0.056], [0.65, 0.07, 0.074, 0.07], [0.76, 0.08, 0.084, 0.08], [0.85, 0.084, 0.088, 0.088], [0.91, 0.08, 0.08, 0.088], [0.95, 0.055, 0.055, 0.06]];
/** `cut` is the lowest height; `min` keeps trouser legs from following the calf */
function legs(p: Part, fem: boolean, cut: number, slot: number, grow = 0, min = 0, flare = 0): void {
  const k = fem ? 0.95 : 1;
  for (const s of [1, -1]) p.loft([...(LEG.some((r) => Math.abs(r[0] - cut) < 0.02) ? [] : [[cut, 0.045, 0.047, 0.047] as Ring]), ...LEG.filter((r) => r[0] > cut - 0.02)].map(([y, w, f, b], q): Ring => { const g = grow + flare * (1 - sm(cut, cut + 0.3, y)), m = Math.max(min, 0); return [q ? y : cut, Math.max(w * k + g, m), Math.max(f * k + g, m * 1.12), Math.max(b * k + g, m * 1.12), q ? 1 : 0.72, s * REST.hx, 0]; }), { slot, bone: leg(s), n: 10, e: 0.95, bottom: grow > 0 });
}
function pelvis(p: Part, fem: boolean, slot: number, top: number, grow = 0): void {
  const R: Ring[] = fem ? [[0.8, 0.07, 0.066, 0.085, 0.75], [0.84, 0.14, 0.088, 0.13, 0.95], [0.89, 0.166, 0.1, 0.142], [0.95, 0.154, 0.095, 0.126], [1.02, 0.124, 0.087, 0.094]] : [[0.8, 0.07, 0.07, 0.085, 0.75], [0.84, 0.135, 0.094, 0.126, 0.95], [0.89, 0.158, 0.106, 0.138], [0.95, 0.155, 0.105, 0.124], [1.02, 0.148, 0.103, 0.106]];
  p.loft(R.filter((r) => r[0] <= top), { slot, bone: spine, grow, n: 16, bottom: true, top: true });
}

/** skull as half width, front, back per height from the middle of the head */
const SKULL_M: Ring[] = [[-0.142, 0.022, 0.08, -0.02], [-0.132, 0.044, 0.098, 0.0], [-0.105, 0.064, 0.104, 0.035], [-0.07, 0.077, 0.104, 0.066], [-0.03, 0.084, 0.104, 0.094], [0.02, 0.088, 0.102, 0.108], [0.055, 0.09, 0.107, 0.112], [0.09, 0.087, 0.098, 0.109], [0.12, 0.074, 0.08, 0.094], [0.143, 0.05, 0.054, 0.066], [0.154, 0.02, 0.022, 0.03]];
const SKULL_F: Ring[] = [[-0.136, 0.015, 0.082, -0.03], [-0.126, 0.033, 0.095, 0.0], [-0.1, 0.053, 0.099, 0.035], [-0.065, 0.069, 0.098, 0.066], [-0.025, 0.079, 0.098, 0.092], [0.02, 0.083, 0.095, 0.105], [0.055, 0.085, 0.1, 0.109], [0.09, 0.082, 0.093, 0.106], [0.12, 0.07, 0.077, 0.091], [0.143, 0.047, 0.052, 0.064], [0.154, 0.02, 0.022, 0.03]];
const HS = 1.17;
const ry = (y: number): number => REST.head + y * HS;
function skull(fem: boolean, y: number, a: number, t = 0): V {
  const S = fem ? SKULL_F : SKULL_M, yy = clamp(y, -0.142, 0.154), i = clamp(S.findIndex((r) => r[0] >= yy), 1, S.length - 1), p = S[i - 1], q = S[i], u = clamp((yy - p[0]) / (q[0] - p[0]), 0, 1), k = (j: number): number => lerp(p[j] as number, q[j] as number, u), s = Math.sin(a), c = Math.cos(a);
  // below the jaw the neck stands in for the skull
  const nk = sm(-0.05, -0.13, y), w = lerp(k(1), fem ? 0.07 : 0.078, nk), b = lerp(k(3), 0.07, nk);
  return [spow(s, 0.92) * (w + t) * HS, ry(y), spow(c, 0.92) * ((c > 0 ? (t < 0 ? lerp(k(2), 0.03, nk) : k(2)) : b) + t) * HS];
}
/** a shell over the skull; thickness below zero hides under the skin, which draws the hairline */
function shell(p: Part, fem: boolean, ys: number[], thick: (y: number, a: number) => number, slot: number, bone: Bone = rigid(B.HED), lift = 1, c?: Col, n = 22): void {
  const rows = ys.map((y) => Array.from({ length: n }, (_, i): V => { const a = (i / n) * Math.PI * 2, d = a > Math.PI ? a - Math.PI * 2 : a, t = thick(y, d), q = skull(fem, y, a, Math.max(t, -0.02)); q[1] += Math.max(0, t) * lift * sm(0.05, 0.15, y) * HS; return q; }));
  p.grid(rows, { slot, bone, top: true, c }, (r, i) => 0.86 + 0.14 * sm(-0.1, 0.12, ys[r]) + ((i * 7 + r * 3) % 5) * 0.012);
}
const line = (a: number): number => { const T = [[0, 0.094], [0.55, 0.092], [0.95, 0.07], [1.2, 0.012], [1.42, -0.012], [1.75, 0.0], [2.0, -0.05], [2.5, -0.088], [3.15, -0.092]], q = Math.abs(a), i = clamp(T.findIndex((r) => r[0] >= q), 1, T.length - 1); return lerp(T[i - 1][1], T[i][1], (q - T[i - 1][0]) / (T[i][0] - T[i - 1][0])); };
const ROWS = [-0.1, -0.08, -0.06, -0.035, -0.012, 0.012, 0.035, 0.06, 0.08, 0.095, 0.11, 0.128, 0.143, 0.153];
const LOWER = [-0.32, -0.27, -0.22, -0.17, -0.13];
const edge = (y: number, a: number, t: number): number => (y >= line(a) ? t * lerp(0.35, 1, sm(0, 0.05, y - line(a))) : -0.02);

type HairKind = 'crop' | 'slick' | 'curls' | 'afro' | 'mohawk' | 'mullet' | 'long' | 'bob' | 'pony' | 'bun' | 'bald';
function hairPart(kind: HairKind): Part {
  const p = new Part(), F = kind === 'long' || kind === 'bob' || kind === 'pony' || kind === 'bun', flow: Bone = (_x, y) => [B.HED, B.CHE, lerp(0.35, 1, sm(1.38, 1.56, y))];
  const bump = (y: number, a: number): number => Math.sin(a * 5 + y * 60) * Math.cos(a * 3 - y * 85);
  if (kind === 'crop') shell(p, F, ROWS, (y, a) => edge(y, a, 0.012 + 0.012 * sm(0.05, 0.13, y)), HAIR);
  if (kind === 'slick') shell(p, F, ROWS, (y, a) => edge(y, a, 0.013 + 0.03 * sm(0.06, 0.12, y) + 0.022 * sm(0.085, 0.12, y) * sm(1.1, 0.2, Math.abs(a)) + 0.006 * sm(1.9, 3, Math.abs(a)) * sm(0.02, -0.06, y)), HAIR);
  if (kind === 'curls') shell(p, F, ROWS, (y, a) => edge(y, a, 0.034 + 0.02 * sm(0.03, 0.12, y) + bump(y, a) * 0.012), HAIR);
  if (kind === 'afro') shell(p, F, ROWS, (y, a) => edge(y, a, 0.075 + bump(y, a) * 0.006), HAIR, undefined, 1.1);
  if (kind === 'mohawk') { shell(p, F, ROWS, (y, a) => edge(y, a, 0.005), HAIR); p.loft([[ry(0.07), 0.02, 0.112, 0.128], [ry(0.13), 0.022, 0.1, 0.13], [ry(0.19), 0.016, 0.1, 0.125], [ry(0.215), 0.006, 0.08, 0.1]], { slot: HAIR, bone: rigid(B.HED), n: 10, top: true }); }
  if (kind === 'mullet') shell(p, F, [...LOWER.slice(2), ...ROWS], (y, a) => (Math.abs(a) > 2.0 && y < -0.05 ? 0.022 : edge(y, a, 0.016 + 0.026 * sm(0.05, 0.12, y))), HAIR, flow);
  if (kind === 'long' || kind === 'bob') {
    const end = kind === 'bob' ? -0.13 : -0.32;
    shell(p, F, (kind === 'bob' ? [-0.15, -0.13] : LOWER).concat(ROWS), (y, a) => { const q = Math.abs(a), face = lerp(1.2, 2.0, sm(-0.07, -0.16, y)); return y < line(a) && q < face ? -0.03 : 0.02 + 0.016 * sm(0.05, 0.12, y) + 0.014 * sm(0.0, -0.1, y) * sm(end, end + 0.06, y) + 0.004 * Math.sin(a * 9); }, HAIR, flow);
  }
  if (kind === 'pony' || kind === 'bun') {
    shell(p, F, ROWS, (y, a) => edge(y, a, 0.012 + 0.01 * sm(0.05, 0.13, y)), HAIR);
    if (kind === 'bun') p.loft([[ry(0.09), 0.02, 0.02, 0.02, 0.85, 0, -0.12], [ry(0.115), 0.046, 0.046, 0.046, 1, 0, -0.125], [ry(0.15), 0.055, 0.055, 0.055, 1, 0, -0.125], [ry(0.185), 0.042, 0.042, 0.042, 1, 0, -0.12], [ry(0.205), 0.015, 0.015, 0.015, 1, 0, -0.115]], { slot: HAIR, bone: rigid(B.HED), n: 10, top: true, e: 1 });
    else p.loft([[ry(-0.26), 0.008, 0.008, 0.008, 0.8, 0, -0.16], [ry(-0.18), 0.03, 0.026, 0.026, 0.9, 0, -0.17], [ry(-0.06), 0.036, 0.032, 0.03, 1, 0, -0.178], [ry(0.04), 0.03, 0.03, 0.028, 1, 0, -0.165], [ry(0.085), 0.02, 0.03, 0.02, 1, 0, -0.13]], { slot: HAIR, bone: (_x, y) => [B.HED, B.CHE, sm(1.36, 1.6, y) * 0.5 + 0.5], n: 8, e: 1, top: true });
  }
  return p;
}

function headPart(fem: boolean): Part {
  const p = new Part(), S = fem ? SKULL_F : SKULL_M, H = rigid(B.HED), D: Col = [0.03, 0.02, 0.03], k = fem ? 0.93 : 1;
  p.loft(S.map((r): Ring => [ry(r[0]), r[1] * HS, r[2] * HS, r[3] * HS, r[0] < -0.12 ? 0.8 : 1]), { slot: SKIN, bone: H, n: 18, e: 0.92, top: true, bottom: true });
  p.loft(fem ? [[1.44, 0.075, 0.05, 0.062], [1.485, 0.05, 0.043, 0.05, 0.9], [1.53, 0.043, 0.04, 0.045, 0.78], [1.62, 0.044, 0.04, 0.05, 0.7]] : [[1.44, 0.095, 0.062, 0.08], [1.485, 0.067, 0.053, 0.062, 0.92], [1.53, 0.058, 0.052, 0.056, 0.8], [1.62, 0.058, 0.05, 0.06, 0.7]], { slot: SKIN, bone: throat, n: 12 });
  // nose, ears, cheeks
  p.loft([[ry(-0.04), 0.014 * k, 0.02, 0.02, 0.78, 0, 0.116], [ry(-0.028), 0.02 * k, 0.03 * k, 0.02, 0.95, 0, 0.116], [ry(0.0), 0.012, 0.017 * k, 0.02, 1, 0, 0.114], [ry(0.035), 0.009, 0.005, 0.02, 1, 0, 0.114]], { slot: SKIN, bone: H, n: 8, bottom: true, e: 1 });
  for (const s of [1, -1]) {
    p.loft([[ry(-0.045), 0.006, 0.01, 0.01, 0.8, s * 0.098 * k, -0.008], [ry(-0.02), 0.012, 0.016, 0.02, 0.92, s * 0.102 * k, -0.012], [ry(0.02), 0.013, 0.02, 0.026, 1, s * 0.105 * k, -0.014], [ry(0.036), 0.006, 0.01, 0.014, 1, s * 0.103 * k, -0.014]], { slot: SKIN, bone: H, n: 6, top: true, bottom: true });
    const ex = s * 0.043 * k, ez = 0.114 * (fem ? 0.945 : 1);
    p.box(ex, ry(0.012), ez, 0.0195, 0.0135, 0.006, RAW, B.HED, [0.8, 0.78, 0.76], 0, s * 0.2);
    p.box(ex - s * 0.002, ry(0.012), ez + 0.003, 0.0095, 0.0138, 0.006, RAW, B.HED, D, 0, s * 0.2);
    p.box(ex + s * 0.001, ry(0.027), ez + 0.004, fem ? 0.025 : 0.0215, fem ? 0.0045 : 0.003, 0.006, RAW, B.HED, D, 0, s * 0.2);
    p.box(ex + s * 0.003, ry(fem ? 0.049 : 0.045), ez + 0.003, 0.023, fem ? 0.0035 : 0.0065, 0.007, HAIR, B.HED, [0.7, 0.7, 0.7], 0, s * 0.24);
  }
  p.box(0, ry(-0.074), 0.1175 * (fem ? 0.95 : 1), fem ? 0.021 : 0.025, fem ? 0.0075 : 0.0045, 0.006, SKIN, B.HED, fem ? [0.9, 0.3, 0.34] : [0.55, 0.36, 0.36]);
  return p;
}

const fix = (f: (p: Part) => void) => (): Part => { const p = new Part(); f(p); return p; };
const GOLD: Col = hex(0xf0b840), DARK: Col = hex(0x16141c), WHITE: Col = hex(0xf2f0ec);
/** straps over both shoulders, for vests, tanks and dresses */
function straps(p: Part, fem: boolean, x: number, hw: number, lift: number, slot: number, y = 1.36): void {
  const k = fem ? 0.86 : 1;
  for (const s of [1, -1]) p.strap([[s * x, y - 0.03, 0.124 * (fem ? 0.98 : 1) + lift], [s * x, y + 0.045, 0.106 * k + lift], [s * x * 1.02, y + 0.1, 0.05 * k + lift * 0.5], [s * x * 1.02, y + 0.112, -0.015], [s * x * 1.02, y + 0.09, -0.09 * k - lift * 0.5], [s * x, y - 0.03, -0.126 * k - lift]], hw, 0.012, slot, spine);
}
function collar(p: Part, fem: boolean, slot: number, wide: number, c: Col = [1.1, 1.1, 1.1]): void {
  const k = fem ? 0.82 : 1;
  p.loft([[1.468, 0.105 * k, 0.074 * k, 0.092 * k, 0.8, 0, 0, 0.62], [1.505, 0.084 * k, 0.07 * k, 0.082 * k, 1, 0, 0, 0.6], [1.53, 0.07 * k, 0.062 * k, 0.07 * k, 1.1, 0, 0, 0.62]], { slot, bone: spine, n: 12, c });
  for (const s of [1, -1]) p.box(s * 0.052 * k, 1.462, 0.089 * k, 0.02 * wide, 0.04 * wide, 0.006, slot, B.CHE, c, -0.62, s * 0.5);
}
const V_NECK = (from: number, w: number) => (y: number): number => clamp((y - from) / (1.48 - from), 0, 1) * w;

/** the wardrobe: every entry is one instanced mesh, built once */
const WARDROBE: Record<string, () => Part> = {};
for (const f of [false, true]) {
  const k = f ? 'F' : 'M', def = (n: string, g: (p: Part) => void): void => { WARDROBE[n + k] = fix(g); };
  WARDROBE['head' + k] = () => headPart(f);
  def('bust', (p) => p.loft(torso(f, 0.98, 1.505), { slot: SKIN, bone: spine, n: 18, grow: -0.006 }));
  def('arms', (p) => { arms(p, f, 0.88, SKIN); hands(p, f); });
  def('hands', (p) => hands(p, f));
  def('legs', (p) => legs(p, f, 0.1, SKIN));
  // tops
  def('tee', (p) => { p.loft(torso(f, f ? 0.95 : 0.9, 1.49, undefined, 0.008), { slot: SHIRT, bone: spine, n: 18, grow: 0.009, bottom: true }); arms(p, f, 1.235, SHIRT, 0.012, 0.012); });
  def('polo', (p) => { p.loft(torso(f, 0.9, 1.49, V_NECK(1.4, 0.4), 0.006), { slot: SHIRT, bone: spine, n: 18, grow: 0.009 }); arms(p, f, 1.225, SHIRT, 0.011, 0.01); collar(p, f, SHIRT, 0.8); });
  def('tank', (p) => { p.loft(torso(f, 0.95, 1.36), { slot: SHIRT, bone: spine, n: 18, grow: 0.007 }); straps(p, f, 0.088 * (f ? 0.8 : 1), 0.026, 0.004, SHIRT); });
  def('crop', (p) => { p.loft(torso(f, 1.13, 1.36), { slot: SHIRT, bone: spine, n: 18, grow: 0.008, bottom: true }); straps(p, f, 0.075, 0.018, 0.004, SHIRT); });
  def('long', (p) => { p.loft(torso(f, 0.91, 1.5), { slot: SHIRT, bone: spine, n: 18, grow: 0.014, bottom: true }); arms(p, f, 0.895, SHIRT, 0.013); });
  def('hoodie', (p) => { p.loft(torso(f, 0.9, 1.5), { slot: SHIRT, bone: spine, n: 18, grow: 0.022, bottom: true }); arms(p, f, 0.9, SHIRT, 0.02); p.loft([[1.4, 0.05, 0.02, 0.05, 0.8, 0, -0.11], [1.45, 0.1, 0.05, 0.075, 1, 0, -0.085], [1.51, 0.108, 0.06, 0.08, 1, 0, -0.06], [1.555, 0.09, 0.03, 0.07, 1.05, 0, -0.045]], { slot: SHIRT, bone: spine, n: 12, top: true, bottom: true }); p.box(0, 1.03, f ? 0.112 : 0.13, 0.08, 0.045, 0.012, SHIRT, B.PEL, [0.82, 0.82, 0.82]); for (const s of [1, -1]) p.box(s * 0.024, 1.4, f ? 0.12 : 0.138, 0.005, 0.05, 0.005, RAW, B.CHE, WHITE); });
  // open shirt over an undershirt
  def('shirt', (p) => { p.loft(torso(f, 0.97, 1.45), { slot: ACC, bone: spine, n: 16, grow: 0.002 }); p.loft(torso(f, 0.86, 1.49, (y) => 0.2 + 0.12 * sm(1.15, 0.86, y) + 0.5 * sm(1.22, 1.48, y), 0.02), { slot: SHIRT, bone: spine, n: 20, grow: 0.018 }); arms(p, f, 1.2, SHIRT, 0.017, 0.016); collar(p, f, SHIRT, 1.25); });
  def('uniform', (p) => { p.loft(torso(f, 0.98, 1.49, V_NECK(1.42, 0.45)), { slot: SHIRT, bone: spine, n: 18, grow: 0.009 }); arms(p, f, 1.215, SHIRT, 0.011, 0.008); collar(p, f, SHIRT, 1); for (const s of [1, -1]) { p.box(s * 0.085, 1.33, 0.128, 0.034, 0.03, 0.008, SHIRT, B.CHE, [0.8, 0.8, 0.8], -0.1, s * 0.28); p.box(s * 0.135, 1.478, -0.004, 0.034, 0.005, 0.02, RAW, B.CHE, GOLD, 0, 0); } p.box(0.085, 1.372, 0.128, 0.016, 0.02, 0.008, RAW, B.CHE, GOLD, -0.3, 0.3); p.box(0, 1.24, 0.137, 0.006, 0.18, 0.004, SHIRT, B.CHE, [0.72, 0.72, 0.72]); });
  def('jacket', (p) => { p.loft(torso(f, 0.97, 1.485), { slot: ACC, bone: spine, n: 16, grow: 0.004 }); p.loft(torso(f, 0.85, 1.5, (y) => 0.26 + 0.42 * sm(1.18, 1.48, y), 0.014), { slot: SHIRT, bone: spine, n: 20, grow: 0.026 }); arms(p, f, 0.9, SHIRT, 0.022); collar(p, f, SHIRT, 1.4, [0.8, 0.8, 0.8]); });
  def('suit', (p) => { p.loft(torso(f, 0.97, 1.49), { slot: RAW, bone: spine, n: 16, grow: 0.003, c: WHITE }); p.loft(torso(f, 0.82 + 0.04, 1.5, (y) => 0.06 + 0.24 * sm(1.1, 0.86, y) + 0.62 * sm(1.14, 1.48, y), 0.012), { slot: SHIRT, bone: spine, n: 20, grow: 0.024 }); arms(p, f, 0.905, SHIRT, 0.02); collar(p, f, SHIRT, 1.3, [0.82, 0.82, 0.82]); p.loft([[1.14, 0.012, 0.004, 0.01, 1, 0, 0.128], [1.2, 0.022, 0.008, 0.01, 1, 0, 0.13], [1.36, 0.014, 0.008, 0.01, 1, 0, 0.132], [1.455, 0.018, 0.012, 0.01, 1, 0, 0.085]], { slot: ACC, bone: spine, n: 6, bottom: true }); });
  def('dress', (p) => { p.loft(torso(f, 0.95, 1.35), { slot: SHIRT, bone: spine, n: 18, grow: 0.008 }); straps(p, f, 0.075, 0.014, 0.004, SHIRT); p.loft([[0.6, 0.205, 0.17, 0.19, 0.72], [0.7, 0.196, 0.152, 0.18], [0.82, 0.18, 0.122, 0.16], [0.9, 0.168, 0.106, 0.145], [0.97, 0.146, 0.098, 0.12]], { slot: SHIRT, bone: skirt, n: 20 }); });
  // bottoms
  def('pants', (p) => { pelvis(p, f, PANTS, 1.02, 0.007); legs(p, f, 0.075, PANTS, 0.01, f ? 0.05 : 0.064); });
  def('jeans', (p) => { pelvis(p, f, PANTS, 1.02, 0.005); legs(p, f, 0.095, PANTS, 0.006, f ? 0.042 : 0.052); for (const s of [1, -1]) { p.box(s * 0.075, 0.905, -0.142, 0.04, 0.036, 0.006, PANTS, B.PEL, [0.72, 0.72, 0.72], 0.1, s * -0.24); p.box(s * REST.hx, 0.112, 0.002, f ? 0.047 : 0.057, 0.017, f ? 0.052 : 0.063, PANTS, s > 0 ? B.SL : B.SR, [1.5, 1.5, 1.5]); } });
  def('cargo', (p) => { pelvis(p, f, PANTS, 1.02, 0.01); legs(p, f, 0.12, PANTS, 0.018, 0.068); for (const s of [1, -1]) p.box(s * 0.18, 0.66, 0, 0.018, 0.06, 0.05, PANTS, s > 0 ? B.TL : B.TR, [0.78, 0.78, 0.78]); });
  def('shorts', (p) => { pelvis(p, f, PANTS, 1.02, 0.007); legs(p, f, f ? 0.7 : 0.53, PANTS, 0.014, 0, 0.012); });
  def('skirt', (p) => p.loft([[0.68, 0.198, 0.158, 0.185, 0.72], [0.78, 0.186, 0.13, 0.168], [0.88, 0.172, 0.108, 0.148], [0.96, 0.15, 0.1, 0.126], [1.02, 0.13, 0.092, 0.1]], { slot: PANTS, bone: skirt, n: 20, top: true }));
  def('belt', (p) => { p.loft(torso(f, 0.985, 1.022), { slot: RAW, bone: spine, n: 16, grow: 0.015, c: hex(0x33201a), top: true, bottom: true }); p.box(0, 1.003, f ? 0.106 : 0.12, 0.022, 0.017, 0.006, RAW, B.PEL, GOLD); });
  def('duty', (p) => { p.loft(torso(f, 0.965, 1.02), { slot: RAW, bone: spine, n: 16, grow: 0.02, c: DARK, top: true, bottom: true }); for (const [x, z, w] of [[0.172, 0.02, 0.018], [0.13, 0.095, 0.022], [-0.12, 0.1, 0.022], [0.1, -0.12, 0.026], [-0.1, -0.12, 0.026]]) p.box(x, 0.98, z, w, 0.036, 0.022, RAW, B.PEL, hex(0x24222c)); p.box(-0.188, 0.93, 0, 0.018, 0.075, 0.034, RAW, B.PEL, DARK); p.box(-0.192, 1.0, -0.012, 0.012, 0.022, 0.018, RAW, B.PEL, hex(0x4a4a54), 0.3); p.box(0, 0.992, 0.126, 0.024, 0.02, 0.006, RAW, B.PEL, GOLD); });
  // over the top
  def('vest', (p) => {
    const z = f ? 0.15 : 0.162;
    p.loft(torso(f, 1.02, 1.4), { slot: GEAR, bone: spine, n: 18, grow: 0.03, top: true, bottom: true, e: 0.8 }); straps(p, f, 0.095 * (f ? 0.85 : 1), 0.034, 0.022, GEAR, 1.37);
    for (const x of [-0.078, 0, 0.078]) { p.box(x, 1.115, z - 0.02, 0.032, 0.048, 0.022, GEAR, B.CHE, [0.72, 0.72, 0.72], 0, x * 2.5); p.box(x, 1.158, z - 0.018, 0.034, 0.012, 0.024, GEAR, B.CHE, [1.25, 1.25, 1.25], 0, x * 2.5); }
    p.box(0.07, 1.31, z - 0.01, 0.036, 0.016, 0.01, GEAR, B.CHE, [1.5, 1.5, 1.5], 0, 0.2);
  });
  def('police', (p) => { p.box(0, 1.325, f ? -0.138 : -0.164, 0.1, 0.024, 0.006, RAW, B.CHE, WHITE); p.box(0.07, 1.312, 0.166, 0.045, 0.015, 0.008, RAW, B.CHE, WHITE, 0, 0.2); });
  def('chain', (p) => p.loft([[1.4, 0.075, 0.136, 0.04, 1, 0, 0.0], [1.414, 0.08, 0.138, 0.044, 1, 0, 0.0], [1.5, 0.074, 0.062, 0.07, 1, 0, 0]].map((r, i) => (i === 2 ? r : [r[0], (r[1] as number) * (f ? 0.8 : 1), (r[2] as number) * (f ? 0.86 : 1), r[3]]) as Ring).slice(0, 2), { slot: RAW, bone: spine, n: 14, c: GOLD, top: true, bottom: true }));
  def('watch', (p) => p.loft([[0.905, 0.034, 0.036, 0.036, 1, shoulderX(f)], [0.935, 0.036, 0.038, 0.038, 1, shoulderX(f)]], { slot: RAW, bone: rigid(B.FL), n: 8, c: GOLD, e: 1, top: true, bottom: true }));
  def('pack', (p) => { p.loft([[1.05, 0.1, 0.02, 0.06, 0.75, 0, -0.15], [1.08, 0.125, 0.03, 0.085, 1, 0, -0.15], [1.3, 0.12, 0.03, 0.08, 1, 0, -0.15], [1.42, 0.085, 0.03, 0.045, 1.1, 0, -0.14]], { slot: GEAR, bone: spine, n: 12, top: true, bottom: true, e: 0.7 }); p.box(0, 1.15, -0.24, 0.075, 0.055, 0.016, GEAR, B.CHE, [0.75, 0.75, 0.75]); straps(p, f, 0.1 * (f ? 0.85 : 1), 0.018, 0.02, GEAR); });
  // hats and glasses sit on the skull, so they fit either head
  def('cap', (p) => { shell(p, f, [0.055, 0.075, 0.095, 0.115, 0.135, 0.153], (y) => 0.026 + 0.01 * sm(0.07, 0.13, y), HAT); p.loft([[ry(0.054), 0.076, 0.215, -0.07, 0.6], [ry(0.066), 0.08, 0.222, -0.07, 1.1]], { slot: HAT, bone: rigid(B.HED), n: 14, top: true, bottom: true, e: 0.8 }); });
  def('back', (p) => { shell(p, f, [0.055, 0.075, 0.095, 0.115, 0.135, 0.153], (y) => 0.026 + 0.01 * sm(0.07, 0.13, y), HAT); p.loft([[ry(0.04), 0.076, -0.07, 0.205, 0.6], [ry(0.054), 0.08, -0.07, 0.212, 1.1]], { slot: HAT, bone: rigid(B.HED), n: 14, top: true, bottom: true, e: 0.8 }); });
  def('beanie', (p) => { shell(p, f, [0.035, 0.05, 0.085, 0.09, 0.115, 0.135, 0.153], (y) => (y < 0.087 ? 0.036 : 0.028), HAT, undefined, 1.6); });
  def('band', (p) => { shell(p, f, [0.062, 0.066, 0.098, 0.102], (y) => (y > 0.063 && y < 0.1 ? 0.03 : 0.01), HAT, undefined, 0); p.box(0.03, ry(0.03), -0.15, 0.012, 0.05, 0.006, HAT, B.HED, [1, 1, 1], 0.3); p.box(-0.006, ry(0.02), -0.15, 0.012, 0.06, 0.006, HAT, B.HED, [0.85, 0.85, 0.85], 0.4); });
  def('straw', (p) => { shell(p, f, [0.06, 0.09, 0.115, 0.135, 0.153], () => 0.03, HAT, undefined, 1.5); p.loft([[ry(0.052), 0.2, 0.215, 0.215, 0.7], [ry(0.066), 0.205, 0.22, 0.22, 1]], { slot: HAT, bone: rigid(B.HED), n: 18, top: true, bottom: true, e: 1 }); shell(p, f, [0.066, 0.092], () => 0.034, RAW, undefined, 0, hex(0xd8385a)); });
  def('officer', (p) => { p.loft([[ry(0.06), 0.1, 0.12, 0.124, 0.6], [ry(0.1), 0.102, 0.122, 0.126, 0.75], [ry(0.13), 0.138, 0.166, 0.15, 1], [ry(0.158), 0.14, 0.166, 0.152, 1.15], [ry(0.175), 0.1, 0.11, 0.11, 1.1]], { slot: HAT, bone: rigid(B.HED), n: 18, top: true, bottom: true, e: 1 }); p.loft([[ry(0.045), 0.078, 0.195, -0.08, 0.7], [ry(0.066), 0.086, 0.18, -0.08, 1]], { slot: RAW, bone: rigid(B.HED), n: 14, top: true, bottom: true, c: hex(0x0c0a12), e: 0.85 }); p.box(0, ry(0.12), 0.158, 0.02, 0.022, 0.01, RAW, B.HED, GOLD, 0.35); });
  def('helmet', (p) => { shell(p, f, [-0.05, -0.03, 0.0, 0.03, 0.058, 0.075, 0.1, 0.125, 0.143, 0.153], (y, a) => (Math.abs(a) < 1.15 && y < 0.05 ? -0.02 : 0.04), HAT); p.box(0, ry(0.09), 0.158, 0.075, 0.024, 0.014, RAW, B.HED, hex(0x0a0c14)); p.box(0, ry(0.09), 0.17, 0.064, 0.015, 0.006, RAW, B.HED, hex(0x5a86a8)); shell(p, f, [-0.142, -0.13, -0.1, -0.06, -0.022, -0.018], (y) => (y < -0.02 ? 0.01 : -0.02), RAW, undefined, 0, hex(0x14141c)); });
  def('shades', (p) => { const z = f ? 0.112 : 0.119; for (const s of [1, -1]) { p.box(s * 0.041, ry(0.013), z, 0.029, 0.019, 0.007, RAW, B.HED, hex(0x0c0a14), 0, s * 0.22); p.box(s * 0.041, ry(0.03), z + 0.001, 0.031, 0.004, 0.0075, RAW, B.HED, GOLD, 0, s * 0.22); p.box(s * 0.0985 * (f ? 0.94 : 1), ry(0.022), 0.03, 0.004, 0.005, 0.045, RAW, B.HED, GOLD); } p.box(0, ry(0.022), z + 0.006, 0.014, 0.004, 0.005, RAW, B.HED, GOLD); });
  def('beard', (p) => shell(p, f, [-0.142, -0.13, -0.11, -0.092, -0.083, -0.064, -0.054, -0.03, 0.0, 0.02], (y, a) => { const q = Math.abs(a); return q > 1.62 ? -0.02 : y < -0.088 ? 0.012 : q > 0.34 && y < lerp(-0.05, 0.02, sm(0.5, 1.25, q)) ? 0.009 : y > -0.066 && y < -0.05 ? 0.007 : -0.02; }, HAIR, undefined, 0));
}
WARDROBE.moustacheM = fix((p) => { for (const s of [1, -1]) p.box(s * 0.018, ry(-0.056), 0.124, 0.022, 0.0075, 0.009, HAIR, B.HED, [1, 1, 1], 0, s * 0.3); });
WARDROBE.sneakers = fix((p) => { for (const s of [1, -1]) { const b = rigid(s > 0 ? B.TOL : B.TOR), x = s * REST.hx; p.loft([[0, 0.044, 0.158, 0.07, 0.8, x], [0.012, 0.049, 0.168, 0.077, 1, x], [0.032, 0.049, 0.17, 0.077, 1, x]], { slot: RAW, bone: b, n: 14, e: 0.85, c: WHITE, bottom: true }); p.loft([[0.03, 0.046, 0.164, 0.073, 0.85, x], [0.056, 0.046, 0.156, 0.072, 1, x], [0.078, 0.044, 0.115, 0.069, 1, x], [0.1, 0.041, 0.07, 0.064, 1, x], [0.128, 0.042, 0.052, 0.058, 1, x]], { slot: SHOES, bone: b, n: 14, e: 0.88, top: true }); p.box(x, 0.092, 0.09, 0.016, 0.004, 0.034, RAW, s > 0 ? B.TOL : B.TOR, WHITE, 0.62); } });
WARDROBE.boots = fix((p) => { for (const s of [1, -1]) { const b = rigid(s > 0 ? B.TOL : B.TOR), x = s * REST.hx; p.loft([[0, 0.046, 0.158, 0.072, 0.8, x], [0.026, 0.05, 0.168, 0.078, 1, x]], { slot: RAW, bone: b, n: 14, e: 0.85, c: DARK, bottom: true }); p.loft([[0.024, 0.047, 0.164, 0.074, 0.85, x], [0.06, 0.047, 0.156, 0.073, 1, x], [0.085, 0.045, 0.105, 0.07, 1.1, x], [0.115, 0.047, 0.066, 0.066, 1, x], [0.19, 0.052, 0.062, 0.066, 1, x]], { slot: SHOES, bone: b, n: 14, e: 0.9, top: true }); } });
for (const h of ['crop', 'slick', 'curls', 'afro', 'mohawk', 'mullet', 'long', 'bob', 'pony', 'bun'] as HairKind[]) WARDROBE['hair-' + h] = () => hairPart(h);
export const PARTS = Object.keys(WARDROBE);
export const buildPart = (n: string): THREE.InstancedBufferGeometry => WARDROBE[n]().build();

// who wears what --------------------------------------------------------------------------------
type Top = 'tee' | 'polo' | 'tank' | 'crop' | 'long' | 'hoodie' | 'shirt' | 'uniform' | 'jacket' | 'suit' | 'dress' | 'none';
type Legs = 'pants' | 'jeans' | 'cargo' | 'shorts' | 'skirt' | 'none';
type Extra = 'shades' | 'beard' | 'moustache' | 'chain' | 'watch' | 'pack' | 'belt' | 'duty' | 'police';
export interface Look {
  fem?: boolean; big: number;
  /** girth of the trunk */
  bulk?: number;
  skin: Col; hair: Col; shirt: Col; acc: Col; pants: Col; shoes: Col; hat?: Col; vest?: Col;
  top: Top; legs: Legs; feet: 'sneakers' | 'boots'; cut: HairKind;
  lid?: 'cap' | 'back' | 'beanie' | 'band' | 'straw' | 'officer' | 'helmet';
  /** print on the shirt: 1 flowers, 2 hoops, 3 pinstripes, 4 chest band */
  pat?: number;
  with?: Extra[];
}
const LONG_SLEEVE = new Set<Top>(['long', 'hoodie', 'jacket', 'suit']), OPEN = new Set<Top>(['shirt', 'tank', 'crop', 'dress', 'polo', 'none', 'uniform']);
const cache = new WeakMap<Look, string[]>();
export function partsOf(l: Look): string[] {
  let r = cache.get(l);
  if (r) return r;
  const k = l.fem ? 'F' : 'M';
  r = ['head' + k, l.feet, (LONG_SLEEVE.has(l.top) ? 'hands' : 'arms') + k];
  if (OPEN.has(l.top)) r.push('bust' + k);
  if (l.top !== 'none') r.push(l.top + k);
  if (l.legs !== 'none') r.push(l.legs + k);
  if (l.legs === 'shorts' || l.legs === 'skirt' || l.legs === 'none') r.push('legs' + k);
  if (l.vest) r.push('vest' + k);
  const tall = l.cut === 'slick' || l.cut === 'curls' || l.cut === 'afro' || l.cut === 'mohawk' || l.cut === 'bun';
  if (l.lid) r.push(l.lid + k);
  if (l.cut !== 'bald' && l.lid !== 'helmet') r.push('hair-' + (l.lid && l.lid !== 'band' && tall ? 'crop' : l.cut));
  for (const e of l.with ?? []) r.push(e + k);
  cache.set(l, r);
  return r;
}
const SKINS = [0xf6c8a0, 0xe8ac7c, 0xcd8a58, 0xa8683e, 0x7c4628, 0x542c1c].map(hex);
const HAIRS = [0x1a1214, 0x2a1a16, 0x4a2a1a, 0x7a4622, 0xd8a850, 0x9a98a0, 0x8a2a1c].map(hex), WILD = [0xff64ad, 0x4fe6dc, 0xab5ce0].map(hex);
const BRIGHT = [0xff5a8a, 0x28c4cc, 0xffc030, 0x2f6ae0, 0x9040d0, 0x38a860, 0xf0602c, 0xf4f0e8, 0x9ad4f4, 0xf0a0c4].map(hex), CALM = [0xf4f0e8, 0x20222c, 0x3a5a9a, 0x8a8e9c, 0x6a3a4a, 0x2f5a4a, 0xc8a888].map(hex);
const DENIM = [0x3a5a96, 0x24345e, 0x6a92c4, 0x20222c].map(hex), CLOTH = [0xe0d0ac, 0x2a2c38, 0x5c4a3e, 0xf0ece0, 0x4a5a4a].map(hex);
const chance = (p: number): boolean => Math.random() < p;
export function randomLook(): Look {
  const fem = chance(0.48), skin = pick(SKINS), dark = SKINS.indexOf(skin) > 3, kind = Math.random(), w: Extra[] = [];
  const l: Look = {
    fem, big: fem ? rand(0.9, 0.98) : rand(0.96, 1.05), bulk: fem ? rand(0.95, 1.1) : chance(0.2) ? rand(1.12, 1.26) : rand(0.94, 1.06), skin, hair: chance(0.05) ? pick(WILD) : dark ? pick(HAIRS.slice(0, 2)) : pick(HAIRS),
    shirt: pick(BRIGHT), acc: pick([hex(0xf4f0e8), hex(0x20222c), pick(BRIGHT)]), pants: pick(DENIM), shoes: pick([hex(0xf0ecec), hex(0x24222c), hex(0xd83a4a), hex(0x3a6ae0)]), feet: 'sneakers', top: 'tee', legs: 'jeans',
    cut: fem ? pick<HairKind>(dark ? ['afro', 'curls', 'bun', 'pony', 'long'] : ['long', 'long', 'bob', 'pony', 'bun']) : pick<HairKind>(dark ? ['crop', 'crop', 'afro', 'bald', 'curls'] : ['crop', 'crop', 'slick', 'curls', 'mullet', 'bald']), pat: 0, with: w,
  };
  if (fem) {
    if (kind < 0.24) { l.top = 'dress'; l.legs = 'none'; l.pat = pick([0, 1, 1]); }
    else if (kind < 0.46) { l.top = 'crop'; l.legs = pick<Legs>(['shorts', 'skirt', 'jeans']); }
    else if (kind < 0.62) { l.top = 'tank'; l.legs = pick<Legs>(['shorts', 'skirt', 'jeans']); }
    else if (kind < 0.84) { l.top = 'tee'; l.legs = pick<Legs>(['jeans', 'jeans', 'skirt', 'shorts']); l.pat = pick([0, 0, 2]); }
    else { l.top = 'jacket'; l.shirt = pick(CALM); l.legs = 'jeans'; }
    if (chance(0.12)) { l.lid = 'straw'; l.hat = hex(0xe8c888); }
  } else {
    if (kind < 0.24) { l.top = 'shirt'; l.pat = 1; l.legs = pick<Legs>(['shorts', 'pants']); }
    else if (kind < 0.5) { l.top = 'tee'; l.legs = pick<Legs>(['jeans', 'jeans', 'shorts', 'cargo']); l.pat = pick([0, 0, 2, 4]); }
    else if (kind < 0.62) { l.top = 'polo'; l.legs = pick<Legs>(['pants', 'shorts']); l.pat = pick([0, 0, 2]); }
    else if (kind < 0.74) { l.top = 'tank'; l.legs = pick<Legs>(['shorts', 'jeans']); }
    else if (kind < 0.84) { l.top = 'suit'; l.shirt = pick([0x2a2c3c, 0xe8dcc8, 0x3a4a78, 0xf0a8c0].map(hex)); l.pants = l.shirt; l.legs = 'pants'; l.acc = pick(BRIGHT); l.shoes = hex(0x2a1a18); l.feet = 'boots'; }
    else if (kind < 0.93) { l.top = 'hoodie'; l.shirt = pick([...CALM, ...BRIGHT]); }
    else { l.top = 'none'; l.legs = 'shorts'; l.pants = pick(BRIGHT); }
    if (chance(0.3)) w.push(pick(['beard', 'beard', 'moustache'] as const));
    if (l.top !== 'suit' && chance(0.2)) { l.lid = pick(['cap', 'cap', 'back', 'beanie'] as const); l.hat = pick([...BRIGHT, ...CALM]); }
  }
  if (l.legs === 'pants' && l.top !== 'suit') l.pants = pick(CLOTH);
  if (l.legs === 'shorts' && l.top !== 'none') l.pants = pick([...DENIM, ...CLOTH]);
  if (l.legs === 'skirt') l.pants = pick([...DENIM, ...BRIGHT]);
  if (l.lid !== 'straw' && chance(0.22)) w.push('shades');
  if (l.top !== 'suit' && l.top !== 'jacket' && chance(0.12)) { w.push('pack'); l.vest = undefined; l.gear = pick([...BRIGHT, ...CALM]); }
  if (chance(0.2)) w.push('watch');
  return l;
}
export interface Look { gear?: Col }
export const HERO: Look = { skin: hex(0xd89464), hair: hex(0x1c1216), shirt: hex(0x14b0b8), acc: hex(0xf8f4ec), pants: hex(0xeee6d4), shoes: hex(0xf05088), big: 1.03, bulk: 1, top: 'shirt', legs: 'pants', feet: 'sneakers', cut: 'slick', pat: 1, with: ['chain', 'watch', 'belt'] };
export const COP: Look = { skin: SKINS[1], hair: HAIRS[1], shirt: hex(0x3a62b4), acc: hex(0x101428), pants: hex(0x1a2244), shoes: hex(0x101018), hat: hex(0x1e2c5c), big: 1.04, bulk: 1.06, top: 'uniform', legs: 'pants', feet: 'boots', cut: 'crop', lid: 'officer', with: ['duty', 'shades'] };
export const copLook = (): Look => { const fem = chance(0.3); return { ...COP, fem, skin: pick(SKINS), hair: pick(HAIRS.slice(0, 4)), big: fem ? 0.97 : rand(1, 1.06), bulk: fem ? 1 : rand(1, 1.16), cut: fem ? 'pony' : 'crop', with: chance(0.5) ? ['duty', 'shades'] : ['duty'] }; };
export const SWAT: Look = { ...COP, shirt: hex(0x2c3040), pants: hex(0x262a38), hat: hex(0x3a4050), vest: hex(0x4a5064), big: 1.08, bulk: 1.1, top: 'long', legs: 'cargo', lid: 'helmet', with: ['police', 'duty'] };
export const gangLook = (c: number): Look => {
  const l = randomLook(), q = Math.random();
  Object.assign(l, { fem: false, big: rand(0.98, 1.07), bulk: rand(1, 1.15), cut: pick<HairKind>(['crop', 'bald', 'mohawk', 'slick', 'mullet']), shirt: hex(c), acc: pick([hex(0xf4f0e8), hex(0x18161e)]), pants: pick([hex(0x20222c), hex(0x24345e)]), shoes: hex(0xf0ecec), pat: 0, vest: undefined, feet: 'sneakers' });
  l.with = ['chain']; if (chance(0.4)) l.with.push('beard'); if (chance(0.35)) l.with.push('shades');
  l.top = q < 0.35 ? 'jacket' : q < 0.6 ? 'tank' : q < 0.8 ? 'hoodie' : 'tee';
  l.legs = chance(0.6) ? 'jeans' : 'cargo';
  l.lid = chance(0.7) ? pick(['band', 'band', 'back', 'beanie'] as const) : undefined; l.hat = hex(c);
  return l;
};
/** hired help in matching gear */
export const crewLook = (shirt: number, vest: number): Look => ({ ...randomLook(), fem: false, big: 1.03, bulk: 1.08, cut: 'crop', lid: undefined, shirt: hex(shirt), pants: hex(0x20222c), vest: hex(vest), top: 'long', legs: 'cargo', feet: 'boots', shoes: hex(0x18161e), pat: 0, with: ['shades', 'belt'] });
/** the three job givers always look the same */
export const CONTACTS: Record<string, Look> = {
  ROSA: { fem: true, skin: hex(0xd08e5c), hair: hex(0x3a1420), shirt: hex(0xe8305a), acc: hex(0xf8f4ec), pants: hex(0x24222e), shoes: hex(0xf4f0e8), big: 0.97, bulk: 1.02, top: 'dress', legs: 'none', feet: 'sneakers', cut: 'long', pat: 1, with: ['chain', 'watch'] },
  WRENCH: { skin: hex(0x8a5230), hair: hex(0x1a1214), shirt: hex(0x3a5a9a), acc: hex(0xf0ece0), pants: hex(0x2c4078), shoes: hex(0x5a3620), hat: hex(0xf0a020), big: 1.08, bulk: 1.18, top: 'tank', legs: 'cargo', feet: 'boots', cut: 'crop', lid: 'back', with: ['beard', 'belt'] },
  MOJITO: { skin: hex(0xe8ac7c), hair: hex(0xe0dce0), shirt: hex(0x34c884), acc: hex(0xffd84a), pants: hex(0xf4ead8), shoes: hex(0xd03a4a), big: 1.03, bulk: 1.1, top: 'suit', legs: 'pants', feet: 'boots', cut: 'slick', with: ['shades', 'moustache', 'watch'] },
};
/** colours in slot order */
export const slots = (l: Look): Col[] => [l.skin, l.shirt, l.acc, l.pants, l.shoes, l.hair, l.hat ?? l.shirt, l.vest ?? l.gear ?? l.acc];
