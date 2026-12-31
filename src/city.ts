import * as THREE from 'three';
import { Colliders } from './collide';
import { Geo, W, hex, type Col } from './geo';
import { SKY_GLSL, SKY_U, U, pickU, worldMat } from './mats';
import { PROPS, type PropName } from './props';
import { Signs } from './signs';
import { T } from './tiles';
import { clamp, lerp, rng, rpick, type Rng } from './util';

export const XS = [-330, -240, -150, -60, 30, 120, 210];
export const ZS = [-315, -225, -135, -45, 45, 135, 225, 315];
export const HW = 8;
export const SW = 4;
export const CURB = 0.15;
export const SEA = -1.15;
export const PIER_Z = 0;
const LAND = { x0: -346, x1: 232, z0: -331, z1: 331 };
const PIER = { x0: 232, x1: 392, w: 13 };

/** rows run north to south, columns bay to beach */
const ZONES = ['SSSAAH', 'SSAMMH', 'SADDMH', 'AMDDDH', 'APDDMH', 'IMMAMH', 'IIXXMH'];

export interface Breakable { name: PropName; mesh: THREE.InstancedMesh; i: number; x: number; y: number; z: number; r: number; h: number; alive: boolean; lamp: boolean }
export interface Corona { x: number; y: number; z: number; c: Col; s: number; blink: number; owner?: Breakable }
export interface Ramp { x: number; z: number; yaw: number; w: number; l: number; h: number }
export interface Signal { x: number; z: number; fx: number; fz: number; node: number; axis: number }
export interface Place { x: number; z: number; face: number }

const PASTEL = [0xf7b9c4, 0xa8e0d8, 0xf9d9a0, 0xb9d3f2, 0xf5f0e4, 0xd6c0ee, 0xf6c8a4, 0xc4ecb8].map(hex);
const STUCCO = [0xe8d5b8, 0xd9b99a, 0xc9d3d6, 0xe6c6b2, 0xb8c9b0, 0xdedede, 0xd8a890, 0xa9b8c9].map(hex);
const NEON = [0xff2f8a, 0x21e6ff, 0xffb020, 0x9a4dff, 0x3dffa0, 0xff4a30].map(hex);
const DARK = hex(0x30323a);

export class City {
  readonly col = new Colliders();
  readonly group = new THREE.Group();
  readonly breakables: Breakable[] = [];
  readonly coronas: Corona[] = [];
  readonly ramps: Ramp[] = [];
  readonly signals: Signal[] = [];
  readonly parking: { x: number; z: number; yaw: number }[] = [];
  readonly places: Record<string, Place> = {};
  /** colliders used by the minimap (building footprints with height) */
  readonly footprints: { x0: number; z0: number; x1: number; z1: number; h: number; c: Col }[] = [];
  readonly signs = new Signs();
  wheel!: THREE.Object3D;
  water!: THREE.Mesh;
  private chunks = new Map<string, Geo>();
  private inst = new Map<PropName, { m: THREE.Matrix4; x: number; y: number; z: number; s: number }[]>();
  private lamp = new Float32Array(1024 * 1024 * 3);
  private brkGrid = new Map<number, Breakable[]>();

  constructor() {
    this.ground();
    this.streets();
    for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) this.block(i, j);
    this.beach();
    this.pier();
    this.bridge();
    this.skyline();
    this.edges();
    this.finish();
  }

  // ------------------------------------------------------------- queries
  zone(x: number, z: number): string {
    const i = clamp(Math.floor((x - XS[0]) / 90), 0, 5), j = clamp(Math.floor((z - ZS[0]) / 90), 0, 6);
    return x > 215 ? 'B' : ZONES[j][i];
  }
  areaName(x: number, z: number): string {
    if (x > 232) return Math.abs(z - PIER_Z) < 20 && x > 270 ? 'Starfish Pier' : 'Coral Beach';
    const n: Record<string, string> = { S: 'Palm Heights', A: 'Little Havana Row', M: 'Midtown', D: 'Downtown', H: 'Ocean Drive', I: 'Ironside', X: 'Port Marlin', P: 'Bayfront Park', B: 'Ocean Drive' };
    return n[this.zone(x, z)];
  }
  onRoad(x: number, z: number): boolean {
    if (x < XS[0] - HW || x > XS[6] + HW || z < ZS[0] - HW || z > ZS[7] + HW) return false;
    for (const a of XS) if (Math.abs(x - a) < HW) return true;
    for (const a of ZS) if (Math.abs(z - a) < HW) return true;
    return false;
  }
  baseY(x: number, z: number): number {
    if (x > PIER.x0 && x < PIER.x1 && Math.abs(z - PIER_Z) < PIER.w) return lerp(CURB, 1.3, clamp((x - PIER.x0) / 22, 0, 1));
    if (x > LAND.x1) return z > LAND.z0 && z < LAND.z1 ? (x < 240 ? CURB : CURB - Math.pow(clamp((x - 240) / 60, 0, 3), 1.25) * 2.5) : -4;
    if (x < LAND.x0 || z < LAND.z0 || z > LAND.z1) {
      if (z < LAND.z0 && z > -900 && Math.abs(x - XS[4]) < 9) return this.deckY(z);
      return -4;
    }
    return this.onRoad(x, z) ? 0 : CURB;
  }
  private deckY(z: number): number {
    return Math.sin(clamp((LAND.z0 - z) / 560, 0, 1) * Math.PI) * 16;
  }
  groundY(x: number, z: number, y = 0.5): number {
    let g = this.baseY(x, z);
    for (const r of this.ramps) {
      const dx = x - r.x, dz = z - r.z;
      if (dx * dx + dz * dz > 200) continue;
      const s = Math.sin(r.yaw), c = Math.cos(r.yaw), f = dx * s + dz * c, l = dx * c - dz * s;
      if (Math.abs(l) < r.w / 2 && f > -r.l / 2 && f < r.l / 2) {
        const h = g + ((f + r.l / 2) / r.l) * r.h;
        if (h < y + 1) g = Math.max(g, h);
      }
    }
    return Math.max(g, this.col.top(x, z, y));
  }
  surface(x: number, z: number): 'road' | 'grass' | 'sand' | 'water' | 'walk' {
    if (this.baseY(x, z) < SEA) return 'water';
    if (x > 236 && Math.abs(z - PIER_Z) > PIER.w) return 'sand';
    if (this.onRoad(x, z)) return 'road';
    const q = this.zone(x, z);
    return (q === 'S' || q === 'P') && !this.sidewalk(x, z) ? 'grass' : 'walk';
  }
  sidewalk(x: number, z: number): boolean {
    for (const a of XS) if (Math.abs(x - a) < HW + SW) return true;
    for (const a of ZS) if (Math.abs(z - a) < HW + SW) return true;
    return false;
  }
  breakNear(x: number, z: number, r: number, f: (b: Breakable) => void): void {
    const c = Math.floor(x / 12), d = Math.floor(z / 12);
    for (let j = d - 1; j <= d + 1; j++) for (let i = c - 1; i <= c + 1; i++) for (const b of this.brkGrid.get(j * 1000 + i) ?? []) if (b.alive && Math.hypot(b.x - x, b.z - z) < r + b.r) f(b);
  }
  breakProp(b: Breakable): void {
    b.alive = false;
    b.mesh.setMatrixAt(b.i, new THREE.Matrix4().makeScale(0, 0, 0));
    b.mesh.instanceMatrix.needsUpdate = true;
  }

  // -------------------------------------------------------------- helpers
  private g(x: number, z: number): Geo {
    const k = `${Math.floor(x / 90)},${Math.floor(z / 90)}`;
    let g = this.chunks.get(k);
    if (!g) this.chunks.set(k, (g = new Geo()));
    return g;
  }
  private put(n: PropName, x: number, z: number, rot = 0, s = 1, y = this.baseY(x, z)): void {
    let l = this.inst.get(n);
    if (!l) this.inst.set(n, (l = []));
    l.push({ m: new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot), new THREE.Vector3(s, s, s)), x, y, z, s });
    const d = PROPS[n];
    if (d.solid) {
      const sw = Math.abs(Math.sin(rot)) > 0.7, a = sw ? d.solid[1] : d.solid[0], b = sw ? d.solid[0] : d.solid[1];
      this.col.add(x - a * s, z - b * s, x + a * s, z + b * s, y, y + d.solid[2] * s);
    }
    if (n === 'lamp') {
      const fx = Math.sin(rot), fz = Math.cos(rot);
      this.light(x + fx * 2.4, z + fz * 2.4, 12, [1, 0.62, 0.3], 0.95);
      this.coronas.push({ x: x + fx * 2.4, y: y + 7.95, z: z + fz * 2.4, c: [1, 0.66, 0.34], s: 1.5, blink: 0 });
    } else if (n === 'lamp2') {
      this.light(x, z, 9, [1, 0.72, 0.42], 0.75);
      this.coronas.push({ x, y: y + 3.95, z, c: [1, 0.74, 0.45], s: 1.1, blink: 0 });
    }
  }
  /** adds a pool of light to the city light map, which every surface samples at night */
  light(x: number, z: number, r: number, c: Col, k: number): void {
    const s = 1024 / 800, cx = (x + 400) * s, cz = (z + 400) * s, R = r * s;
    for (let j = Math.max(0, Math.floor(cz - R)); j <= Math.min(1023, cz + R); j++)
      for (let i = Math.max(0, Math.floor(cx - R)); i <= Math.min(1023, cx + R); i++) {
        const d = Math.hypot(i - cx, j - cz) / R;
        if (d >= 1) continue;
        const a = (1 - d) * (1 - d) * (1 + 2 * d) * k, o = (j * 1024 + i) * 3;
        this.lamp[o] += c[0] * a;
        this.lamp[o + 1] += c[1] * a;
        this.lamp[o + 2] += c[2] * a;
      }
  }
  private solid(x0: number, z0: number, x1: number, z1: number, h: number, c: Col = STUCCO[0], y0 = -1): void {
    this.col.add(x0, z0, x1, z1, y0, h);
    if (h > 3 && y0 < 2) this.footprints.push({ x0, z0, x1, z1, h, c });
  }
  /** neon tube running around a roof line */
  private neonRing(g: Geo, x0: number, z0: number, x1: number, z1: number, y: number, c: Col, t = 0.14): void {
    const o = { side: T.neon, c };
    g.box(x0 - t, y, z1, x1 + t, y + t, z1 + t, o);
    g.box(x0 - t, y, z0 - t, x1 + t, y + t, z0, o);
    g.box(x1, y, z0, x1 + t, y + t, z1, o);
    g.box(x0 - t, y, z0, x0, y + t, z1, o);
  }
  private roofStuff(g: Geo, x0: number, z0: number, x1: number, z1: number, y: number, r: Rng, pc: Col): void {
    const t = 0.35;
    // parapet
    g.box(x0, y, z0, x1, y + 0.9, z0 + t, { side: T.concrete, c: pc });
    g.box(x0, y, z1 - t, x1, y + 0.9, z1, { side: T.concrete, c: pc });
    g.box(x0, y, z0 + t, x0 + t, y + 0.9, z1 - t, { side: T.concrete, c: pc });
    g.box(x1 - t, y, z0 + t, x1, y + 0.9, z1 - t, { side: T.concrete, c: pc });
    g.flat(x0 + t, z0 + t, x1 - t, z1 - t, y + 0.02, T.gravel, W);
    const w = x1 - x0, d = z1 - z0;
    for (let k = 0; k < 2 + r() * 4; k++) {
      const x = x0 + 2 + r() * (w - 5), z = z0 + 2 + r() * (d - 5), s = 0.8 + r() * 1.1;
      g.box(x, y, z, x + s * 1.5, y + s, z + s, { side: T.corrugated, top: T.metal });
    }
    if (r() < 0.55 && w > 11 && d > 11) {
      const x = x0 + w * (0.3 + r() * 0.3), z = z0 + d * (0.3 + r() * 0.3);
      g.box(x, y, z, x + 4, y + 3, z + 3.4, { side: T.concrete, top: T.gravel, c: pc });
    }
    if (r() < 0.3 && y > 14) {
      const x = x0 + w * 0.3, z = z0 + d * 0.65;
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) g.beam([x + a, y, z + b], [x + a * 0.8, y + 2.6, z + b * 0.8], 0.09, T.metal, DARK);
      g.cyl(x, z, y + 2.5, y + 5.2, 1.5, 1.5, 10, T.wood, hex(0xc0a080));
      g.cyl(x, z, y + 5.2, y + 6.3, 1.65, 0.05, 10, T.metal, hex(0x6a5a50));
    }
  }
  /** a sloped fabric awning on the given wall. face: 0 +z, 1 +x, 2 -z, 3 -x */
  private awning(g: Geo, face: number, wall: number, a0: number, a1: number, y: number, c: Col, c2: Col, out = 1.5): void {
    const n = Math.max(2, Math.round((a1 - a0) / 0.8)), s = face === 0 || face === 1 ? 1 : -1;
    const P = (a: number, o: number, yy: number): [number, number, number] => (face % 2 === 0 ? [a, yy, wall + s * o] : [wall + s * o, yy, a]);
    const flip = face === 0 || face === 3;
    for (let i = 0; i < n; i++) {
      const u = lerp(a0, a1, i / n), v = lerp(a0, a1, (i + 1) / n), k = i % 2 ? c : c2;
      const [p, q] = flip ? [u, v] : [v, u];
      g.quad(P(p, out, y), P(q, out, y), P(q, 0, y + 0.9), P(p, 0, y + 0.9), T.stucco, k);
      g.quad(P(p, out, y - 0.35), P(q, out, y - 0.35), P(q, out, y), P(p, out, y), T.stucco, k);
      g.quad(P(q, out, y - 0.02), P(p, out, y - 0.02), P(p, 0, y + 0.86), P(q, 0, y + 0.86), T.stucco, [k[0] * 0.5, k[1] * 0.5, k[2] * 0.5]);
    }
  }

  // --------------------------------------------------------------- ground
  private ground(): void {
    for (let j = 0; j < ZS.length; j++)
      for (let i = 0; i < XS.length; i++) {
        const x = XS[i], z = ZS[j], g = this.g(x, z);
        g.flat(x - HW, z - HW, x + HW, z + HW, 0, T.asphalt, W);
        // road legs to the east and south; road colour carries (half width / 16)
        const c: Col = [HW / 16, 0, 0], cw = 3.2;
        if (i < XS.length - 1) {
          const a = x + HW, b = XS[i + 1] - HW;
          this.roadX(g, a, a + cw, z, T.cross, c);
          this.roadX(g, a + cw, b - cw, z, T.road, c);
          this.roadX(g, b - cw, b, z, T.cross, c);
        }
        if (j < ZS.length - 1) {
          const a = z + HW, b = ZS[j + 1] - HW;
          this.roadZ(g, x, a, a + cw, T.cross, c);
          this.roadZ(g, x, a + cw, b - cw, T.road, c);
          this.roadZ(g, x, b - cw, b, T.cross, c);
        }
      }
    // sidewalks and lots
    for (let j = 0; j < 7; j++)
      for (let i = 0; i < 6; i++) {
        const x0 = XS[i] + HW, x1 = XS[i + 1] - HW, z0 = ZS[j] + HW, z1 = ZS[j + 1] - HW;
        const g = this.g((x0 + x1) / 2, (z0 + z1) / 2), zn = ZONES[j][i];
        this.pad(g, x0, z0, x1, z1, zn === 'H' ? T.paver : T.sidewalk, zn === 'S' || zn === 'P' ? T.grass : zn === 'I' || zn === 'X' ? T.asphalt : T.concrete);
      }
    const e = LAND;
    // outer strips between the ring road and the sea wall
    for (let j = -1; j < 8; j++) {
      const a = j < 0 ? e.z0 : ZS[j] + (j < 0 ? 0 : -HW), b = j === 7 ? e.z1 : j < 0 ? ZS[0] - HW : ZS[j + 1] - HW;
      if (b <= a) continue;
      this.strip(e.x0, a, XS[0] - HW, b, T.sidewalk);
      this.strip(XS[6] + HW, a, e.x1, b, T.paver);
    }
    for (let i = 0; i < 6; i++) {
      this.strip(XS[i] - HW, e.z0, XS[i + 1] - HW, ZS[0] - HW, T.sidewalk);
      this.strip(XS[i] - HW, ZS[7] + HW, XS[i + 1] - HW, e.z1, T.sidewalk);
    }
    this.strip(XS[6] - HW, e.z0, XS[6] + HW, ZS[0] - HW, T.sidewalk);
    this.strip(XS[6] - HW, ZS[7] + HW, XS[6] + HW, e.z1, T.sidewalk);
  }
  private roadX(g: Geo, x0: number, x1: number, z: number, l: number, c: Col): void {
    const n: [number, number, number] = [0, 1, 0];
    const a = g.vert([x0, 0, z + HW], n, -HW, x0, c, l), b = g.vert([x1, 0, z + HW], n, -HW, x1, c, l), d = g.vert([x1, 0, z - HW], n, HW, x1, c, l), e = g.vert([x0, 0, z - HW], n, HW, x0, c, l);
    g.idx.push(a, b, d, a, d, e);
  }
  private roadZ(g: Geo, x: number, z0: number, z1: number, l: number, c: Col): void {
    const n: [number, number, number] = [0, 1, 0];
    const a = g.vert([x - HW, 0, z1], n, -HW, z1, c, l), b = g.vert([x + HW, 0, z1], n, HW, z1, c, l), d = g.vert([x + HW, 0, z0], n, HW, z0, c, l), e = g.vert([x - HW, 0, z0], n, -HW, z0, c, l);
    g.idx.push(a, b, d, a, d, e);
  }
  private pad(g: Geo, x0: number, z0: number, x1: number, z1: number, walk: number, lot: number): void {
    const k = 0.28, cb = hex(0xc9c4bc);
    // curb ring
    g.box(x0, 0, z0, x1, CURB, z0 + k, { side: T.concrete, c: cb });
    g.box(x0, 0, z1 - k, x1, CURB, z1, { side: T.concrete, c: cb });
    g.box(x0, 0, z0 + k, x0 + k, CURB, z1 - k, { side: T.concrete, c: cb });
    g.box(x1 - k, 0, z0 + k, x1, CURB, z1 - k, { side: T.concrete, c: cb });
    const s = SW, a = x0 + k, b = x1 - k, c = z0 + k, d = z1 - k;
    g.flat(a, c, b, z0 + s, CURB, walk);
    g.flat(a, z1 - s, b, d, CURB, walk);
    g.flat(a, z0 + s, x0 + s, z1 - s, CURB, walk);
    g.flat(x1 - s, z0 + s, b, z1 - s, CURB, walk);
    g.flat(x0 + s, z0 + s, x1 - s, z1 - s, CURB, lot, lot === T.concrete ? hex(0xbfb8b0) : W);
  }
  private strip(x0: number, z0: number, x1: number, z1: number, l: number): void {
    const g = this.g((x0 + x1) / 2, (z0 + z1) / 2);
    g.box(x0, 0, z0, x1, CURB, z1, { side: T.concrete, top: T.concrete, c: hex(0xc9c4bc), noTop: true });
    g.flat(x0, z0, x1, z1, CURB, l);
  }

  private streets(): void {
    const r = rng(77);
    const node = (i: number, j: number): number => j * XS.length + i;
    for (let j = 0; j < ZS.length; j++)
      for (let i = 0; i < XS.length; i++) {
        const dirs: [number, number, number, boolean][] = [[0, 1, 0, j > 0], [0, -1, 0, j < ZS.length - 1], [1, 0, 1, i > 0], [-1, 0, 1, i < XS.length - 1]];
        for (const [fx, fz, axis, ok] of dirs) {
          if (!ok) continue;
          const rx = -fz, rz = fx;
          const x = XS[i] + fx * (HW + 1.1) + rx * (HW + 1.1), z = ZS[j] + fz * (HW + 1.1) + rz * (HW + 1.1);
          this.put('signal', x, z, Math.atan2(-rx, -rz));
          this.signals.push({ x, z, fx, fz, node: node(i, j), axis });
        }
      }
    // both kerbs of every block edge get trees, lamps and street furniture
    const line = (x: number, z: number, dx: number, dz: number, nx: number, nz: number, zn: string): void => {
      const rot = Math.atan2(nx, nz), deco = zn === 'H' || zn === 'B';
      const L = 74;
      for (let k = 0; k < 9; k++) {
        const t = 5 + (k / 8) * (L - 10), px = x + dx * t, pz = z + dz * t;
        if (this.nearPier(px, pz)) continue;
        if (k % 4 === 1) {
          if (deco) this.put('lamp2', px, pz, rot);
          else this.put('lamp', px, pz, rot);
        } else if (deco || zn === 'D' || zn === 'P' ? k % 2 === 0 : k % 4 === 3) {
          const tree: PropName = deco ? rpick(r, ['palmA', 'palmB', 'palmA'] as const) : zn === 'S' || zn === 'A' ? rpick(r, ['treeA', 'treeC', 'palmC', 'treeB'] as const) : zn === 'I' || zn === 'X' ? 'bollard' : rpick(r, ['palmA', 'treeB', 'palmC', 'treeA'] as const);
          this.put(tree, px, pz, r() * 6, 0.85 + r() * 0.3);
        } else {
          const q = r();
          if (q < 0.16) this.put('hydrant', px, pz, rot);
          else if (q < 0.34) this.put('bin', px, pz, rot);
          else if (q < 0.46) this.put('news', px, pz, rot + Math.PI);
          else if (q < 0.6) this.put('bench', px - nx * 0.7, pz - nz * 0.7, rot);
          else if (q < 0.68) this.put('mailbox', px, pz, rot + Math.PI);
          else if (q < 0.73 && zn !== 'S') this.put('busstop', px - nx * 1.2, pz - nz * 1.2, rot);
          else if (zn === 'M' || zn === 'D') this.put('meter', px, pz, rot);
        }
      }
    };
    for (let j = 0; j < 7; j++)
      for (let i = 0; i < 6; i++) {
        const x0 = XS[i] + HW, x1 = XS[i + 1] - HW, z0 = ZS[j] + HW, z1 = ZS[j + 1] - HW, zn = ZONES[j][i], o = 0.95;
        line(x0, z0 + o, 1, 0, 0, -1, zn);
        line(x0, z1 - o, 1, 0, 0, 1, zn);
        line(x0 + o, z0, 0, 1, -1, 0, zn);
        line(x1 - o, z0, 0, 1, 1, 0, zn);
      }
    for (let j = 0; j < 7; j++) {
      line(XS[6] + HW + 1, ZS[j] + HW, 0, 1, -1, 0, 'B');
      line(XS[0] - HW - 1, ZS[j] + HW, 0, 1, 1, 0, 'P');
    }
    for (let i = 0; i < 6; i++) {
      line(XS[i] + HW, ZS[0] - HW - 1, 1, 0, 0, 1, 'M');
      line(XS[i] + HW, ZS[7] + HW + 1, 1, 0, 0, -1, i < 4 ? 'I' : 'M');
    }
  }
  private nearPier(x: number, z: number): boolean {
    return x > 215 && Math.abs(z - PIER_Z) < 15;
  }

  // --------------------------------------------------------------- blocks
  private block(i: number, j: number): void {
    const x0 = XS[i] + HW + SW, x1 = XS[i + 1] - HW - SW, z0 = ZS[j] + HW + SW, z1 = ZS[j + 1] - HW - SW;
    const r = rng(i * 131 + j * 7919 + 5), g = this.g((x0 + x1) / 2, (z0 + z1) / 2);
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    switch (ZONES[j][i]) {
      case 'D': return this.downtown(g, x0, z0, x1, z1, r, i, j);
      case 'M': return this.midtown(g, x0, z0, x1, z1, r, i, j);
      case 'A': return this.apartments(g, x0, z0, x1, z1, r, i, j);
      case 'H': return this.hotels(g, x0, z0, x1, z1, r, j);
      case 'S': return this.suburb(g, x0, z0, x1, z1, r, i, j);
      case 'I': return this.industry(g, x0, z0, x1, z1, r, i, j);
      case 'X': return this.port(g, x0, z0, x1, z1, r, i);
      default: return this.park(g, cx, cz, x0, z0, x1, z1, r);
    }
  }

  private tower(g: Geo, x0: number, z0: number, x1: number, z1: number, h: number, r: Rng, neon: Col): void {
    const lay = rpick(r, [T.glassA, T.glassA, T.glassB, T.glassC, T.officeB, T.officeA]);
    const glass = lay <= T.glassC, c: Col = glass ? W : rpick(r, STUCCO), pier: Col = glass ? hex(rpick(r, [0x4a5260, 0xd5dade, 0x3a3440])) : c;
    const FL = 3.5, pod = 6;
    this.solid(x0, z0, x1, z1, h, c);
    // lobby with a canopy ledge
    g.walls(x0 + 0.6, CURB, z0 + 0.6, x1 - 0.6, pod, z1 - 0.6, T.lobby, W, 5, 6, r());
    g.box(x0 - 0.4, pod - 0.5, z0 - 0.4, x1 + 0.4, pod, z1 + 0.4, { side: T.concrete, c: pier });
    this.neonRing(g, x0 - 0.4, z0 - 0.4, x1 + 0.4, z1 + 0.4, pod - 0.34, neon, 0.1);
    for (const [x, z] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) g.box(x - 0.5, CURB, z - 0.5, x + 0.5, pod - 0.5, z + 0.5, { side: T.concrete, c: pier });
    let a = x0, b = z0, d = x1, e = z1, y = pod;
    const steps = h > 60 ? 3 : h > 34 ? 2 : 1;
    for (let s = 0; s < steps; s++) {
      const top = s === steps - 1 ? h : pod + Math.round(((h - pod) * (s === 0 ? 0.55 : 0.82)) / FL) * FL;
      g.walls(a, y, b, d, top, e, lay, c, 3.6, FL, r());
      // piers break the curtain wall into bays and catch the sun
      const n = Math.max(2, Math.round((d - a) / 7.2)), m = Math.max(2, Math.round((e - b) / 7.2));
      for (let k = 0; k <= n; k++) { const x = lerp(a, d, k / n); for (const [z, q] of [[b, -1], [e, 1]]) g.box(x - 0.25, y, z + (q < 0 ? -0.35 : 0), x + 0.25, top, z + (q < 0 ? 0 : 0.35), { side: T.concrete, c: pier }); }
      for (let k = 0; k <= m; k++) { const z = lerp(b, e, k / m); for (const [x, q] of [[a, -1], [d, 1]]) g.box(x + (q < 0 ? -0.35 : 0), y, z - 0.25, x + (q < 0 ? 0 : 0.35), top, z + 0.25, { side: T.concrete, c: pier }); }
      g.box(a - 0.35, top, b - 0.35, d + 0.35, top + 0.8, e + 0.35, { side: T.concrete, top: T.gravel, c: pier, tc: W });
      this.neonRing(g, a - 0.35, b - 0.35, d + 0.35, e + 0.35, top + 0.4, neon, 0.22);
      y = top;
      const k = 0.11 * (d - a);
      if (s < steps - 1) { a += k; d -= k; b += k; e -= k; }
    }
    const cx = (a + d) / 2, cz = (b + e) / 2, q = r();
    if (q < 0.45) {
      g.box(cx - 3.5, y, cz - 3.5, cx + 3.5, y + 5, cz + 3.5, { side: T.corrugated, top: T.gravel, c: pier });
      g.cyl(cx, cz, y + 5, y + 21, 0.3, 0.05, 6, T.metal, W);
      this.coronas.push({ x: cx, y: y + 21, z: cz, c: [1, 0.05, 0.05], s: 4, blink: 1 });
    } else if (q < 0.75) {
      // lit pyramid crown
      const k = Math.min(d - a, e - b) * 0.42;
      for (let s = 0; s < 4; s++) { const w = k * (1 - s * 0.24); g.box(cx - w, y + s * 2.4, cz - w, cx + w, y + s * 2.4 + 2.4, cz + w, { side: T.concrete, c: pier }); this.neonRing(g, cx - w, cz - w, cx + w, cz + w, y + s * 2.4 + 2.1, neon, 0.2); }
      this.coronas.push({ x: cx, y: y + 11, z: cz, c: [1, 0.05, 0.05], s: 4, blink: 1 });
    } else {
      this.roofStuff(g, a, b, d, e, y + 0.8, r, pier);
      g.cyl(cx, cz, y + 0.8, y + 1.6, 6, 6, 16, T.concrete, hex(0x707880));
      this.coronas.push({ x: d, y: y + 3, z: e, c: [1, 0.05, 0.05], s: 3, blink: 1 });
    }
    this.light(cx, cz, Math.max(x1 - x0, z1 - z0) * 0.9, neon, 0.22);
  }
  private downtown(g: Geo, x0: number, z0: number, x1: number, z1: number, r: Rng, i: number, j: number): void {
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    if ((i === 3 && j === 3) || (i === 2 && j === 2)) {
      // one landmark tower on a plaza
      const h = i === 3 ? 118 : 96, w = 19;
      g.flat(x0, z0, x1, z1, CURB + 0.01, T.tiles, W, 4);
      this.tower(g, cx - w, cz - w, cx + w, cz + w, h, r, NEON[i === 3 ? 0 : 1]);
      for (const [a, b] of [[-26, -26], [26, -26], [-26, 26], [26, 26]]) this.put('planter', cx + a, cz + b);
      for (let k = 0; k < 4; k++) { this.put('palmB', cx - 25 + k * 16.6, z1 - 3); this.put('palmB', cx - 25 + k * 16.6, z0 + 3); }
      for (const [a, b] of [[-27, 0], [27, 0], [0, 27], [0, -27]]) { this.put('bench', cx + a, cz + b, Math.atan2(a, b)); this.put('lamp2', cx + a * 0.9, cz + b * 0.9 + 6); }
      if (i === 3) this.places.tower = { x: cx, z: z1 + 1, face: 0 };
      return;
    }
    const m = 3;
    for (let a = 0; a < 2; a++)
      for (let b = 0; b < 2; b++) {
        const p = a ? cx + m : x0, q = b ? cz + m : z0, w = (x1 - x0) / 2 - m;
        if (i === 4 && j === 3 && a === 1 && b === 1) {
          this.bank(g, p, q, p + w, q + w);
          continue;
        }
        this.tower(g, p, q, p + w, q + w, 24 + Math.round(r() * r() * 17) * 3.5 + (r() < 0.4 ? 21 : 0), r, rpick(r, NEON));
      }
    this.put('dumpster', cx + 0.6, cz + 14, Math.PI / 2);
    this.put('dumpster', cx - 0.6, cz - 18, Math.PI / 2);
  }
  private bank(g: Geo, x0: number, z0: number, x1: number, z1: number): void {
    const h = 13, c = hex(0xe9e1d0);
    this.solid(x0, z0, x1 - 5, z1, h, c);
    g.walls(x0, CURB, z0, x1 - 5, h, z1, T.officeB, c, 4, 6.4, 0.3);
    g.box(x0 - 0.5, h, z0 - 0.5, x1 - 1, h + 2, z1 + 0.5, { side: T.concrete, top: T.gravel, c });
    for (let k = 0; k < 6; k++) { const z = lerp(z0 + 1.2, z1 - 1.2, k / 5); g.cyl(x1 - 2.2, z, CURB, h, 0.75, 0.62, 10, T.concrete, c); this.col.add(x1 - 2.8, z - 0.6, x1 - 1.6, z + 0.6, 0, h); }
    g.box(x1 - 5, CURB, z0, x1, CURB + 0.2, z1, { side: T.concrete, c });
    this.signs.add('FIRST VICE BANK', 'gold', x1 - 0.95, h + 1, (z0 + z1) / 2, 1, 1.5);
    this.places.bank = { x: x1 + 2.5, z: (z0 + z1) / 2, face: 1 };
    this.light(x1, (z0 + z1) / 2, 18, [1, 0.75, 0.4], 0.8);
  }

  private midtown(g: Geo, x0: number, z0: number, x1: number, z1: number, r: Rng, i: number, j: number): void {
    const names = ['PAWN', 'LIQUOR', 'DINER', 'TATTOO', 'ARCADE', 'PIZZA', 'RECORDS', 'NOODLES', 'CLUB 84', 'BAR', 'DELI', 'GYM', 'VIDEO', 'TACOS', 'CAFE', 'LOANS', 'SUSHI', 'DONUTS', 'COMICS', 'LAUNDRY'];
    const n = 4, w = (x1 - x0) / n, dep = 25;
    let k = Math.floor(r() * names.length);
    for (let side = 0; side < 2; side++)
      for (let a = 0; a < n; a++) {
        const p = x0 + a * w, q = p + w - (r() < 0.25 ? 1.8 : 0), zA = side ? z1 - dep : z0, zB = side ? z1 : z0 + dep, face = side ? 0 : 2, wall = side ? zB : zA;
        // named shops sit at fixed slots so missions and services can find them
        const sp = i === 3 && j === 1 && side === 1 && a === 1 ? 'GUNS' : i === 1 && j === 5 && side === 0 && a === 2 ? 'GUNS' : '';
        const fl = sp ? 1 : Math.floor(r() * 6) + (r() < 0.25 ? 4 : 1), gH = 4.2, h = gH + fl * 3.4;
        const c = rpick(r, STUCCO), lay = rpick(r, [T.aptBrick, T.aptStucco, T.officeA, T.aptBrick, T.officeB]), cc: Col = lay === T.aptBrick ? rpick(r, [W, hex(0xffe0c8), hex(0xd8c8d8)]) : c;
        this.solid(p, zA, q, zB, h, c);
        g.walls(p, CURB, zA, q, gH, zB, rpick(r, [T.shopA, T.shopB, T.shopC]), W, 4.1, 4.1, r());
        g.box(p - 0.15, gH, zA - 0.15, q + 0.15, gH + 0.35, zB + 0.15, { side: T.concrete, c });
        g.walls(p, gH + 0.35, zA, q, h, zB, lay, cc, 3.4, 3.4, r());
        this.roofStuff(g, p, zA, q, zB, h, r, c);
        const nm = sp || names[k++ % names.length], mid = (p + q) / 2, s = side ? 1 : -1, col = rpick(r, ['pink', 'cyan', 'amber', 'green', 'red', 'violet'] as const);
        if (r() < 0.6 || sp) this.awning(g, face, wall, p + 0.6, q - 0.6, 3.1, rpick(r, NEON).map((v) => v * 0.6 + 0.05) as Col, W);
        this.signs.add(nm, sp ? 'red' : col, mid, gH + 0.95, wall + s * 0.3, face, sp ? 1.5 : 1.15);
        this.light(mid, wall + s * 3, 11, this.signs.color(sp ? 'red' : col), 0.55);
        if (r() < 0.5 && fl > 1) this.signs.addVertical(rpick(r, ['HOTEL', 'BAR', 'LIVE', 'ROOMS', 'JAZZ', 'EATS']), rpick(r, ['pink', 'cyan', 'amber'] as const), p + 1.2, gH + 1.2, wall + s * 0.95, face);
        if (sp) this.places[this.places.guns ? 'guns2' : 'guns'] = { x: mid, z: wall + s * 2.2, face };
        // fire escape
        if (r() < 0.4 && fl > 1) for (let f = 1; f <= fl - 1; f++) { const y = gH + 0.35 + f * 3.4, ex = q - 4.5; g.box(ex, y, wall + (s > 0 ? 0 : -1.1), ex + 3, y + 0.08, wall + (s > 0 ? 1.1 : 0), { side: T.metal, c: DARK }); g.box(ex, y + 0.9, wall + s * 1.1 - 0.03, ex + 3, y + 0.96, wall + s * 1.1 + 0.03, { side: T.metal, c: DARK }); for (const t of [0, 1.5, 3]) g.box(ex + t - 0.03, y, wall + s * 1.1 - 0.03, ex + t + 0.03, y + 0.95, wall + s * 1.1 + 0.03, { side: T.metal, c: DARK }); g.beam([ex + 0.3, y - 3.3, wall + s * 0.7], [ex + 2.7, y, wall + s * 0.7], 0.06, T.metal, DARK); }
      }
    // rear parking court with billboards facing the avenue
    const a = z0 + dep, b = z1 - dep;
    g.flat(x0, a, x1, b, CURB + 0.01, T.asphalt);
    this.put('dumpster', x0 + 12, a + 1.2);
    this.put('dumpster', x0 + 40, b - 1.2);
    for (let t = 0; t < 4; t++) this.parking.push({ x: x0 + 20 + t * 9, z: (a + b) / 2 + (t % 2 ? 2.6 : -2.6), yaw: Math.PI / 2 });
    this.billboard(g, x1 - 2, (a + b) / 2, 1, r);
    this.put('lamp', x0 + 30, a + 0.8, 0);
    if (i === 1 && j === 3) { this.places.spray = { x: x0 - 2.5, z: (a + b) / 2, face: 3 }; g.box(x0, CURB, a, x0 + 0.3, 5, b, { side: T.garage, c: hex(0x40b8d8) }); this.solid(x0, a, x0 + 0.3, b, 5); this.signs.add('SPRAY N GO', 'cyan', x0 - 0.2, 6, (a + b) / 2, 3, 1.6); this.light(x0 - 4, (a + b) / 2, 14, NEON[1], 0.9); }
  }
  private billboard(g: Geo, x: number, z: number, face: number, r: Rng): void {
    for (const d of [-3, 3]) g.cyl(x, z + d, CURB, 7, 0.18, 0.18, 6, T.metal, DARK);
    g.box(x - 0.25, 7, z - 5.2, x + 0.25, 12, z + 5.2, { side: T.metal, c: DARK });
    this.signs.board(x + 0.28, 9.5, z, face, 10, 4.6, Math.floor(r() * 6));
    this.signs.board(x - 0.28, 9.5, z, 3, 10, 4.6, Math.floor(r() * 6));
    this.col.add(x - 0.3, z - 5.2, x + 0.3, z + 5.2, 7, 12);
    this.light(x + 5, z, 10, [0.9, 0.8, 1], 0.4);
  }

  private apartments(g: Geo, x0: number, z0: number, x1: number, z1: number, r: Rng, i: number, j: number): void {
    const cx = (x0 + x1) / 2;
    for (const [p, q] of [[x0 + 2, cx - 5], [cx + 5, x1 - 2]]) {
      const fl = 5 + Math.floor(r() * 6), h = CURB + fl * 3.3, c = rpick(r, r() < 0.5 ? PASTEL : STUCCO), za = z0 + 3, zb = z1 - 3, brick = r() < 0.3;
      this.solid(p, za, q, zb, h, c);
      g.walls(p, CURB, za, q, h, zb, brick ? T.aptBrick : T.aptBalcony, brick ? W : c, 4, 3.3, r());
      this.roofStuff(g, p, za, q, zb, h, r, c);
      if (!brick)
        for (let f = 1; f < fl; f++) {
          const y = CURB + f * 3.3, wall = W;
          for (const [x, s] of [[p, -1], [q, 1]]) {
            for (let t = 0; t < 5; t++) {
              const zc = za + 5 + t * ((zb - za - 10) / 4), a = x + (s < 0 ? -1.5 : 0), b = x + (s < 0 ? 0 : 1.5);
              g.box(a, y - 0.12, zc - 2, b, y + 0.06, zc + 2, { side: T.stucco, c: wall });
              const e = x + s * 1.47;
              g.box(Math.min(e, e - s * 0.06), y + 0.06, zc - 2, Math.max(e, e - s * 0.06), y + 0.95, zc + 2, { side: t % 2 ? T.stucco : T.darkglass, c });
            }
          }
        }
      // entrance canopies
      for (const [z, s] of [[za, -1], [zb, 1]]) { const m = (p + q) / 2; g.box(m - 2.4, 3, z + (s < 0 ? -2 : 0), m + 2.4, 3.3, z + (s < 0 ? 0 : 2), { side: T.stucco, c }); this.neonRing(g, m - 2.4, z + (s < 0 ? -2 : 0), m + 2.4, z + (s < 0 ? 0 : 2), 3.06, rpick(r, NEON), 0.08); g.box(m - 1.6, CURB, z - 0.06, m + 1.6, 2.9, z + 0.06, { side: T.lobby, m: 3.2 }); this.light(m, z + s * 2, 8, [1, 0.7, 0.45], 0.6); }
    }
    // courtyard with a pool
    g.flat(cx - 5, z0, cx + 5, z1, CURB + 0.01, T.grass);
    g.flat(cx - 1, z0, cx + 1, z1, CURB + 0.02, T.paver);
    for (let k = 0; k < 6; k++) { const z = z0 + 7 + k * 10.5; this.put(rpick(r, ['palmC', 'treeC', 'treeA', 'palmA'] as const), cx + (k % 2 ? 3 : -3), z, r() * 6, 0.9); if (k % 2) this.put('lamp2', cx - 1.6, z); else this.put('bench', cx + 2, z, -Math.PI / 2); this.put('bush', cx + (k % 2 ? -3.4 : 3.4), z + 2); }
    if (i === 0 && j === 3) this.places.safe = { x: x0 - 2, z: (z0 + z1) / 2, face: 3 };
    if (i === 3 && j === 5) this.places.rosa = { x: x0 - 2, z: (z0 + z1) / 2 + 8, face: 3 };
  }

  private hotels(g: Geo, x0: number, z0: number, x1: number, z1: number, r: Rng, j: number): void {
    const NM = ['CORAL', 'AVALON', 'TIDES', 'STARLITE', 'PALMS', 'FLAMINGO', 'CARLYLE', 'NEPTUNE', 'SUNSET', 'BREEZE', 'MIRAGE', 'COLONY', 'DELMAR', 'PELICAN', 'ESTRELLA', 'MARLIN', 'CASA AZUL', 'EL DORADO', 'LA CONCHA', 'VESPER', 'TROPIC'];
    const n = 3, d = (z1 - z0) / n, dep = 27;
    for (let k = 0; k < n; k++) {
      const a = z0 + k * d + 1, b = a + d - 2, id = j * 3 + k, c = PASTEL[id % PASTEL.length], ac = PASTEL[(id * 3 + 2) % PASTEL.length], wall = x1 - 4, back = wall - dep;
      const fl = 3 + Math.floor(r() * 4), h = 4.4 + fl * 3.4, neon = NEON[id % NEON.length], sc = (['pink', 'cyan', 'amber', 'violet', 'green', 'red'] as const)[id % 6], cz = (a + b) / 2;
      this.solid(back, a, wall, b, h, c);
      g.walls(back, CURB, a, wall, 4.4, b, T.lobby, W, 4, 4.3, r());
      g.walls(back, 4.4, a, wall, h, b, T.deco, c, 3.5, 3.4, r());
      this.roofStuff(g, back, a, wall, b, h, r, W);
      // eyebrow ledges with neon under each: the art-deco signature
      for (let f = 0; f <= fl; f++) {
        const y = 4.4 + f * 3.4 - 0.12;
        g.box(wall, y, a - 0.2, wall + 0.75, y + 0.2, b + 0.2, { side: T.stucco, c: f % 2 ? ac : W });
        if (f % 2 === 0 || f === fl) g.box(wall + 0.76, y + 0.04, a - 0.2, wall + 0.84, y + 0.15, b + 0.2, { side: T.neon, c: neon });
      }
      // central pylon that steps up past the roof and carries the name
      const pw = 2.1;
      g.box(wall - 1, 4.4, cz - pw, wall + 1.3, h + 4.2, cz + pw, { side: T.stucco, c: ac });
      g.box(wall - 1, h + 4.2, cz - pw * 0.66, wall + 1, h + 5.4, cz + pw * 0.66, { side: T.stucco, c: W });
      g.box(wall - 1, h + 5.4, cz - pw * 0.33, wall + 0.7, h + 6.6, cz + pw * 0.33, { side: T.stucco, c: ac });
      for (const z of [cz - pw, cz + pw]) g.box(wall + 1.3, 4.6, z - 0.06, wall + 1.42, h + 4.2, z + 0.06, { side: T.neon, c: neon });
      this.signs.addVertical(NM[id % NM.length].split(' ').pop()!, sc, wall + 1.36, h + 3.6, cz, 1, true);
      this.signs.add(NM[id % NM.length], sc, wall + 3.15, 4.15, cz, 1, 1.1);
      // porch: terrace, columns, slab and cafe tables
      g.box(wall, CURB, a, wall + 4, 0.4, b, { side: T.concrete, top: T.tiles });
      this.col.add(wall, a, wall + 4, b, -1, 0.4);
      g.box(wall, 3.3, a, wall + 3.1, 3.6, b, { side: T.stucco, c: W });
      this.col.add(wall, a, wall + 3.1, b, 3.3, 3.6);
      g.box(wall + 3.1, 3.38, a, wall + 3.2, 3.5, b, { side: T.neon, c: neon });
      for (let t = 0; t < 5; t++) { const z = lerp(a + 0.4, b - 0.4, t / 4); g.cyl(wall + 2.8, z, 0.4, 3.3, 0.16, 0.16, 8, T.stucco, W); this.col.add(wall + 2.66, z - 0.14, wall + 2.94, z + 0.14, 0, 3.3); }
      for (let t = 0; t < 3; t++) this.put('table', wall + 1.4, lerp(a + 3, b - 3, t / 2), r() * 6, 1, 0.4);
      this.light(wall + 5, cz, 15, this.signs.color(sc), 0.8);
      this.light(wall + 2, cz, 9, [1, 0.72, 0.46], 0.7);
      // back lot: a lower motel wing with its pool
      g.flat(x0, a - 1, back, b + 1, CURB + 0.01, T.tiles, hex(0xf0e4d8));
      const p0 = x0 + 15, p1 = back - 5;
      g.box(p0 - 0.5, CURB, a + 4.5, p1 + 0.5, 0.34, b - 4.5, { side: T.white, noTop: true });
      g.flat(p0, a + 5, p1, b - 5, 0.3, T.pool);
      this.col.add(p0 - 0.5, a + 4.5, p1 + 0.5, b - 4.5, -1, 0.34);
      for (let t = 0; t < 3; t++) { this.put('lounger', p0 + 2 + t * 3, b - 2.4, 0); this.put('umbrella', p0 + 3.4 + t * 3, b - 2.2); }
      this.put('palmA', p0 - 1.4, a + 2.4, r() * 6); this.put('palmC', p1 + 1.8, b - 2.6, r() * 6);
      this.light((p0 + p1) / 2, cz, 12, [0.2, 0.9, 1], 0.6);
      const wh = 4.2 + (k % 2) * 3.4;
      this.solid(x0, a, x0 + 11, b, wh, ac);
      g.walls(x0, CURB, a, x0 + 11, 4.2, b, k === 1 ? T.shopB : T.shopA, W, 4, 4, r());
      if (wh > 5) g.walls(x0, 4.2, a, x0 + 11, wh, b, T.aptStucco, ac, 3.6, 3.4, r());
      this.roofStuff(g, x0, a, x0 + 11, b, wh, r, ac);
      const nm = rpick(r, ['SURF', 'BIKINIS', 'GELATO', 'NAILS', 'CIGARS', 'RENTALS', 'TIKI BAR', 'MOJITOS']);
      this.awning(g, 3, x0, a + 0.6, b - 0.6, 3, ac, W);
      this.signs.add(nm, sc, x0 - 0.3, wh + 0.1, cz, 3, 1.2);
      this.light(x0 - 3, cz, 11, this.signs.color(sc), 0.55);
    }
    if (j === 3) this.places.start = { x: XS[6] + 11, z: PIER_Z + 24, face: 3 };
    if (j === 1) this.places.hotel = { x: x1 + 2, z: (z0 + z1) / 2, face: 1 };
    if (j === 4) this.places.mojito = { x: x0 - 2, z: (z0 + z1) / 2, face: 3 };
  }

  private suburb(g: Geo, x0: number, z0: number, x1: number, z1: number, r: Rng, i: number, j: number): void {
    const cz = (z0 + z1) / 2, w = (x1 - x0) / 3;
    for (let k = 0; k < 6; k++) {
      const s = k < 3 ? -1 : 1, a = x0 + (k % 3) * w, b = a + w, front = s < 0 ? z0 : z1;
      const c = rpick(r, PASTEL), hx0 = a + 6.2, hx1 = b - 2.2, d0 = 7, dep = 12 + r() * 3;
      const zA = s < 0 ? front + d0 : front - d0 - dep, zB = zA + dep, two = r() < 0.45, h = two ? 6.6 : 3.6;
      this.solid(hx0, zA, hx1, zB, h + 1.5, c);
      g.walls(hx0, CURB, zA, hx1, h, zB, T.houseWin, c, 4.2, 3.3, r());
      const fz = s < 0 ? zA : zB, mid = (hx0 + hx1) / 2, e = 0.7, rh = 2.6, rc: Col = rpick(r, [W, hex(0xd8c0b0), hex(0xb0a8a8)]), rl = r() < 0.7 ? T.terracotta : T.shingle;
      // hip roof with overhang
      const X0 = hx0 - e, X1 = hx1 + e, Z0 = zA - e, Z1 = zB + e, m = Math.min(X1 - X0, Z1 - Z0) / 2, zc = (Z0 + Z1) / 2, xc0 = X0 + m, xc1 = X1 - m;
      if (X1 - X0 > Z1 - Z0) {
        g.quad([X0, h, Z1], [X1, h, Z1], [xc1, h + rh, zc], [xc0, h + rh, zc], rl, rc, 0, 0, 3, 2);
        g.quad([X1, h, Z0], [X0, h, Z0], [xc0, h + rh, zc], [xc1, h + rh, zc], rl, rc, 0, 0, 3, 2);
        g.tri([X1, h, Z1], [X1, h, Z0], [xc1, h + rh, zc], rl, rc); g.tri([X0, h, Z0], [X0, h, Z1], [xc0, h + rh, zc], rl, rc);
      } else {
        const zz0 = Z0 + m, zz1 = Z1 - m, xm = (X0 + X1) / 2;
        g.quad([X1, h, Z1], [X1, h, Z0], [xm, h + rh, zz0], [xm, h + rh, zz1], rl, rc, 0, 0, 3, 2);
        g.quad([X0, h, Z0], [X0, h, Z1], [xm, h + rh, zz1], [xm, h + rh, zz0], rl, rc, 0, 0, 3, 2);
        g.tri([X0, h, Z1], [X1, h, Z1], [xm, h + rh, zz1], rl, rc); g.tri([X1, h, Z0], [X0, h, Z0], [xm, h + rh, zz0], rl, rc);
      }
      g.quad([X0, h, Z0], [X1, h, Z0], [X1, h, Z1], [X0, h, Z1], T.white, hex(0xb8b0a8));
      // front door, porch light, path, driveway and carport
      g.box(mid - 1.1, CURB, fz - 0.1, mid + 1.1, 2.9, fz + 0.1, { side: T.door, m: 2.9, c });
      g.box(mid - 1.8, 2.95, fz + (s < 0 ? -1.8 : 0), mid + 1.8, 3.1, fz + (s < 0 ? 0 : 1.8), { side: T.stucco });
      for (const q of [-1.7, 1.7]) g.box(mid + q - 0.08, CURB, fz + s * 1.7 - 0.08, mid + q + 0.08, 2.95, fz + s * 1.7 + 0.08, { side: T.white });
      this.light(mid, fz + s * 2.5, 7, [1, 0.72, 0.4], 0.6);
      const p0 = Math.min(front, fz), p1 = Math.max(front, fz);
      g.flat(mid - 0.8, p0, mid + 0.8, p1, CURB + 0.015, T.paver);
      g.flat(a + 1.6, s < 0 ? front : fz - dep, a + 5.2, s < 0 ? fz + dep : front, CURB + 0.015, T.concrete);
      if (r() < 0.75) this.parking.push({ x: a + 3.4, z: front - s * 4.5, yaw: s < 0 ? Math.PI : 0 });
      // hedge and picket fence frontage
      for (let q = 0; q < 3; q++) this.put('bush', lerp(mid + 2, b - 1.5, q / 2), front - s * 1.2);
      this.put(rpick(r, ['palmC', 'treeC', 'treeA', 'treeB', 'palmA'] as const), b - 3.6, front - s * 3.6, r() * 6, 0.9);
      this.put(rpick(r, ['palmC', 'treeC', 'treeB'] as const), a + 7 + r() * 6, cz + s * 3.6, r() * 6);
      // back-garden pool
      const zp = cz + s * 6;
      if (r() < 0.6) { g.box(mid - 3.2, CURB, zp - 2.2, mid + 3.2, 0.3, zp + 2.2, { side: T.concrete, noTop: true }); g.flat(mid - 2.9, zp - 1.9, mid + 2.9, zp + 1.9, 0.26, T.pool); g.flat(mid - 4, zp - 3, mid + 4, zp + 3, CURB + 0.02, T.paver); this.col.add(mid - 3.2, zp - 2.2, mid + 3.2, zp + 2.2, -1, 0.3); this.put('lounger', mid + 3.7, zp, 0); this.light(mid, zp, 7, [0.2, 0.9, 1], 0.6); }
      if (k % 3) { g.box(a - 0.05, CURB, z0 + 8, a + 0.05, 1.7, z1 - 8, { side: T.planks, m: 2 }); if (k === 1 || k === 2) this.col.add(a - 0.08, z0 + 8, a + 0.08, z1 - 8, -1, 1.7); }
    }
    g.box(x0, CURB, cz - 0.05, x1, 1.7, cz + 0.05, { side: T.planks, m: 2 });
    this.col.add(x0, cz - 0.08, x1, cz + 0.08, -1, 1.7);
    if (i === 1 && j === 1) this.places.mansion = { x: (x0 + x1) / 2, z: z1 + 1, face: 0 };
  }

  private industry(g: Geo, x0: number, z0: number, x1: number, z1: number, r: Rng, i: number, j: number): void {
    const wh = (a: number, b: number, c: number, d: number, h: number, col: Col): void => {
      this.solid(a, b, c, d, h + 1.2, col);
      g.walls(a, CURB, b, c, h * 0.55, d, T.corrugated, col, 4, 4, r());
      g.walls(a, h * 0.55, b, c, h, d, T.warehouseWin, col, 4, h * 0.45, r());
      // saw-tooth roof
      const n = Math.max(2, Math.round((d - b) / 8));
      for (let k = 0; k < n; k++) {
        const p = lerp(b, d, k / n), q = lerp(b, d, (k + 1) / n);
        g.quad([a, h, q], [c, h, q], [c, h + 2.4, p], [a, h + 2.4, p], T.corrugated, hex(0x9a8a80), 0, 0, 6, 2);
        g.quad([c, h, p], [a, h, p], [a, h + 2.4, p], [c, h + 2.4, p], T.warehouseWin, W, 0, 0, 6, 0.6);
        g.tri([c, h, q], [c, h, p], [c, h + 2.4, p], T.corrugated, col); g.tri([a, h, p], [a, h, q], [a, h + 2.4, p], T.corrugated, col);
      }
      for (let k = 0; k < 3; k++) { const x = lerp(a + 5, c - 5, k / 2); g.box(x - 2.2, CURB, d, x + 2.2, 4.2, d + 0.12, { side: T.garage, m: 4.2, c: hex(0xd0a050) }); this.light(x, d + 3, 8, [1, 0.6, 0.25], 0.6); }
    };
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, cols = [0xa8b4b8, 0xb87a60, 0x8aa088, 0xc4b080].map(hex);
    wh(x0 + 2, z0 + 2, x1 - 2, cz - 6, 8 + r() * 3, rpick(r, cols));
    wh(x0 + 2, cz + 9, cx - 2, z1 - 8, 7 + r() * 2, rpick(r, cols));
    // silos and stacks
    for (let k = 0; k < 3; k++) { const x = cx + 6 + k * 8.5, z = z1 - 13; g.cyl(x, z, CURB, 13, 3.4, 3.4, 14, T.corrugated, hex(0xd8d8d4)); g.cyl(x, z, 13, 15, 3.5, 0.3, 14, T.metal, hex(0xb0b0b0)); this.solid(x - 3, z - 3, x + 3, z + 3, 14, cols[0]); }
    g.cyl(x1 - 6, cz + 7, CURB, 27, 1.5, 1.05, 10, T.brick, W); this.solid(x1 - 7.2, cz + 5.8, x1 - 4.8, cz + 8.2, 27);
    for (const y of [20, 24]) g.cyl(x1 - 6, cz + 7, y, y + 1.4, 1.3, 1.25, 10, T.white, hex(0xd83030), false);
    this.coronas.push({ x: x1 - 6, y: 28, z: cz + 7, c: [1, 0.05, 0.05], s: 3, blink: 1 });
    for (let k = 0; k < 5; k++) this.put('crate', cx + 5 + (k % 3) * 1.2, cz + 2 + ((k / 3) | 0) * 1.2, 0);
    this.put('crate', cx + 5.6, cz + 2.5, 0, 1, CURB + 1);
    this.put('dumpster', cx + 14, cz - 3);
    this.parking.push({ x: cx - 6, z: cz + 2, yaw: Math.PI / 2 }, { x: cx + 20, z: cz + 2, yaw: Math.PI / 2 });
    if (i === 0 && j === 6) { this.places.hideout = { x: cx + 2, z: cz + 2, face: 0 }; this.ramp(XS[1] - 24, ZS[7] + 2, Math.PI / 2); }
    if (i === 0 && j === 5) this.places.chop = { x: cx, z: cz + 2, face: 0 };
  }
  ramp(x: number, z: number, yaw: number, w = 5, l = 9, h = 2.6): void {
    const y = this.baseY(x, z);
    this.ramps.push({ x, z, yaw, w, l, h });
    const g = this.g(x, z);
    g.mat = new THREE.Matrix4().makeRotationY(yaw).setPosition(x, y, z);
    const a = -l / 2, b = l / 2, k = w / 2;
    g.quad([-k, 0, a], [-k, h, b], [k, h, b], [k, 0, a], T.hazard, W, 0, 0, 3, 1.6);
    g.quad([-k, 0, b], [k, 0, b], [k, h, b], [-k, h, b], T.planks, W, 0, 0, 1.5, 0.7);
    g.tri([k, 0, b], [k, 0, a], [k, h, b], T.planks, W); g.tri([-k, 0, a], [-k, 0, b], [-k, h, b], T.planks, W);
    g.mat = null;
  }

  private port(g: Geo, x0: number, z0: number, x1: number, z1: number, r: Rng, i: number): void {
    const cs = [0xc8402a, 0x2a6ab8, 0x3a9a5a, 0xe0a020, 0x8a3a8a, 0xd8d8d8, 0x20a0a8].map(hex);
    for (let a = 0; a < 4; a++)
      for (let b = 0; b < 7; b++) {
        if ((a === 1 || a === 2) && b === 3) continue;
        const n = Math.floor(r() * 4), x = x0 + 2 + a * 16.6, z = z0 + 2 + b * 9.2 + (b > 3 ? 1 : 0);
        for (let k = 0; k < n; k++) {
          const o = (r() - 0.5) * 0.5, y = CURB + k * 2.6;
          g.box(x + o, y, z, x + 12.2 + o, y + 2.55, z + 2.45, { side: T.container, c: rpick(r, cs), m: 2.55 });
          if (r() < 0.6) g.box(x + o, y, z + 2.7, x + 12.2 + o, y + 2.55, z + 5.15, { side: T.container, c: rpick(r, cs), m: 2.55 });
        }
        if (n) this.solid(x, z, x + 12.2, z + 5.15, CURB + n * 2.6, hex(0x9a6a50));
      }
    // gantry crane straddling the quay road
    const cx = (x0 + x1) / 2, z = 326, Y = 30, c = i === 2 ? hex(0xe84a28) : hex(0x2a78c8);
    for (const x of [cx - 8, cx + 8]) for (const q of [z - 1, z + 4]) { g.beam([x, CURB, q], [x, Y, q], 0.5, T.metal, c); this.col.add(x - 0.5, q - 0.5, x + 0.5, q + 0.5, 0, Y); }
    for (const q of [z - 1, z + 4]) { g.beam([cx - 8, Y, q], [cx + 8, Y, q], 0.45, T.metal, c); g.beam([cx - 8, 11, q], [cx + 8, 11, q], 0.35, T.metal, c); }
    for (const x of [cx - 3, cx + 3]) { g.beam([x, Y, z - 14], [x, Y, z + 46], 0.5, T.metal, c); g.beam([x, Y + 11, z + 1], [x, Y, z + 42], 0.15, T.metal, c); g.beam([x, Y, z + 1], [x, Y + 11, z + 1], 0.35, T.metal, c); g.beam([x, Y + 11, z + 1], [x, Y, z - 13], 0.15, T.metal, c); }
    g.box(cx - 2.5, Y - 4, z + 12, cx + 2.5, Y - 0.5, z + 16, { side: T.corrugated, c: W });
    for (const q of [z + 46, z + 1]) this.coronas.push({ x: cx, y: q > z + 9 ? Y + 1.5 : Y + 12, z: q, c: [1, 0.05, 0.05], s: 3.5, blink: 1 });
    // container ship alongside
    if (i === 2) {
      const a = cx - 48, b = cx + 75, p = 340, q = 362, hull = hex(0x8a2420);
      g.box(a, -2, p, b, 7, q, { side: T.metal, top: T.metal, c: hull, tc: hex(0x506058) });
      g.box(a, 5.4, p - 0.1, b, 6.2, p, { side: T.white });
      for (let k = 0; k < 7; k++) for (let m = 0; m < 3; m++) for (let l = 0; l < 2 + ((k * 7 + m * 3) % 4); l++) g.box(a + 22 + k * 13, 7 + l * 2.6, p + 1.5 + m * 6.6, a + 34 + k * 13, 9.55 + l * 2.6, p + 7.5 + m * 6.6, { side: T.container, c: rpick(r, cs), m: 2.55 });
      g.walls(a + 4, 7, p + 3, a + 15, 25, q - 3, T.officeA, W, 4, 3.6, 0.4);
      g.box(a + 3, 25, p, a + 16, 28, q, { side: T.glassB, top: T.concrete });
      g.cyl(a + 9, p + 11, 28, 34, 1.8, 1.6, 10, T.metal, hull);
      this.col.add(a, p, b, q, -4, 9);
    }
    this.parking.push({ x: x0 + 22, z: (z0 + z1) / 2 - 1, yaw: Math.PI / 2 });
    this.put('lamp', cx, (z0 + z1) / 2 + 1.6, Math.PI);
    if (i === 3) this.places.docks = { x: cx, z: (z0 + z1) / 2 - 1, face: 0 };
  }

  private park(g: Geo, cx: number, cz: number, x0: number, z0: number, x1: number, z1: number, r: Rng): void {
    g.flat(cx - 2, z0, cx + 2, z1, CURB + 0.02, T.paver);
    g.flat(x0, cz - 2, x1, cz + 2, CURB + 0.02, T.paver);
    const N = 20;
    for (let k = 0; k < N; k++) {
      const a = (k / N) * 6.2832, b = ((k + 1) / N) * 6.2832, p = (t: number, q: number): [number, number, number] => [cx + Math.sin(t) * q, CURB + 0.03, cz + Math.cos(t) * q];
      g.quad(p(a, 13), p(b, 13), p(b, 7), p(a, 7), T.paver, W, 0, 0, 1, 1.5);
    }
    // tiered fountain
    g.cyl(cx, cz, CURB, 0.8, 7, 7, 24, T.concrete, W, false); g.cyl(cx, cz, 0.62, 0.63, 6.7, 6.7, 24, T.pool, W);
    g.cyl(cx, cz, 0.6, 1.9, 0.8, 0.6, 10, T.concrete, W); g.cyl(cx, cz, 1.9, 2.3, 1.2, 2.8, 14, T.concrete, W, false); g.cyl(cx, cz, 2.2, 2.21, 2.6, 2.6, 14, T.pool, W); g.cyl(cx, cz, 2.2, 3.4, 0.4, 0.3, 8, T.concrete, W); g.cyl(cx, cz, 3.4, 3.7, 0.5, 1.4, 10, T.concrete, W);
    this.solid(cx - 5.4, cz - 5.4, cx + 5.4, cz + 5.4, 0.8); this.solid(cx - 6.7, cz - 3, cx + 6.7, cz + 3, 0.8);
    this.light(cx, cz, 16, [0.3, 0.8, 1], 0.7);
    for (let k = 0; k < 8; k++) { const a = (k / 8) * 6.2832 + 0.39; this.put('lamp2', cx + Math.sin(a) * 13.6, cz + Math.cos(a) * 13.6); this.put('bench', cx + Math.sin(a + 0.3) * 12, cz + Math.cos(a + 0.3) * 12, a + 0.3 + Math.PI); }
    for (let k = 0; k < 46; k++) { const x = lerp(x0 + 2, x1 - 2, r()), z = lerp(z0 + 2, z1 - 2, r()); if (Math.abs(x - cx) < 4 || Math.abs(z - cz) < 4 || Math.hypot(x - cx, z - cz) < 16) continue; this.put(rpick(r, ['treeA', 'treeB', 'treeC', 'palmA', 'bush', 'treeA'] as const), x, z, r() * 6, 0.9 + r() * 0.45); }
    this.places.park = { x: cx, z: cz + 10, face: 0 };
  }

  // ------------------------------------------------------ beach, sea, pier
  private beach(): void {
    const r = rng(9);
    for (let z = LAND.z0; z < LAND.z1; z += 24)
      for (let x = LAND.x1; x < 304; x += 8) {
        const z2 = Math.min(z + 24, LAND.z1), x2 = x + 8, f = (a: number): number => this.beachY(a);
        const wet = x > 270 ? hex(0xb8a488) : W;
        this.g(260, z).quad([x, f(x), z2], [x2, f(x2), z2], [x2, f(x2), z], [x, f(x), z], T.sand, wet, x / 4, -z2 / 4, x2 / 4, -z / 4);
      }
    const cols = [0xff5a8a, 0x30c8d0, 0xffc030, 0x8ae070].map(hex);
    for (let k = 0; k < 7; k++) {
      const z = -270 + k * 90 + 22;
      if (Math.abs(z) < 20) continue;
      // lifeguard tower
      const x = 262, g = this.g(x, z), y = this.beachY(x), c = cols[k % 4];
      for (const [a, b] of [[-1.4, -1.4], [1.4, -1.4], [1.4, 1.4], [-1.4, 1.4]]) g.beam([x + a * 1.2, y - 0.5, z + b * 1.2], [x + a, y + 2.2, z + b], 0.1, T.white, W);
      g.box(x - 2.3, y + 2.2, z - 2.2, x + 2.3, y + 2.4, z + 2.2, { side: T.planks });
      g.box(x - 1.6, y + 2.4, z - 1.5, x + 1.4, y + 4.7, z + 1.5, { side: T.siding, c });
      g.box(x + 1.4, y + 3.3, z - 1.1, x + 1.45, y + 4.3, z + 1.1, { side: T.darkglass });
      g.box(x - 2.1, y + 4.7, z - 2.1, x + 2.1, y + 4.95, z + 2.1, { side: T.white, c: cols[(k + 1) % 4] });
      g.beam([x - 4.6, y, z], [x - 2.3, y + 2.3, z], 0.35, T.planks, W);
      this.solid(x - 1.6, z - 1.5, x + 1.5, z + 1.5, y + 4.9);
    }
    for (let k = 0; k < 150; k++) {
      const x = 243 + r() * 30, z = LAND.z0 + 12 + r() * 636;
      if (Math.abs(z - PIER_Z) < 17) continue;
      const y = this.beachY(x);
      this.put('umbrella', x, z, 0, 1, y);
      this.put('lounger', x + 0.9, z + 0.3, Math.PI / 2 + 3.14, 1, y);
      if (r() < 0.6) this.put('lounger', x + 0.9, z - 1.1, Math.PI / 2 + 3.14, 1, y);
    }
    for (let k = 0; k < 60; k++) { const x = 236 + r() * 8, z = LAND.z0 + 8 + r() * 645; if (Math.abs(z - PIER_Z) > 18) this.put(rpick(r, ['palmA', 'palmB', 'palmC'] as const), x, z, r() * 6, 0.9 + r() * 0.3); }
  }
  beachY(x: number): number {
    return CURB - Math.pow(clamp((x - 240) / 60, 0, 3), 1.25) * 2.5;
  }

  private pier(): void {
    const P = PIER, w = P.w, z = PIER_Z;
    for (let x = P.x0; x < P.x1; x += 8) {
      const g = this.g(x, z), a = this.baseY(x + 0.01, z), b = this.baseY(Math.min(x + 8, P.x1 - 0.1), z), x2 = Math.min(x + 8, P.x1);
      g.quad([x, a, z + w], [x2, b, z + w], [x2, b, z - w], [x, a, z - w], T.planks, W, 0, 0, 2, 6.5);
      for (const s of [-1, 1]) {
        g.box(x, a - 0.6, z + s * w - 0.15, x2, b + 0.02, z + s * w + 0.15, { side: T.wood });
        if (x > 250) { g.cyl(x + 4, z + s * (w - 1), -5, b - 0.3, 0.3, 0.3, 6, T.bark, W, false); g.box(x, b + 0.95, z + s * w - 0.05, x2, b + 1.05, z + s * w + 0.05, { side: T.white }); for (const q of [0, 4]) g.box(x + q - 0.05, b, z + s * w - 0.05, x + q + 0.05, b + 1, z + s * w + 0.05, { side: T.white }); }
      }
      if (x > 246 && x < P.x1 - 8 && ((x - P.x0) / 8) % 2 === 0) for (const s of [-1, 1]) this.put('lamp2', x + 4, z + s * (w - 1), 0, 1, b);
    }
    this.col.add(252, z - w - 0.1, P.x1, z - w + 0.1, 0, 2.4);
    this.col.add(252, z + w - 0.1, P.x1, z + w + 0.1, 0, 2.4);
    this.col.add(P.x1 - 0.2, z - w, P.x1, z + w, 0, 2.4);
    const g = this.g(330, z), r = rng(5);
    // midway stalls
    for (let k = 0; k < 6; k++) for (const s of [-1, 1]) {
      const x = 266 + k * 11, y = 1.3, z0 = z + s * (w - 1.2), a = Math.min(z0, z0 - s * 3.2), b = Math.max(z0, z0 - s * 3.2), nc = rpick(r, NEON), face = s > 0 ? 2 : 0, wall = s > 0 ? a : b;
      if (x > 322) continue;
      g.box(x - 3, y, a, x + 3, y + 3.2, b, { side: T.shopB, m: 3.2, top: T.stucco, c: rpick(r, PASTEL) });
      this.awning(g, face, wall, x - 3, x + 3, y + 2.4, nc.map((v) => v * 0.7) as Col, W, 1.2);
      this.neonRing(g, x - 3, a, x + 3, b, y + 3.2, nc, 0.12);
      this.signs.add(rpick(r, ['CHURROS', 'HOT DOGS', 'PRIZES', 'RING TOSS', 'ICE CREAM', 'SODA', 'DARTS', 'FORTUNES']), rpick(r, ['pink', 'cyan', 'amber', 'green'] as const), x, y + 3.8, wall - (s > 0 ? 0.1 : -0.1), face, 0.9);
      this.solid(x - 3, a, x + 3, b, y + 3.2);
      this.light(x, z, 11, nc, 0.4);
    }
    // entrance arch
    for (const s of [-1, 1]) { g.box(242, 0.4, z + s * 11 - 0.6, 243.2, 8, z + s * 11 + 0.6, { side: T.stucco, c: PASTEL[0] }); this.solid(242, z + s * 11 - 0.6, 243.2, z + s * 11 + 0.6, 8); }
    g.box(242.1, 8, z - 12, 243.1, 10.4, z + 12, { side: T.stucco, c: PASTEL[1] });
    this.neonRing(g, 242.1, z - 12, 243.1, z + 12, 10.4, NEON[0], 0.18);
    this.signs.add('STARFISH PIER', 'pink', 242, 9.2, z, 3, 2);
    this.light(238, z, 20, NEON[0], 0.7);
    // ferris wheel: rotating rim built as its own object
    const wx = 352, R = 21, cy = 1.3 + R + 3, wg = new Geo(), fr = new Geo();
    for (const s of [-1, 1]) for (const q of [-9, 9]) fr.beam([wx + q, 1.3, z + s * 3.4], [wx, cy, z + s * 2.2], 0.35, T.metal, W);
    const fm = new THREE.Mesh(fr.build(), worldMat());
    fm.castShadow = true;
    this.group.add(fm);
    const M = 32;
    for (const s of [-1.6, 1.6]) {
      for (let k = 0; k < M; k++) {
        const a = (k / M) * 6.2832, b = ((k + 1) / M) * 6.2832;
        wg.beam([Math.sin(a) * R, Math.cos(a) * R, s], [Math.sin(b) * R, Math.cos(b) * R, s], 0.13, T.neon, NEON[k % 2 ? 0 : 1]);
        wg.beam([Math.sin(a) * R * 0.72, Math.cos(a) * R * 0.72, s], [Math.sin(b) * R * 0.72, Math.cos(b) * R * 0.72, s], 0.08, T.neon, NEON[2]);
        if (k % 2 === 0) wg.beam([0, 0, s * 0.8], [Math.sin(a) * R, Math.cos(a) * R, s], 0.07, T.neon, k % 4 ? NEON[3] : W);
      }
    }
    wg.beam([0, 0, -3], [0, 0, 3], 0.7, T.metal, NEON[2]);
    const wm = new THREE.Mesh(wg.build(), worldMat());
    this.wheel = new THREE.Group();
    this.wheel.position.set(wx, cy, z);
    this.wheel.add(wm);
    const cg = new Geo();
    cg.box(-1, -2.4, -1.1, 1, -0.9, 1.1, { side: T.white }); cg.box(-1.1, -0.1, -1.2, 1.1, 0.05, 1.2, { side: T.white }); for (const [a, b] of [[-0.95, -1], [0.95, -1], [0.95, 1], [-0.95, 1]]) cg.box(a - 0.04, -0.9, b - 0.04, a + 0.04, 0, b + 0.04, { side: T.metal });
    const cgm = cg.build(), mat = worldMat();
    for (let k = 0; k < 16; k++) { const m = new THREE.Mesh(cgm, mat), a = (k / 16) * 6.2832; m.position.set(Math.sin(a) * R, Math.cos(a) * R, 0); m.userData.cabin = 1; this.wheel.add(m); }
    this.group.add(this.wheel);
    this.solid(wx - 10, z - 4, wx + 10, z + 4, 5);
    this.light(wx, z, 26, NEON[0], 0.6);
    this.places.pier = { x: 330, z: z, face: 3 };
    // sea
    const wgeo = new THREE.PlaneGeometry(5200, 5200).rotateX(-Math.PI / 2);
    this.water = new THREE.Mesh(wgeo, new THREE.ShaderMaterial({
      uniforms: pickU(...SKY_U, 'uLP', 'uLC'),
      vertexShader: 'varying vec3 vW; void main(){ vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }',
      fragmentShader: /* glsl */ `${SKY_GLSL} varying vec3 vW;
float wv(vec2 p){ return vn(p * 0.35 + uTime * vec2(0.35, 0.2)) * 0.6 + vn(p * 0.9 - uTime * vec2(0.3, 0.45)) * 0.3 + vn(p * 2.3 + uTime * 0.6) * 0.12; }
void main(){
  vec2 p = floor(vW.xz * 8.0) / 8.0; vec3 v = normalize(vW - uCam); float dist = length(vW - uCam);
  float e = 0.35 + dist * 0.004, a = wv(p), dx = (wv(p + vec2(e, 0.0)) - a) / e, dz = (wv(p + vec2(0.0, e)) - a) / e;
  float am = mix(0.55, 0.13, smoothstep(20.0, 500.0, dist));
  vec3 n = normalize(vec3(-dx * am, 1.0, -dz * am));
  vec3 r = reflect(v, n); r.y = abs(r.y);
  float fr = 0.04 + 0.96 * pow(1.0 - max(dot(-v, n), 0.0), 5.0);
  float day = 1.0 - uNight;
  float inBeach = step(-331.0, vW.z) * step(vW.z, 331.0) * step(232.0, vW.x);
  float shore = inBeach * smoothstep(330.0, 283.0, vW.x);
  vec3 deep = mix(vec3(0.004, 0.012, 0.03), vec3(0.01, 0.11, 0.19), day), shal = mix(vec3(0.01, 0.04, 0.06), vec3(0.06, 0.42, 0.44), day);
  vec3 c = mix(deep, shal, shore * 0.85) * (0.35 + 0.65 * length(uHor + uZen));
  c = mix(c, skyCol(r), fr);
  float s = pow(max(dot(r, uSun), 0.0), 260.0); c += uGlow * s * 5.0 + vec3(0.6, 0.7, 1.0) * s * uNight * 0.8;
  float ph = 284.5 + sin(uTime * 0.45 + vW.z * 0.02) * 2.2 + vn(vec2(vW.z * 0.12, uTime * 0.15)) * 4.0;
  float foam = inBeach * (smoothstep(1.6, 0.0, abs(vW.x - ph)) + 0.7 * smoothstep(1.1, 0.0, abs(vW.x - ph - 9.0 - sin(uTime * 0.3 + vW.z * 0.05) * 3.0)) * step(0.4, vn(p * 0.8 + uTime * 0.2)));
  foam *= step(0.35, vn(p * 1.7));
  c = mix(c, vec3(0.9) * (0.25 + 0.75 * day) * (0.3 + length(uHor)), clamp(foam, 0.0, 0.9));
  gl_FragColor = vec4(applyFog(c, vW), 0.42 * (1.0 - foam) * smoothstep(400.0, 100.0, dist));
}`,
    }));
    this.water.position.y = SEA;
    this.group.add(this.water);
  }

  /** suspension bridge leaving the north shore: closed to traffic, but it owns the skyline */
  private bridge(): void {
    const x = XS[4], z0 = LAND.z0, z1 = -900, g = this.g(x, -500), c = hex(0xe05038);
    for (let z = z0; z > z1; z -= 12) {
      const a = this.deckY(z), b = this.deckY(z - 12);
      g.quad([x - 8, a, z], [x + 8, a, z], [x + 8, b, z - 12], [x - 8, b, z - 12], T.asphalt, W, 0, 0, 4, 3);
      for (const s of [-8.4, 8.4]) { g.beam([x + s, a - 0.6, z], [x + s, b - 0.6, z - 12], 0.6, T.metal, c); this.light(x + s, z, 8, [1, 0.6, 0.3], 0.6); this.coronas.push({ x: x + s, y: a + 3.6, z, c: [1, 0.66, 0.34], s: 1.6, blink: 0 }); g.beam([x + s, a, z], [x + s, a + 3.6, z], 0.06, T.metal, DARK); }
    }
    const T1 = -460, T2 = -740, top = 62;
    for (const z of [T1, T2]) {
      for (const s of [-8.8, 8.8]) g.box(x + s - 1.1, -5, z - 1.6, x + s + 1.1, top, z + 1.6, { side: T.metal, c });
      for (const y of [28, 46, 60]) g.box(x - 8, y, z - 1, x + 8, y + 2.4, z + 1, { side: T.metal, c });
      for (const s of [-8.8, 8.8]) this.coronas.push({ x: x + s, y: top + 1, z, c: [1, 0.05, 0.05], s: 5, blink: 1 });
    }
    const cable = (za: number, ya: number, zb: number, yb: number, sag: number): void => {
      const N = 18;
      for (let k = 0; k < N; k++) {
        const f = (t: number): [number, number] => [lerp(za, zb, t), lerp(ya, yb, t) - Math.sin(t * Math.PI) * sag], [z, y] = f(k / N), [z2, y2] = f((k + 1) / N);
        for (const s of [-8.8, 8.8]) { g.beam([x + s, y, z], [x + s, y2, z2], 0.28, T.metal, c); g.beam([x + s, y, z], [x + s, Math.min(y, this.deckY(z)), z], 0.06, T.metal, c); }
      }
    };
    cable(-335, 3, T1, top, 4); cable(T1, top, T2, top, 38); cable(T2, top, -890, 4, 4);
    for (let k = -2; k <= 2; k++) this.put('barrier', x + k * 3.4, z0 - 6, 0, 1, this.deckY(z0 - 6));
    this.col.add(x - 9, z0 - 7, x + 9, z0 - 6, -1, 8);
  }

  private skyline(): void {
    const r = rng(404), g = this.g(-9000, 0);
    const isle = (cx: number, cz: number, w: number, d: number, n: number, hh: number): void => {
      g.box(cx - w, -3, cz - d, cx + w, 1.5, cz + d, { side: T.concrete, top: T.grass, m: 12 });
      for (let k = 0; k < n; k++) {
        const x = cx + (r() - 0.5) * 1.8 * w, z = cz + (r() - 0.5) * 1.8 * d, s = 14 + r() * 16, mid = 1 - Math.hypot((x - cx) / w, (z - cz) / d) * 0.7, h = 14 + r() * hh * mid;
        g.walls(x - s, 1, z - s, x + s, h, z + s, rpick(r, [T.glassA, T.officeA, T.glassB, T.officeB]), W, 5, 4.5, r());
        g.flat(x - s, z - s, x + s, z + s, h, T.gravel);
        if (r() < 0.4) this.neonRing(g, x - s, z - s, x + s, z + s, h - 1, rpick(r, NEON), 0.8);
        if (h > 70) this.coronas.push({ x, y: h + 3, z, c: [1, 0.05, 0.05], s: 7, blink: 1 });
      }
    };
    isle(-1000, -80, 190, 480, 74, 170);
    isle(60, -1180, 480, 170, 60, 120);
    isle(-560, 960, 330, 130, 26, 50);
    for (let k = 0; k < 14; k++) {
      // sail boats and yachts at anchor
      const x = 380 + r() * 420, z = -420 + r() * 840;
      if (Math.abs(z) < 50) continue;
      const b = this.g(x, z), y = SEA;
      b.box(x - 1.6, y - 0.3, z - 6, x + 1.6, y + 1.3, z + 5, { side: T.white }); b.tri([x - 1.6, y + 1.3, z + 5], [x + 1.6, y + 1.3, z + 5], [x, y + 1.4, z + 8.5], T.white, W); b.tri([x + 1.6, y - 0.3, z + 5], [x, y + 1.3, z + 8.5], [x + 1.6, y + 1.3, z + 5], T.white, W); b.tri([x - 1.6, y - 0.3, z + 5], [x - 1.6, y + 1.3, z + 5], [x, y + 1.3, z + 8.5], T.white, W);
      if (k % 2) { b.box(x - 1.2, y + 1.3, z - 4, x + 1.2, y + 3, z + 1.5, { side: T.darkglass, top: T.white }); b.box(x - 1, y + 3, z - 3.4, x + 1, y + 3.2, z + 0.6, { side: T.white }); }
      else { b.beam([x, y + 1.2, z], [x, y + 13, z], 0.09, T.white, W); b.tri([x, y + 2, z - 5], [x, y + 2, z - 0.2], [x, y + 12.6, z - 0.2], T.white, W); b.tri([x, y + 2, z - 0.2], [x, y + 2, z - 5], [x, y + 12.6, z - 0.2], T.white, W); }
      this.coronas.push({ x, y: y + (k % 2 ? 3.6 : 13.2), z, c: [1, 0.9, 0.7], s: 1.6, blink: 0 });
    }
  }

  private edges(): void {
    const e = LAND, g = this.g(e.x0, 0), c = hex(0xb8b0a8);
    g.box(e.x0 - 0.6, -5, e.z0 - 0.6, e.x0, 0.95, e.z1 + 0.6, { side: T.concrete, c });
    g.box(e.x0, -5, e.z0 - 0.6, XS[4] - HW, 0.95, e.z0, { side: T.concrete, c });
    g.box(XS[4] + HW, -5, e.z0 - 0.6, 240, 0.95, e.z0, { side: T.concrete, c });
    g.box(e.x0, -5, e.z1, 240, 0.95, e.z1 + 0.6, { side: T.concrete, c });
    this.col.add(e.x0 - 0.6, e.z0, e.x0, e.z1, -5, 0.95);
    this.col.add(e.x0, e.z0 - 0.6, XS[4] - HW, e.z0, -5, 0.95);
    this.col.add(XS[4] + HW, e.z0 - 0.6, 240, e.z0, -5, 0.95);
    this.col.add(e.x0, e.z1, 240, e.z1 + 0.6, -5, 0.95);
    // beach groynes stop anyone walking round the sea wall
    for (const z of [e.z0, e.z1]) { this.g(270, z).box(240, -4, z - 1, 330, 0.9, z + 1, { side: T.concrete, c: hex(0x8a8480) }); this.col.add(240, z - 1, 330, z + 1, -5, 4); }
    // stunt ramps
    this.ramp(XS[2] + 40, ZS[7] + 1.5, -Math.PI / 2);
    this.ramp(236, -120, 0);
    this.ramp(236, 150, Math.PI);
    this.ramp(XS[0] + 1, 60, 0, 6, 10, 2.8);
  }

  private finish(): void {
    const mat = worldMat({}), dbl = worldMat({ sway: true, side: THREE.DoubleSide });
    for (const [k, g] of this.chunks) {
      if (!g.p.length) continue;
      const m = new THREE.Mesh(g.build(), mat);
      m.receiveShadow = true;
      m.castShadow = !k.startsWith('-100');
      m.matrixAutoUpdate = false;
      this.group.add(m);
    }
    this.chunks.clear();
    for (const [n, list] of this.inst) {
      const d = PROPS[n], geo = d.geo().build(), m = new THREE.InstancedMesh(geo, d.sway ? dbl : mat, list.length);
      list.forEach((p, i) => {
        m.setMatrixAt(i, p.m);
        if (d.brk) {
          const b: Breakable = { name: n, mesh: m, i, x: p.x, y: p.y, z: p.z, r: d.r!, h: d.h ?? 1, alive: true, lamp: n === 'lamp' || n === 'lamp2' };
          this.breakables.push(b);
          const k = Math.floor(p.z / 12) * 1000 + Math.floor(p.x / 12);
          const l = this.brkGrid.get(k);
          if (l) l.push(b);
          else this.brkGrid.set(k, [b]);
          if (b.lamp) { const c = this.coronas.find((q) => Math.hypot(q.x - p.x, q.z - p.z) < 2.6 && Math.abs(q.y - p.y) < 9); if (c) c.owner = b; }
        }
      });
      m.castShadow = m.receiveShadow = true;
      m.frustumCulled = false;
      this.group.add(m);
    }
    this.group.add(this.signs.build());
    // light map: stored as sqrt so 8 bits keep the falloff smooth
    const px = new Uint8Array(1024 * 1024 * 4);
    for (let i = 0; i < 1024 * 1024; i++) for (let c = 0; c < 3; c++) px[i * 4 + c] = Math.min(255, Math.sqrt(this.lamp[i * 3 + c] / 2.6) * 255);
    this.lamp = new Float32Array(0);
    const t = new THREE.DataTexture(px, 1024, 1024);
    t.magFilter = t.minFilter = THREE.LinearFilter;
    t.needsUpdate = true;
    U.uLamp.value = t;
  }

  update(dt: number): void {
    this.wheel.rotation.z += dt * 0.09;
    for (const c of this.wheel.children) if (c.userData.cabin) c.rotation.z = -this.wheel.rotation.z;
  }
}
