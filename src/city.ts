import * as THREE from 'three';
import { Colliders } from './collide';
import { Geo, W, hex, type Col } from './geo';
import { SKY_GLSL, SKY_U, U, pickU, worldMat } from './mats';
import { PROPS, type PropName } from './props';
import { CIRCLE, COAST_GLSL, FC, FN, FO, Roads, SW, coast, type Edge } from './roads';
import { Signs } from './signs';
import { T } from './tiles';
import { clamp, lerp, rng, rpick, type Rng } from './util';

export const CURB = 0.15;
export const SEA = -1.15;
export const PIER_Z = 0;
const PIER = { x0: 232, x1: 392, w: 13 };
/** the red bridge leaves the north shore here */
const RED = { x: 30, z: -329 };
/** stretch of shore that is sand rather than sea wall */
const BEACH = { z0: -300, z1: 304 };

type Zone = 'S' | 'A' | 'M' | 'D' | 'H' | 'I' | 'X' | 'P' | 'B';
const AREA: Record<Zone, string> = { S: 'Palm Heights', A: 'Little Havana Row', M: 'Midtown', D: 'Downtown', H: 'Ocean Drive', I: 'Ironside', X: 'Port Marlin', P: 'Columbus Circle', B: 'Ocean Drive' };
/** districts north of the canal grow around these seeds */
const SEEDS: [number, number, Zone][] = [[-95, -45, 'D'], [-30, -95, 'D'], [35, -30, 'D'], [-135, -115, 'D'], [-60, -130, 'D'], [70, -175, 'M'], [15, 115, 'M'], [85, 40, 'M'], [-120, 70, 'M'], [-20, -270, 'M'], [-275, -30, 'A'], [-215, 60, 'A'], [95, -265, 'A'], [95, 195, 'A'], [-280, 45, 'A'], [100, 270, 'A'], [-200, -240, 'S'], [-265, -170, 'S'], [-95, -240, 'S'], [-120, -300, 'S'], [-280, -110, 'S'], [-160, -190, 'S']];

export interface Breakable { name: PropName; mesh: THREE.InstancedMesh; i: number; x: number; y: number; z: number; r: number; h: number; alive: boolean; lamp: boolean }
export interface Corona { x: number; y: number; z: number; c: Col; s: number; blink: number; owner?: Breakable }
export interface Ramp { x: number; z: number; yaw: number; w: number; l: number; h: number }
export interface Signal { x: number; z: number; fx: number; fz: number; node: number; axis: number }
export interface Place { x: number; z: number; yaw: number }
export interface Bay { x: number; z: number; yaw: number }
interface Frame { x: number; z: number; s: number; c: number; yaw: number }

const PASTEL = [0xf7b9c4, 0xa8e0d8, 0xf9d9a0, 0xb9d3f2, 0xf5f0e4, 0xd6c0ee, 0xf6c8a4, 0xc4ecb8].map(hex);
const STUCCO = [0xe8d5b8, 0xd9b99a, 0xc9d3d6, 0xe6c6b2, 0xb8c9b0, 0xdedede, 0xd8a890, 0xa9b8c9].map(hex);
const NEON = [0xff2f8a, 0x21e6ff, 0xffb020, 0x9a4dff, 0x3dffa0, 0xff4a30].map(hex);
const DARK = hex(0x30323a);

export class City {
  readonly col = new Colliders();
  readonly group = new THREE.Group();
  readonly net = new Roads();
  readonly breakables: Breakable[] = [];
  readonly coronas: Corona[] = [];
  readonly ramps: Ramp[] = [];
  readonly signals: Signal[] = [];
  readonly parking: Bay[] = [];
  readonly places: Record<string, Place> = {};
  /** building outlines for the map: centre, half size, yaw, height */
  readonly footprints: { x: number; z: number; hx: number; hz: number; yaw: number; h: number }[] = [];
  readonly signs = new Signs();
  wheel!: THREE.Object3D;
  water!: THREE.Mesh;
  private chunks = new Map<string, Geo>();
  private inst = new Map<PropName, { m: THREE.Matrix4; x: number; y: number; z: number; s: number }[]>();
  private lamp = new Float32Array(1024 * 1024 * 3);
  private brkGrid = new Map<number, Breakable[]>();
  /** one byte per square metre: 1 where a lot already stands */
  private occ = new Uint8Array(800 * 800);
  private F: Frame | null = null;

  constructor() {
    this.ground();
    this.streets();
    this.freeway();
    this.edges();
    this.landmarks();
    this.fillStreets();
    this.greenery();
    this.beach();
    this.pier();
    this.bridge();
    this.skyline();
    this.finish();
  }

  // ------------------------------------------------------------- queries
  private southBank(x: number, z: number): boolean { return x < 66 && z > lerp(108, 206, clamp((x + 300) / 300, 0, 1)) && z > (x > 20 ? 206 + (x - 20) * 1.2 : 0); }
  zone(x: number, z: number): Zone {
    const u = x - coast(z);
    if (u > 217) return 'B';
    if (Math.hypot(x - CIRCLE.x, z - CIRCLE.z) < 44) return 'P';
    if (this.southBank(x, z)) return x < -130 ? 'I' : 'X';
    if (u > 128) return 'H';
    let b: Zone = 'M', m = 1e9;
    for (const [a, c, k] of SEEDS) { const d = Math.hypot(a - x, c - z); if (d < m) { m = d; b = k; } }
    return b;
  }
  areaName(x: number, z: number): string {
    if (x - coast(z) > 232) return Math.abs(z - PIER_Z) < 20 && x > 270 ? 'Starfish Pier' : 'Coral Beach';
    return AREA[this.zone(x, z)];
  }
  /** a point beside a place: metres along the pavement and out toward the street */
  beside(k: string, along: number, out = 0): { x: number; z: number } {
    const p = this.places[k], s = Math.sin(p.yaw), c = Math.cos(p.yaw), q = { x: p.x + c * along + s * out, z: p.z - s * along + c * out };
    this.col.push(q, 0.6, 0.2, 1.7);
    return q;
  }
  /** kerb lane nearest a point, facing with the traffic */
  kerbAt(x: number, z: number): { x: number; z: number; yaw: number } {
    const n = this.net.near(x, z), p = this.net.at(n.e, clamp(n.s, n.e.ta + 4, n.e.len - n.e.tb - 4)), o = n.side * (n.e.hw - 2.7);
    return { x: p.x - p.tz * o, z: p.z + p.tx * o, yaw: Math.atan2(p.tx * n.side, p.tz * n.side) };
  }
  /** a spot on the pavement nearest a point */
  walkAt(x: number, z: number): { x: number; z: number } {
    const n = this.net.near(x, z), p = this.net.at(n.e, clamp(n.s, n.e.ta + 1, n.e.len - n.e.tb - 1)), o = n.side * (n.e.hw + 2.2), q = { x: p.x - p.tz * o, z: p.z + p.tx * o };
    this.col.push(q, 0.5, 0.2, 1.7);
    return q;
  }
  /** street or freeway height, ignoring props and buildings */
  floorY(x: number, z: number, y: number): number { const f = this.freewayY(x, z); return Math.max(this.baseY(x, z), f < y + 1 ? f : -Infinity); }
  onRoad(x: number, z: number): boolean { return x - coast(z) < 226 && this.net.kerb(x, z) < 0; }
  /** positive where there is ground to stand on: the shore, or a street bridging the canal */
  private solidGround(x: number, z: number): number { return Math.max(this.net.sample(this.net.land, x, z), SW - this.net.kerb(x, z)); }
  /** street-level height, ignoring the freeway above */
  baseY(x: number, z: number): number {
    if (x > PIER.x0 && x < PIER.x1 && Math.abs(z - PIER_Z) < PIER.w) return lerp(CURB, 1.3, clamp((x - PIER.x0) / 22, 0, 1));
    if (z < RED.z && z > -900 && Math.abs(x - RED.x) < 9) return this.deckY(z);
    if (Math.abs(x) >= 399 || Math.abs(z) >= 399) return -4;
    if (x - coast(z) > 232 && z > BEACH.z0 && z < BEACH.z1) return this.beachY(x, z);
    if (this.solidGround(x, z) < 0) return -4;
    return this.net.kerb(x, z) < 0 ? 0 : CURB;
  }
  private deckY(z: number): number { return Math.sin(clamp((RED.z - z) / 560, 0, 1) * Math.PI) * 16; }
  /** freeway surface height at a point, or -Infinity off it */
  freewayY(x: number, z: number): number {
    if (Math.abs(x) >= 399 || Math.abs(z) >= 399 || this.net.sample(this.net.fd, x, z) > 8) return -Infinity;
    const h = this.net.sample(this.net.fh, x, z);
    return h > 0.02 ? h : -Infinity;
  }
  groundY(x: number, z: number, y = 0.5): number {
    let g = this.baseY(x, z);
    const f = this.freewayY(x, z);
    if (f < y + 1) g = Math.max(g, f);
    for (const r of this.ramps) {
      const dx = x - r.x, dz = z - r.z;
      if (dx * dx + dz * dz > 200) continue;
      const s = Math.sin(r.yaw), c = Math.cos(r.yaw), q = dx * s + dz * c, l = dx * c - dz * s;
      if (Math.abs(l) < r.w / 2 && q > -r.l / 2 && q < r.l / 2) {
        const h = this.baseY(r.x, r.z) + ((q + r.l / 2) / r.l) * r.h;
        if (h < y + 1) g = Math.max(g, h);
      }
    }
    return Math.max(g, this.col.top(x, z, y));
  }
  surface(x: number, z: number, y = 0): 'road' | 'grass' | 'sand' | 'water' | 'walk' {
    if (y > 0.4 && this.freewayY(x, z) > y - 1) return 'road';
    if (this.baseY(x, z) < SEA) return 'water';
    if (x - coast(z) > 236 && Math.abs(z - PIER_Z) > PIER.w) return 'sand';
    if (this.onRoad(x, z)) return 'road';
    const q = this.zone(x, z);
    return (q === 'S' || q === 'P' || q === 'A') && !this.sidewalk(x, z) ? 'grass' : 'walk';
  }
  sidewalk(x: number, z: number): boolean { return this.net.kerb(x, z) < SW; }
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
  /** run building code in a local frame: origin on the pavement edge, +z facing the street */
  private within(x: number, z: number, yaw: number, f: (g: Geo) => void): void {
    const g = this.g(x, z), s = Math.sin(yaw), c = Math.cos(yaw);
    this.F = { x, z, s, c, yaw };
    this.signs.frame = this.F;
    g.mat = new THREE.Matrix4().makeRotationY(yaw).setPosition(x, 0, z);
    f(g);
    g.mat = null;
    this.F = this.signs.frame = null;
  }
  /** local to world */
  private w(x: number, z: number): [number, number] { const f = this.F; return f ? [f.x + x * f.c + z * f.s, f.z - x * f.s + z * f.c] : [x, z]; }
  private wall(x0: number, z0: number, x1: number, z1: number, y0: number, y1: number): void {
    const [x, z] = this.w((x0 + x1) / 2, (z0 + z1) / 2);
    this.col.addTurned(x, z, Math.abs(x1 - x0) / 2, Math.abs(z1 - z0) / 2, this.F?.yaw ?? 0, y0, y1);
  }
  private cor(c: Corona): void { [c.x, c.z] = this.w(c.x, c.z); this.coronas.push(c); }
  private bay(...l: Bay[]): void { for (const b of l) { const [x, z] = this.w(b.x, b.z); this.parking.push({ x, z, yaw: b.yaw + (this.F?.yaw ?? 0) }); } }
  private place(n: string, lx = 0, lz = 2): void { const [x, z] = this.w(lx, lz); this.places[n] = { x, z, yaw: (this.F?.yaw ?? 0) + Math.atan2(lx, Math.abs(lz)) }; }
  private put(n: PropName, lx: number, lz: number, rot = 0, s = 1, y0?: number): void {
    const [x, z] = this.w(lx, lz), y = y0 ?? this.baseY(x, z);
    rot += this.F?.yaw ?? 0;
    let l = this.inst.get(n);
    if (!l) this.inst.set(n, (l = []));
    l.push({ m: new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rot), new THREE.Vector3(s, s, s)), x, y, z, s });
    const d = PROPS[n];
    if (d.solid) this.col.addTurned(x, z, d.solid[0] * s, d.solid[1] * s, rot, y, y + d.solid[2] * s);
    if (n === 'lamp') {
      const fx = Math.sin(rot), fz = Math.cos(rot);
      this.glow(x + fx * 2.4, z + fz * 2.4, 12, [1, 0.62, 0.3], 0.95);
      this.coronas.push({ x: x + fx * 2.4, y: y + 7.95, z: z + fz * 2.4, c: [1, 0.66, 0.34], s: 1.5, blink: 0 });
    } else if (n === 'lamp2') {
      this.glow(x, z, 9, [1, 0.72, 0.42], 0.75);
      this.coronas.push({ x, y: y + 3.95, z, c: [1, 0.74, 0.45], s: 1.1, blink: 0 });
    }
  }
  light(x: number, z: number, r: number, c: Col, k: number): void { const [a, b] = this.w(x, z); this.glow(a, b, r, c, k); }
  /** adds a pool of light to the city light map, which every surface samples at night */
  private glow(x: number, z: number, r: number, c: Col, k: number): void {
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
  private solid(x0: number, z0: number, x1: number, z1: number, h: number, _c: Col = STUCCO[0], y0 = -1): void {
    this.wall(x0, z0, x1, z1, y0, h);
    if (h > 3 && y0 < 2) { const [x, z] = this.w((x0 + x1) / 2, (z0 + z1) / 2); this.footprints.push({ x, z, hx: Math.abs(x1 - x0) / 2, hz: Math.abs(z1 - z0) / 2, yaw: this.F?.yaw ?? 0, h }); }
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
  /** pavement, kerbs, lots and sea wall cut along the distance fields, so every edge follows its curve */
  private ground(): void {
    const N = this.net, B = [-1e9, 0, 0.35, SW, 1e9], cb = hex(0xc9c4bc);
    type V = [number, number, number, number, number]; // x, z, kerb, ground, beach
    const at = (i: number, j: number): V => { const x = i * FC - FO, z = j * FC - FO, k = j * FN + i; return [x, z, N.rd[k], Math.max(N.land[k], SW - N.rd[k]), z > BEACH.z0 && z < BEACH.z1 ? 232 + coast(z) - x : 9]; };
    const clip = (p: V[], c: number, v: number, keep: 1 | -1): V[] => {
      const o: V[] = [];
      p.forEach((a, i) => {
        const b = p[(i + 1) % p.length], da = (a[c] - v) * keep, db = (b[c] - v) * keep;
        if (da >= 0) o.push(a);
        if (da >= 0 !== db >= 0) { const t = da / (da - db); o.push(a.map((q, n) => q + (b[n] - q) * t) as V); }
      });
      return o;
    };
    const tile = (band: number, x: number, z: number): [number, Col] => {
      if (band === 0) return [T.asphalt, W];
      if (band === 1) return [T.concrete, cb];
      const q = this.zone(x, z);
      if (band === 2) return [q === 'H' || q === 'B' ? T.paver : T.sidewalk, W];
      if (N.sample(N.fd, x, z) < 13) return [T.asphalt, W];
      return q === 'S' || q === 'P' || q === 'A' ? [T.grass, W] : q === 'I' || q === 'X' || q === 'M' ? [T.asphalt, W] : q === 'D' ? [T.concrete, hex(0xbfb8b0)] : [T.paver, W];
    };
    const fan = (g: Geo, p: V[], y: number, l: number, c: Col): void => {
      if (p.length < 3) return;
      const i = p.map((v) => g.vert([v[0], y, v[1]], [0, 1, 0], v[0] / 4, -v[1] / 4, c, l));
      for (let k = 2; k < i.length; k++) g.idx.push(i[0], i[k - 1], i[k]);
    };
    /** the line where channel c crosses zero inside a triangle, ordered so its left side is the lower one */
    const cross = (t: V[], c: number): [V, V] | null => {
      const o: V[] = [];
      for (let i = 0; i < 3; i++) { const a = t[i], b = t[(i + 1) % 3]; if (a[c] >= 0 !== b[c] >= 0) { const k = a[c] / (a[c] - b[c]); o.push(a.map((q, n) => q + (b[n] - q) * k) as V); } }
      if (o.length < 2 || Math.hypot(o[0][0] - o[1][0], o[0][1] - o[1][1]) < 0.02) return null;
      const low = t.reduce((p, q) => (q[c] < p[c] ? q : p)), [a, b] = o, nx = -(b[1] - a[1]), nz = b[0] - a[0];
      return (low[0] - a[0]) * nx + (low[1] - a[1]) * nz > 0 ? [a, b] : [b, a];
    };
    for (let j = 0; j < FN - 1; j++) {
      let run: { i: number; band: number; l: number; c: Col } | null = null;
      const flush = (i: number): void => { if (!run) return; const x0 = run.i * FC - FO, x1 = i * FC - FO, z = j * FC - FO; this.g((x0 + x1) / 2, z).flat(x0, z, x1, z + FC, run.band ? CURB : -0.03, run.l, run.c); run = null; };
      for (let i = 0; i < FN - 1; i++) {
        const a = at(i, j + 1), b = at(i + 1, j + 1), c = at(i + 1, j), d = at(i, j), q = [a, b, c, d];
        const lo = (n: number): number => Math.min(a[n], b[n], c[n], d[n]), hi = (n: number): number => Math.max(a[n], b[n], c[n], d[n]);
        if (hi(3) <= 0 || hi(4) <= 0) { flush(i); continue; }
        const band = [0, 1, 2, 3].find((n) => lo(2) >= B[n] && hi(2) <= B[n + 1]) ?? -1;
        if (band >= 0 && lo(3) > 0 && lo(4) > 0) {
          const [l, col] = tile(band, d[0] + 1, d[1] + 1);
          if (run && (run as { band: number }).band === band && (run as { l: number }).l === l && i % 45 !== 20) continue;
          flush(i);
          run = { i, band, l, c: col };
          continue;
        }
        flush(i);
        const g = this.g(d[0] + 1, d[1] + 1);
        for (const t of [[q[0], q[1], q[2]], [q[0], q[2], q[3]]]) {
          let p = t;
          for (const n of [3, 4]) if (lo(n) < 0) p = clip(p, n, 0, 1);
          for (let n = 0; n < 4; n++) {
            if (lo(2) > B[n + 1] || hi(2) < B[n]) continue;
            let s = p;
            if (n) s = clip(s, 2, B[n], 1);
            if (n < 3) s = clip(s, 2, B[n + 1], -1);
            const [l, col] = tile(n, d[0] + 1, d[1] + 1);
            fan(g, s, n ? CURB : -0.03, l, col);
          }
          const k = cross(t, 2);
          if (k && k[0][3] > 0) g.quad([k[0][0], -0.03, k[0][1]], [k[1][0], -0.03, k[1][1]], [k[1][0], CURB, k[1][1]], [k[0][0], CURB, k[0][1]], T.concrete, cb);
          const s = lo(4) > 0 ? cross(t, 3) : null;
          if (s && !(s[0][1] < RED.z + 6 && Math.abs(s[0][0] - RED.x) < 8.5)) this.seaWall(g, s[0], s[1]);
        }
      }
      flush(FN - 1);
    }
  }
  private seaWall(g: Geo, a: number[], b: number[]): void {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz), nx = (-dz / l) * 0.45, nz = (dx / l) * 0.45, c = hex(0xb8b0a8), t = 0.95;
    g.quad([a[0] + nx, -5, a[1] + nz], [b[0] + nx, -5, b[1] + nz], [b[0] + nx, t, b[1] + nz], [a[0] + nx, t, a[1] + nz], T.concrete, c, 0, 0, l / 4, 1.5);
    g.quad([b[0], 0, b[1]], [a[0], 0, a[1]], [a[0], t, a[1]], [b[0], t, b[1]], T.concrete, c, 0, 0, l / 4, 0.25);
    g.quad([a[0] + nx, t, a[1] + nz], [b[0] + nx, t, b[1] + nz], [b[0], t, b[1]], [a[0], t, a[1]], T.concrete, W, 0, 0, l / 4, 0.15);
    this.col.addTurned((a[0] + b[0] + nx) / 2, (a[1] + b[1] + nz) / 2, l / 2 + 0.05, 0.24, Math.atan2(-dz, dx), -5, t);
  }
  /** painted road surface along a street */
  private ribbon(e: { pts: [number, number][]; s: number[] }, s0: number, s1: number, l: number, hw: number, y: (s: number) => number = () => 0): void {
    const n = Math.max(1, Math.ceil((s1 - s0) / 3)), c: Col = [hw / 16, 0, 0];
    let p0: ReturnType<Roads['at']> | null = null, sp = s0;
    for (let k = 0; k <= n; k++) {
      const s = lerp(s0, s1, k / n), p = this.net.at(e, s);
      if (k > 0 && k < n) { const a = this.net.at(e, s - 1.4), b = this.net.at(e, s + 1.4), q = Math.hypot(a.tx + b.tx, a.tz + b.tz) || 1; p.tx = (a.tx + b.tx) / q; p.tz = (a.tz + b.tz) / q; }
      if (p0) {
        const g = this.g(p.x, p.z), v = (r: typeof p, o: number, t: number): number => g.vert([r.x - r.tz * o, y(t), r.z + r.tx * o], [0, 1, 0], o, t, c, l);
        const a = v(p0, -hw, sp), b = v(p0, hw, sp), d = v(p, hw, s), f = v(p, -hw, s);
        g.idx.push(a, b, d, a, d, f);
      }
      p0 = p;
      sp = s;
    }
  }

  private streets(): void {
    const r = rng(77), N = this.net, cw = 3.2;
    for (const e of N.edges) {
      if (e.fast) continue;
      const a = e.ta, b = e.len - e.tb, A = N.nodes[e.a].out.length > 2, B2 = N.nodes[e.b].out.length > 2;
      if (b - a > 11) {
        if (A) this.ribbon(e, a, a + cw, T.cross, e.hw);
        this.ribbon(e, A ? a + cw : a, B2 ? b - cw : b, T.road, e.hw);
        if (B2) this.ribbon(e, b - cw, b, T.cross, e.hw);
      } else if (b > a) this.ribbon(e, a, b, T.road, e.hw);
      // trees, lamps and street furniture on both pavements
      for (const side of [-1, 1]) {
        const n = Math.max(1, Math.round((b - a - 5) / 7.6));
        for (let k = 0; k <= n; k++) {
          const p = N.at(e, lerp(a + 2.5, b - 2.5, k / n)), o = side * (e.hw + 0.95), px = p.x - p.tz * o, pz = p.z + p.tx * o, nx = p.tz * side, nz = -p.tx * side;
          if (this.nearPier(px, pz) || Math.abs(N.kerb(px, pz) - 0.95) > 0.6) continue;
          const rot = Math.atan2(nx, nz), zn = this.zone(px - nx * 5, pz - nz * 5), deco = zn === 'H' || zn === 'B', wet = N.sample(N.land, px, pz) < 2.5, under = N.sample(N.fd, px, pz) < 11.5;
          if (k % 4 === 1) { if (!under) this.put(deco || wet ? 'lamp2' : 'lamp', px, pz, rot); }
          else if (wet) continue;
          else if (deco || zn === 'D' || zn === 'P' ? k % 2 === 0 : k % 4 === 3) {
            if (under) continue;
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
      }
    }
    // signals hang over the far side of every busy junction
    N.nodes.forEach((n, id) => {
      if (!n.lights) return;
      n.out.forEach((o) => {
        const e = N.edges[o.e], p = N.at(e, o.end ? e.len - 14 : 14), fx = o.end ? p.tx : -p.tx, fz = o.end ? p.tz : -p.tz, rx = -fz, rz = fx;
        let x = n.x + fx * 9 + rx * (e.hw + 1.1), z = n.z + fz * 9 + rz * (e.hw + 1.1);
        for (let k = 0; k < 40 && N.kerb(x, z) < 0.9; k++) { x += rx * 0.4 + fx * 0.3; z += rz * 0.4 + fz * 0.3; }
        this.put('signal', x, z, Math.atan2(-rx, -rz));
        this.signals.push({ x, z, fx, fz, node: id, axis: o.axis });
      });
    });
  }
  private nearPier(x: number, z: number): boolean { return x > 215 && Math.abs(z - PIER_Z) < 15; }

  /** the elevated freeway: ramps up at both ends, crosses downtown and the canal on columns */
  private freeway(): void {
    const N = this.net, c = hex(0xb8b4b0);
    for (const e of N.edges) {
      if (!e.fast) continue;
      const Y = (s: number): number => N.deckAt(e, s), hw = e.hw, S0 = e.ta, S1 = e.len - e.tb;
      this.ribbon(e, S0, S1, T.road, hw, Y);
      let q = N.at(e, S0), sq = S0;
      const step = 4;
      for (let s = S0 + step; s <= S1; s += step) {
        const p = N.at(e, s), y0 = Y(sq), y1 = Y(s), g = this.g(p.x, p.z), hy = (y0 + y1) / 2;
        const at = (r: typeof p, o: number, y: number): [number, number, number] => [r.x - r.tz * o, y, r.z + r.tx * o];
        if (hy > 0.3) for (const d of [-1, 1]) {
          const lowA = y0 < 3.4 ? -0.03 : y0 - 0.9, lowB = y1 < 3.4 ? -0.03 : y1 - 0.9, o = d * (hw - 0.05), O = d * (hw + 0.4);
          const F = (a: [number, number, number], b: [number, number, number], u: [number, number, number], v: [number, number, number]): void => { if (d > 0) g.quad(b, a, v, u, T.concrete, c, 0, 0, 1, 0.5); else g.quad(a, b, u, v, T.concrete, c, 0, 0, 1, 0.5); };
          F(at(p, O, lowB), at(q, O, lowA), at(q, O, y0 + 0.9), at(p, O, y1 + 0.9));
          F(at(q, o, y0), at(p, o, y1), at(p, o, y1 + 0.9), at(q, o, y0 + 0.9));
          F(at(p, O, y1 + 0.9), at(q, O, y0 + 0.9), at(q, o, y0 + 0.9), at(p, o, y1 + 0.9));
          const m = at(q, O - d * 0.2, 0), k = at(p, O - d * 0.2, 0);
          this.col.addTurned((m[0] + k[0]) / 2, (m[2] + k[2]) / 2, 0.25, Math.hypot(k[0] - m[0], k[2] - m[2]) / 2 + 0.15, Math.atan2(k[0] - m[0], k[2] - m[2]), hy < 3.4 ? -1 : hy - 0.9, hy + 0.9);
        }
        // a slab inside the deck stops bullets, sight lines and the camera
        if (hy > 2.2) this.col.addTurned((q.x + p.x) / 2, (q.z + p.z) / 2, hw, Math.hypot(p.x - q.x, p.z - q.z) / 2 + 0.1, Math.atan2(p.x - q.x, p.z - q.z), hy - 0.9, Math.min(y0, y1) - 0.3);
        if (hy > 2) g.quad(at(q, hw + 0.4, y0 - 0.9), at(q, -hw - 0.4, y0 - 0.9), at(p, -hw - 0.4, y1 - 0.9), at(p, hw + 0.4, y1 - 0.9), T.concrete, hex(0x8a8688));
        const n = Math.round((s - S0) / step);
        if (hy > 4 && n % 6 === 0) {
          // columns, nudged off any street below
          for (const o of [-4.6, 4.6]) { const [x, , z] = at(p, o, 0); if (N.kerb(x, z) < 1.4) continue; g.cyl(x, z, -5, y1 - 0.9, 0.85, 0.85, 8, T.concrete, c, false); this.col.add(x - 0.75, z - 0.75, x + 0.75, z + 0.75, -5, y1 - 1); }
        }
        if (n % 5 === 0 && hy > 0.8) for (const d of [n % 10 ? 1 : -1]) {
          const [x, , z] = at(p, d * (hw + 0.2), 0), dx = p.tz * d, dz = -p.tx * d;
          g.beam([x, y1 + 0.8, z], [x, y1 + 7, z], 0.09, T.metal, DARK);
          g.beam([x, y1 + 7, z], [x + dx * 2.6, y1 + 7.2, z + dz * 2.6], 0.07, T.metal, DARK);
          this.glow(x + dx * 2.6, z + dz * 2.6, 13, [1, 0.62, 0.3], 0.8);
          this.coronas.push({ x: x + dx * 2.6, y: y1 + 7, z: z + dz * 2.6, c: [1, 0.66, 0.34], s: 1.5, blink: 0 });
        }
        if (n === 30 || n === 80) for (const d of [1, -1]) {
          // overhead gantry with a sign for each direction
          const yaw = Math.atan2(p.tx, p.tz) + (d > 0 ? Math.PI : 0);
          if (d > 0) { const a = at(p, -hw - 0.2, y1 + 6.4), b = at(p, hw + 0.2, y1 + 6.4); g.beam(a, b, 0.2, T.metal, DARK); for (const v of [a, b]) g.beam([v[0], y1, v[2]], v, 0.16, T.metal, DARK); }
          this.signs.frame = { x: p.x, z: p.z, s: Math.sin(yaw), c: Math.cos(yaw) };
          this.signs.add(d > 0 ? 'PORT MARLIN' : 'DOWNTOWN', 'green', 3.8, y1 + 6.4, 0.3, 0, 1.7);
          this.signs.frame = null;
        }
        q = p;
        sq = s;
      }
    }
  }

  // ----------------------------------------------------------------- lots
  private mark(x: number, z: number, yaw: number, w: number, d: number): void {
    const s = Math.sin(yaw), c = Math.cos(yaw);
    for (let a = -w / 2; a <= w / 2; a += 0.5) for (let b = -d; b <= 0; b += 0.5) { const i = Math.floor(x + a * c + b * s + 400), j = Math.floor(z - a * s + b * c + 400); if (i >= 0 && j >= 0 && i < 800 && j < 800) this.occ[j * 800 + i] = 1; }
  }
  /** can a lot w wide and d deep stand with its front centre here? */
  private fits(x: number, z: number, yaw: number, w: number, d: number): boolean {
    const s = Math.sin(yaw), c = Math.cos(yaw), N = this.net, na = Math.ceil(w / 2.5), nb = Math.ceil(d / 2.5);
    for (let i = 0; i <= na; i++) for (let j = 0; j <= nb; j++) {
      const a = lerp(-w / 2 + 0.4, w / 2 - 0.4, i / na), b = lerp(-d, -0.2, j / nb), px = x + a * c + b * s, pz = z - a * s + b * c;
      if (Math.abs(px) > 396 || Math.abs(pz) > 396 || N.kerb(px, pz) < SW - 0.1 || N.sample(N.land, px, pz) < 1.2 || px - coast(pz) > 215 || N.sample(N.fd, px, pz) < 11 || this.occ[Math.floor(pz + 400) * 800 + Math.floor(px + 400)]) return false;
    }
    return true;
  }
  /** front centre and facing for a lot beside a street; pulled back until curves clear it */
  private front(e: Edge, s: number, side: number, w: number, d: number): { x: number; z: number; yaw: number } | null {
    const p = this.net.at(e, s), yaw = Math.atan2(p.tz * side, -p.tx * side);
    for (const inset of [0.15, 1, 2, 3.2]) { const o = side * (e.hw + SW + inset), x = p.x - p.tz * o, z = p.z + p.tx * o; if (this.fits(x, z, yaw, w, d)) return { x, z, yaw }; }
    return null;
  }
  /** the free roadside lot nearest to a wanted spot */
  private site(x: number, z: number, w: number, d: number, build: (g: Geo) => void, turn = 0): void {
    let b: { x: number; z: number; yaw: number } | null = null, m = 1e9;
    for (const e of this.net.edges) {
      if (e.fast) continue;
      for (const side of [-1, 1]) for (let s = e.ta + w / 2; s < e.len - e.tb - w / 2 + 6; s += 3) {
        const p = this.net.at(e, s), far = Math.hypot(p.x - x, p.z - z);
        if (far > m) continue;
        const f = this.front(e, s, side, w, d);
        if (f) { const q = Math.hypot(f.x - x, f.z - z); if (q < m) { m = q; b = f; } }
      }
    }
    if (!b) throw new Error(`no lot near ${x},${z}`);
    this.mark(b.x, b.z, b.yaw, w, d);
    this.within(b.x, b.z, b.yaw + turn, build);
  }
  private landmarks(): void {
    const r = rng(4242);
    this.roundabout(r);
    this.site(-60, -160, 48, 48, (g) => { this.plaza(g, r); this.place('tower'); });
    this.site(-105, -60, 32, 32, (g) => { this.bank(g, -31, -14, -0.5, 14); this.place('bank', 2.5, 0); }, -Math.PI / 2);
    this.site(-262, -40, 30, 24, (g) => { this.apartment(g, r, 30, 24); this.place('safe'); });
    this.site(100, 96, 18, 22, (g) => { this.shop(g, r, 18, 22, "ROSA'S DINER"); this.place('rosa'); });
    this.site(116, 40, 18, 22, (g) => { this.shop(g, r, 18, 22, 'CLUB MOJITO'); this.place('mojito'); });
    this.site(66, -200, 15, 22, (g) => { this.shop(g, r, 15, 22, 'GUNS'); this.place('guns'); });
    this.site(100, 215, 15, 22, (g) => { this.shop(g, r, 15, 22, 'GUNS'); this.place('guns2'); });
    this.site(40, 40, 18, 22, (g) => { this.shop(g, r, 18, 22, 'SUNSET MOTORS'); this.place('cars'); });
    this.site(-220, 72, 17, 16, (g) => { this.garage(g); this.place('spray', 0, 2.5); });
    this.site(-150, 262, 42, 26, (g) => { this.warehouse(g, r, 42, 26); this.place('chop'); });
    this.site(-280, 262, 42, 26, (g) => { this.warehouse(g, r, 42, 26); this.place('hideout'); });
    this.site(0, 285, 68, 38, (g) => { this.containers(g, r); this.place('docks', 0, -14); });
    this.site(-215, -255, 24, 34, (g) => { this.house(g, r, 24, 34, true); this.place('mansion'); });
    this.site(172, -190, 21, 60, (g) => { this.hotel(g, r, 0, 21, true); this.place('hotel', 2, 0); }, -Math.PI / 2);
    this.places.start = { x: 221, z: PIER_Z + 24, yaw: -Math.PI / 2 };
    this.cranes(r);
  }
  /** walk both sides of every street and build whatever the district calls for */
  private fillStreets(): void {
    const r = rng(1984);
    let id = 1;
    const tries = (z: Zone, e: Edge, side: number): [number, number, (g: Geo, w: number, d: number) => void, number?][] => {
      const shore = e.road.name === 'OCEAN DRIVE' && side !== 0;
      if (shore && z === 'H') { const k = id; return [[20, 60, (g, w) => this.hotel(g, r, k, w, true), -Math.PI / 2], [20, 33, (g, w) => this.hotel(g, r, k, w, false), -Math.PI / 2], [14, 20, (g, w, d) => this.shop(g, r, w, d)]]; }
      const lot = (w: number, d: number): [number, number, (g: Geo, w: number, d: number) => void] => [w, d, (g, a, b) => this.carPark(g, r, a, b)];
      if (z === 'D') { const w = 22 + Math.floor(r() * 9); return [[w, w, (g, a, b) => this.tower(g, -a / 2 + 0.6, -b + 0.6, a / 2 - 0.6, -0.6, 24 + Math.round(r() * r() * 17) * 3.5 + (r() < 0.4 ? 21 : 0), r, rpick(r, NEON))], [20, 20, (g, a, b) => this.tower(g, -a / 2 + 0.6, -b + 0.6, a / 2 - 0.6, -0.6, 24 + Math.round(r() * 8) * 3.5, r, rpick(r, NEON))], [13, 16, (g, a, b) => this.shop(g, r, a, b)]]; }
      if (z === 'M' || z === 'H') { const w = 12 + Math.floor(r() * 6); return r() < 0.09 ? [lot(22, 20), [w, 20, (g, a, b) => this.shop(g, r, a, b)]] : [[w, 24, (g, a, b) => this.shop(g, r, a, b)], [w, 17, (g, a, b) => this.shop(g, r, a, b)], [10, 12, (g, a, b) => this.shop(g, r, a, b)]]; }
      if (z === 'A') { const w = 22 + Math.floor(r() * 12); return r() < 0.12 ? [lot(24, 20), [w, 20, (g, a, b) => this.apartment(g, r, a, b)]] : [[w, 24, (g, a, b) => this.apartment(g, r, a, b)], [20, 18, (g, a, b) => this.apartment(g, r, a, b)], [12, 14, (g, a, b) => this.shop(g, r, a, b)]]; }
      if (z === 'S') return [[20, 30, (g, a, b) => this.house(g, r, a, b)], [17, 24, (g, a, b) => this.house(g, r, a, b)]];
      if (z === 'I') return r() < 0.04 ? [lot(26, 20)] : [[38, 26, (g, a, b) => this.warehouse(g, r, a, b)], [24, 20, (g, a, b) => this.warehouse(g, r, a, b)], lot(18, 18)];
      if (z === 'X') return [[36, 24, (g, a, b) => this.warehouse(g, r, a, b)], lot(20, 18)];
      return [];
    };
    const order = [...this.net.edges].filter((e) => !e.fast).sort((a, b) => Number(b.road.name === 'OCEAN DRIVE') - Number(a.road.name === 'OCEAN DRIVE') || b.hw - a.hw || a.id - b.id);
    for (const e of order) for (const side of [-1, 1]) {
      for (let s = e.ta - 3; s < e.len - e.tb + 3; ) {
        const p = this.net.at(e, clamp(s + 8, 0, e.len)), o = side * (e.hw + SW + 6), z = this.zone(p.x - p.tz * o, p.z + p.tx * o);
        let used = 0;
        for (const [w, d, build, turn] of tries(z, e, side)) {
          if (s + w > e.len - e.tb + 6) continue;
          const f = this.front(e, s + w / 2, side, w, d);
          if (!f) continue;
          this.mark(f.x, f.z, f.yaw, w, d);
          this.within(f.x, f.z, f.yaw + (turn ?? 0), (g) => build(g, w, d));
          id++;
          used = w + (z === 'S' ? 1 : z === 'A' || z === 'D' || z === 'I' ? 3.5 : 0.4);
          break;
        }
        s += used || 3;
      }
    }
  }
  /** trees and clutter wherever a block has open ground left */
  private greenery(): void {
    const r = rng(31), N = this.net;
    for (let z = -330; z < 332; z += 6.5) for (let x = -340; x < 240; x += 6.5) {
      const px = x + (r() - 0.5) * 5, pz = z + (r() - 0.5) * 5, q = r();
      if (N.kerb(px, pz) < SW + 1.6 || N.sample(N.land, px, pz) < 2 || px - coast(pz) > 214 || N.sample(N.fd, px, pz) < 12) continue;
      let ok = true;
      for (const [a, b] of [[0, 0], [2, 0], [-2, 0], [0, 2], [0, -2]]) if (this.occ[Math.floor(pz + b + 400) * 800 + Math.floor(px + a + 400)]) ok = false;
      if (!ok) continue;
      const k = this.zone(px, pz);
      if (k === 'S' || k === 'A') { if (q < 0.55) this.put(rpick(r, ['treeA', 'treeB', 'treeC', 'palmC', 'bush', 'bush'] as const), px, pz, r() * 6, 0.85 + r() * 0.4); else if (q < 0.59) this.put('lamp2', px, pz); }
      else if (k === 'H') { if (q < 0.34) this.put(rpick(r, ['palmA', 'palmC', 'bush'] as const), px, pz, r() * 6, 0.9 + r() * 0.3); }
      else if (k === 'D' || k === 'M') { if (q < 0.2) this.put(rpick(r, ['planter', 'treeB', 'palmC', 'dumpster'] as const), px, pz, r() * 6); else if (q < 0.25) this.put('lamp2', px, pz); }
      else if (k === 'I' || k === 'X') { if (q < 0.12) this.put(rpick(r, ['crate', 'crate', 'dumpster', 'barrier'] as const), px, pz, r() * 6); else if (q < 0.17) this.put('lamp2', px, pz); }
    }
  }

  // ------------------------------------------------------------ buildings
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
      this.cor({ x: cx, y: y + 21, z: cz, c: [1, 0.05, 0.05], s: 4, blink: 1 });
    } else if (q < 0.75) {
      // lit pyramid crown
      const k = Math.min(d - a, e - b) * 0.42;
      for (let s = 0; s < 4; s++) { const w = k * (1 - s * 0.24); g.box(cx - w, y + s * 2.4, cz - w, cx + w, y + s * 2.4 + 2.4, cz + w, { side: T.concrete, c: pier }); this.neonRing(g, cx - w, cz - w, cx + w, cz + w, y + s * 2.4 + 2.1, neon, 0.2); }
      this.cor({ x: cx, y: y + 11, z: cz, c: [1, 0.05, 0.05], s: 4, blink: 1 });
    } else {
      this.roofStuff(g, a, b, d, e, y + 0.8, r, pier);
      g.cyl(cx, cz, y + 0.8, y + 1.6, 6, 6, 16, T.concrete, hex(0x707880));
      this.cor({ x: d, y: y + 3, z: e, c: [1, 0.05, 0.05], s: 3, blink: 1 });
    }
    this.light(cx, cz, Math.max(x1 - x0, z1 - z0) * 0.9, neon, 0.22);
  }
  /** one landmark tower on a planted plaza, 48 m square */
  private plaza(g: Geo, r: Rng): void {
    const cz = -24, w = 17;
    g.flat(-24, -48, 24, 0, CURB + 0.01, T.tiles, W, 4);
    this.tower(g, -w, cz - w, w, cz + w, 118, r, NEON[0]);
    for (const [a, b] of [[-21, -45], [21, -45], [-21, -3], [21, -3]]) this.put('planter', a, b);
    for (const a of [-12, 12]) { this.put('palmB', a, -3); this.put('bench', a / 2, -3, Math.PI); this.put('lamp2', a * 1.5, -4.5); }
  }
  private bank(g: Geo, x0: number, z0: number, x1: number, z1: number): void {
    const h = 13, c = hex(0xe9e1d0);
    this.solid(x0, z0, x1 - 5, z1, h, c);
    g.walls(x0, CURB, z0, x1 - 5, h, z1, T.officeB, c, 4, 6.4, 0.3);
    g.box(x0 - 0.5, h, z0 - 0.5, x1 - 1, h + 2, z1 + 0.5, { side: T.concrete, top: T.gravel, c });
    for (let k = 0; k < 6; k++) { const z = lerp(z0 + 1.2, z1 - 1.2, k / 5); g.cyl(x1 - 2.2, z, CURB, h, 0.75, 0.62, 10, T.concrete, c); this.wall(x1 - 2.8, z - 0.6, x1 - 1.6, z + 0.6, 0, h); }
    g.box(x1 - 5, CURB, z0, x1, CURB + 0.2, z1, { side: T.concrete, c });
    this.signs.add('FIRST BAY BANK', 'gold', x1 - 0.95, h + 1, (z0 + z1) / 2, 1, 1.5);
    this.light(x1, (z0 + z1) / 2, 18, [1, 0.75, 0.4], 0.8);
  }

  private shop(g: Geo, r: Rng, w: number, dep: number, sp = ''): void {
    const names = ['PAWN', 'LIQUOR', 'DINER', 'TATTOO', 'ARCADE', 'PIZZA', 'RECORDS', 'NOODLES', 'CLUB 84', 'BAR', 'DELI', 'GYM', 'VIDEO', 'TACOS', 'CAFE', 'LOANS', 'SUSHI', 'DONUTS', 'COMICS', 'LAUNDRY'];
    const p = -w / 2, q = w / 2, zA = -dep, zB = 0, wall = 0, s = 1, face = 0;
    const fl = sp ? 1 : Math.floor(r() * 5) + (r() < 0.25 ? 4 : 1), gH = 4.2, h = gH + fl * 3.4;
    const c = rpick(r, r() < 0.4 ? PASTEL : STUCCO), lay = rpick(r, [T.aptBrick, T.aptStucco, T.officeA, T.aptBrick, T.officeB]), cc: Col = lay === T.aptBrick ? rpick(r, [W, hex(0xffe0c8), hex(0xd8c8d8)]) : c;
    this.solid(p, zA, q, zB, h, c);
    g.walls(p, CURB, zA, q, gH, zB, rpick(r, [T.shopA, T.shopB, T.shopC]), W, 4.1, 4.1, r());
    g.box(p - 0.15, gH, zA - 0.15, q + 0.15, gH + 0.35, zB + 0.15, { side: T.concrete, c });
    g.walls(p, gH + 0.35, zA, q, h, zB, lay, cc, 3.4, 3.4, r());
    this.roofStuff(g, p, zA, q, zB, h, r, c);
    const col = sp === 'GUNS' ? 'red' : sp ? 'pink' : rpick(r, ['pink', 'cyan', 'amber', 'green', 'red', 'violet'] as const);
    if (r() < 0.6 || sp) this.awning(g, face, wall, p + 0.6, q - 0.6, 3.1, rpick(r, NEON).map((v) => v * 0.6 + 0.05) as Col, W);
    this.signs.add(sp || rpick(r, names), col, 0, gH + 0.95, 0.3, face, sp ? 1.5 : 1.15);
    this.light(0, 3, 11, this.signs.color(col), 0.55);
    if (r() < 0.5 && fl > 1) this.signs.addVertical(rpick(r, ['HOTEL', 'BAR', 'LIVE', 'ROOMS', 'JAZZ', 'EATS']), rpick(r, ['pink', 'cyan', 'amber'] as const), p + 1.2, gH + 1.2, 0.95, face);
    // fire escape
    if (r() < 0.4 && fl > 1) for (let f = 1; f <= fl - 1; f++) { const y = gH + 0.35 + f * 3.4, ex = q - 4.5; g.box(ex, y, wall, ex + 3, y + 0.08, wall + 1.1, { side: T.metal, c: DARK }); g.box(ex, y + 0.9, 1.07, ex + 3, y + 0.96, 1.13, { side: T.metal, c: DARK }); for (const t of [0, 1.5, 3]) g.box(ex + t - 0.03, y, 1.07, ex + t + 0.03, y + 0.95, 1.13, { side: T.metal, c: DARK }); g.beam([ex + 0.3, y - 3.3, s * 0.7], [ex + 2.7, y, s * 0.7], 0.06, T.metal, DARK); }
    if (!sp && fl < 4 && r() < 0.1) this.billboard(g, 0, -dep / 2, 0, r, h);
  }
  /** roof hoarding facing the street */
  private billboard(g: Geo, x: number, z: number, face: number, r: Rng, y: number): void {
    for (const d of [-3, 3]) g.beam([x + d, y, z], [x + d, y + 2.6, z], 0.14, T.metal, DARK);
    g.box(x - 5.2, y + 2.4, z - 0.25, x + 5.2, y + 7.4, z + 0.25, { side: T.metal, c: DARK });
    this.signs.board(x, y + 4.9, z + 0.28, face, 10, 4.6, Math.floor(r() * 6));
    this.signs.board(x, y + 4.9, z - 0.28, face + 2, 10, 4.6, Math.floor(r() * 6));
  }
  private garage(g: Geo): void {
    const c = hex(0x40b8d8);
    this.solid(-8, -16, 8, 0, 6.4, c);
    g.box(-8, CURB, -16, 8, 6, 0, { side: T.stucco, top: T.gravel, c });
    for (const x of [-3.9, 3.9]) g.box(x - 3.2, CURB, 0, x + 3.2, 4.4, 0.12, { side: T.garage, m: 4.2, c: W });
    this.neonRing(g, -8, -16, 8, 0, 6, NEON[1], 0.2);
    this.signs.add('SPRAY N GO', 'cyan', 0, 5.3, 0.3, 0, 1.6);
    this.light(0, 4, 14, NEON[1], 0.9);
  }
  private carPark(g: Geo, r: Rng, w: number, d: number): void {
    g.flat(-w / 2, -d, w / 2, 0, CURB + 0.01, T.asphalt);
    const n = Math.floor((w - 3) / 3.2);
    for (let k = 0; k <= n; k++) { const x = -n * 1.6 + k * 3.2; g.flat(x - 0.07, -d + 1, x + 0.07, -d + 6.5, CURB + 0.03, T.white, hex(0xc8c8c8)); if (k < n && r() < 0.62) this.bay({ x: x + 1.6, z: -d + 3.8, yaw: r() < 0.5 ? 0 : Math.PI }); }
    this.put('lamp', -w / 2 + 1, -d / 2, Math.PI / 2);
    this.put('bush', w / 2 - 1.2, -1.4); this.put('bush', -w / 2 + 1.2, -1.4);
  }
  private apartment(g: Geo, r: Rng, w: number, d: number): void {
    const p = -w / 2 + 1.5, q = w / 2 - 1.5, za = -d + 1.5, zb = -2.2, fl = 4 + Math.floor(r() * 6), h = CURB + fl * 3.3, c = rpick(r, r() < 0.6 ? PASTEL : STUCCO), brick = r() < 0.3;
    this.solid(p, za, q, zb, h, c);
    g.walls(p, CURB, za, q, h, zb, brick ? T.aptBrick : T.aptBalcony, brick ? W : c, 4, 3.3, r());
    this.roofStuff(g, p, za, q, zb, h, r, c);
    if (!brick) for (let f = 1; f < fl; f++) {
      const y = CURB + f * 3.3, n = Math.max(2, Math.floor((q - p) / 7));
      for (const [z, s] of [[za, -1], [zb, 1]]) for (let t = 0; t < n; t++) {
        const xc = lerp(p + 3, q - 3, n > 1 ? t / (n - 1) : 0.5), a = z + (s < 0 ? -1.4 : 0), b = z + (s < 0 ? 0 : 1.4), e = z + s * 1.37;
        g.box(xc - 2, y - 0.12, a, xc + 2, y + 0.06, b, { side: T.stucco, c: W });
        g.box(xc - 2, y + 0.06, Math.min(e, e - s * 0.06), xc + 2, y + 0.95, Math.max(e, e - s * 0.06), { side: t % 2 ? T.stucco : T.darkglass, c });
      }
    }
    // entrance canopy
    g.box(-2.4, 3, zb, 2.4, 3.3, zb + 2, { side: T.stucco, c });
    this.neonRing(g, -2.4, zb, 2.4, zb + 2, 3.06, rpick(r, NEON), 0.08);
    g.box(-1.6, CURB, zb - 0.06, 1.6, 2.9, zb + 0.06, { side: T.lobby, m: 3.2 });
    g.flat(-1.6, zb, 1.6, 0, CURB + 0.02, T.paver);
    this.light(0, zb + 2, 8, [1, 0.7, 0.45], 0.6);
    for (const x of [p + 2, q - 2]) this.put('bush', x, -0.9);
  }

  /** art-deco hotel: local +x faces the ocean, optionally with a pool and a motel wing behind */
  private hotel(g: Geo, r: Rng, id: number, w: number, deep: boolean): void {
    const NM = ['CORAL', 'AVALON', 'TIDES', 'STARLITE', 'PALMS', 'FLAMINGO', 'CARLYLE', 'NEPTUNE', 'SUNSET', 'BREEZE', 'MIRAGE', 'COLONY', 'DELMAR', 'PELICAN', 'ESTRELLA', 'MARLIN', 'CASA AZUL', 'EL DORADO', 'LA CONCHA', 'VESPER', 'TROPIC'];
    const x1 = 0, x0 = -59.5, a = -w / 2 + 0.6, b = w / 2 - 0.6, c = PASTEL[id % PASTEL.length], ac = PASTEL[(id * 3 + 2) % PASTEL.length], wall = x1 - 4.2, dep = 27, back = wall - dep;
    {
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
      this.wall(wall, a, wall + 4, b, -1, 0.4);
      g.box(wall, 3.3, a, wall + 3.1, 3.6, b, { side: T.stucco, c: W });
      this.wall(wall, a, wall + 3.1, b, 3.3, 3.6);
      g.box(wall + 3.1, 3.38, a, wall + 3.2, 3.5, b, { side: T.neon, c: neon });
      for (let t = 0; t < 5; t++) { const z = lerp(a + 0.4, b - 0.4, t / 4); g.cyl(wall + 2.8, z, 0.4, 3.3, 0.16, 0.16, 8, T.stucco, W); this.wall(wall + 2.66, z - 0.14, wall + 2.94, z + 0.14, 0, 3.3); }
      for (let t = 0; t < 3; t++) this.put('table', wall + 1.4, lerp(a + 3, b - 3, t / 2), r() * 6, 1, 0.4);
      this.light(wall + 5, cz, 15, this.signs.color(sc), 0.8);
      this.light(wall + 2, cz, 9, [1, 0.72, 0.46], 0.7);
      if (!deep) return;
      // back lot: a lower motel wing with its pool
      g.flat(x0, a - 1, back, b + 1, CURB + 0.01, T.tiles, hex(0xf0e4d8));
      const p0 = x0 + 15, p1 = back - 5;
      g.box(p0 - 0.5, CURB, a + 4.5, p1 + 0.5, 0.34, b - 4.5, { side: T.white, noTop: true });
      g.flat(p0, a + 5, p1, b - 5, 0.3, T.pool);
      this.wall(p0 - 0.5, a + 4.5, p1 + 0.5, b - 4.5, -1, 0.34);
      for (let t = 0; t < 3; t++) { this.put('lounger', p0 + 2 + t * 3, b - 2.4, 0); this.put('umbrella', p0 + 3.4 + t * 3, b - 2.2); }
      this.put('palmA', p0 - 1.4, a + 2.4, r() * 6); this.put('palmC', p1 + 1.8, b - 2.6, r() * 6);
      this.light((p0 + p1) / 2, cz, 12, [0.2, 0.9, 1], 0.6);
      const wh = 4.2 + (id % 2) * 3.4;
      this.solid(x0, a, x0 + 11, b, wh, ac);
      g.walls(x0, CURB, a, x0 + 11, 4.2, b, id % 3 === 1 ? T.shopB : T.shopA, W, 4, 4, r());
      if (wh > 5) g.walls(x0, 4.2, a, x0 + 11, wh, b, T.aptStucco, ac, 3.6, 3.4, r());
      this.roofStuff(g, x0, a, x0 + 11, b, wh, r, ac);
      const nm = rpick(r, ['SURF', 'BIKINIS', 'GELATO', 'NAILS', 'CIGARS', 'RENTALS', 'TIKI BAR', 'MOJITOS']);
      this.awning(g, 3, x0, a + 0.6, b - 0.6, 3, ac, W);
      this.signs.add(nm, sc, x0 - 0.3, wh + 0.1, cz, 3, 1.2);
      this.light(x0 - 3, cz, 11, this.signs.color(sc), 0.55);
    }
  }

  private house(g: Geo, r: Rng, w: number, d: number, grand = false): void {
    const s = 1, a = -w / 2, b = w / 2, front = 0;
    {
      const c = rpick(r, PASTEL), hx0 = a + 6.2, hx1 = b - 1.4, d0 = 6.5, dep = Math.min(15, d - 14) - r() * 2;
      const zA = s < 0 ? front + d0 : front - d0 - dep, zB = zA + dep, two = grand || r() < 0.45, h = two ? 6.6 : 3.6;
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
      if (r() < 0.75) this.bay({ x: a + 3.4, z: front - s * 4.5, yaw: s < 0 ? Math.PI : 0 });
      // hedge and picket fence frontage
      for (let q = 0; q < 3; q++) this.put('bush', lerp(mid + 2, b - 1.5, q / 2), front - s * 1.2);
      this.put(rpick(r, ['palmC', 'treeC', 'treeA', 'treeB', 'palmA'] as const), b - 3.6, front - s * 3.6, r() * 6, 0.9);
      this.put(rpick(r, ['palmC', 'treeC', 'treeB'] as const), a + 2 + r() * 2, -d + 2, r() * 6);
      // back-garden pool
      const zp = zA - 4.2;
      if (d > 27 && r() < 0.6) { g.box(mid - 3.2, CURB, zp - 2.2, mid + 3.2, 0.3, zp + 2.2, { side: T.concrete, noTop: true }); g.flat(mid - 2.9, zp - 1.9, mid + 2.9, zp + 1.9, 0.26, T.pool); g.flat(mid - 4, zp - 2.8, mid + 4, zp + 2.6, CURB + 0.02, T.paver); this.wall(mid - 3.2, zp - 2.2, mid + 3.2, zp + 2.2, -1, 0.3); this.put('lounger', mid + 3.7, zp, 0); this.light(mid, zp, 7, [0.2, 0.9, 1], 0.6); }
    }
    // side fence
    g.box(a - 0.05, CURB, -d, a + 0.05, 1.7, -7, { side: T.planks, m: 2 });
    this.wall(a - 0.08, -d, a + 0.08, -7, -1, 1.7);
  }

  private warehouse(g: Geo, r: Rng, w: number, d: number): void {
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
    const cols = [0xa8b4b8, 0xb87a60, 0x8aa088, 0xc4b080].map(hex), tall = r() < 0.4;
    wh(-w / 2 + 1, -d + 1, w / 2 - 1, -5, 7 + r() * 3.5, rpick(r, cols));
    this.bay({ x: -w / 2 + 6, z: -2.4, yaw: Math.PI / 2 });
    this.put('dumpster', w / 2 - 4, -3.6);
    for (let k = 0; k < 3; k++) this.put('crate', (k - 1) * 1.2, -3.8, 0);
    if (tall) {
      const x = w / 2 - 4, z = -d + 4;
      g.cyl(x, z, CURB, 27, 1.5, 1.05, 10, T.brick, W);
      for (const y of [20, 24]) g.cyl(x, z, y, y + 1.4, 1.3, 1.25, 10, T.white, hex(0xd83030), false);
      this.cor({ x, y: 28, z, c: [1, 0.05, 0.05], s: 3, blink: 1 });
    }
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

  /** open container yard with a clear aisle through the middle */
  private containers(g: Geo, r: Rng): void {
    const cs = [0xc8402a, 0x2a6ab8, 0x3a9a5a, 0xe0a020, 0x8a3a8a, 0xd8d8d8, 0x20a0a8].map(hex);
    for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) {
      if ((a === 1 || a === 2) && (b === 1 || b === 2)) continue;
      const n = 1 + Math.floor(r() * 3), x = -32 + a * 17, z = -37 + b * 9.4;
      for (let k = 0; k < n; k++) { const o = (r() - 0.5) * 0.5, y = CURB + k * 2.6; g.box(x + o, y, z, x + 12.2 + o, y + 2.55, z + 2.45, { side: T.container, c: rpick(r, cs), m: 2.55 }); if (r() < 0.6) g.box(x + o, y, z + 2.7, x + 12.2 + o, y + 2.55, z + 5.15, { side: T.container, c: rpick(r, cs), m: 2.55 }); }
      this.solid(x, z, x + 12.2, z + 5.15, CURB + n * 2.6);
    }
    this.put('lamp', 0, -2, Math.PI);
    this.bay({ x: 0, z: -26, yaw: Math.PI / 2 });
  }
  /** gantry cranes straddling the quay, and a container ship alongside */
  private cranes(r: Rng): void {
    const cs = [0xc8402a, 0x2a6ab8, 0x3a9a5a, 0xe0a020, 0x8a3a8a, 0xd8d8d8, 0x20a0a8].map(hex);
    [-170, -20].forEach((cx, i) => {
    const z = 326, Y = 30, c = i ? hex(0xe84a28) : hex(0x2a78c8), g = this.g(cx, z);
    for (const x of [cx - 8, cx + 8]) for (const q of [z - 1, z + 4]) { g.beam([x, CURB, q], [x, Y, q], 0.5, T.metal, c); this.wall(x - 0.5, q - 0.5, x + 0.5, q + 0.5, 0, Y); }
    for (const q of [z - 1, z + 4]) { g.beam([cx - 8, Y, q], [cx + 8, Y, q], 0.45, T.metal, c); g.beam([cx - 8, 11, q], [cx + 8, 11, q], 0.35, T.metal, c); }
    for (const x of [cx - 3, cx + 3]) { g.beam([x, Y, z - 14], [x, Y, z + 46], 0.5, T.metal, c); g.beam([x, Y + 11, z + 1], [x, Y, z + 42], 0.15, T.metal, c); g.beam([x, Y, z + 1], [x, Y + 11, z + 1], 0.35, T.metal, c); g.beam([x, Y + 11, z + 1], [x, Y, z - 13], 0.15, T.metal, c); }
    g.box(cx - 2.5, Y - 4, z + 12, cx + 2.5, Y - 0.5, z + 16, { side: T.corrugated, c: W });
    for (const q of [z + 46, z + 1]) this.cor({ x: cx, y: q > z + 9 ? Y + 1.5 : Y + 12, z: q, c: [1, 0.05, 0.05], s: 3.5, blink: 1 });
    // container ship alongside
    if (i) {
      const a = cx - 48, b = cx + 75, p = 340, q = 362, hull = hex(0x8a2420);
      g.box(a, -2, p, b, 7, q, { side: T.metal, top: T.metal, c: hull, tc: hex(0x506058) });
      g.box(a, 5.4, p - 0.1, b, 6.2, p, { side: T.white });
      for (let k = 0; k < 7; k++) for (let m = 0; m < 3; m++) for (let l = 0; l < 2 + ((k * 7 + m * 3) % 4); l++) g.box(a + 22 + k * 13, 7 + l * 2.6, p + 1.5 + m * 6.6, a + 34 + k * 13, 9.55 + l * 2.6, p + 7.5 + m * 6.6, { side: T.container, c: rpick(r, cs), m: 2.55 });
      g.walls(a + 4, 7, p + 3, a + 15, 25, q - 3, T.officeA, W, 4, 3.6, 0.4);
      g.box(a + 3, 25, p, a + 16, 28, q, { side: T.glassB, top: T.concrete });
      g.cyl(a + 9, p + 11, 28, 34, 1.8, 1.6, 10, T.metal, hull);
      this.wall(a, p, b, q, -4, 9);
    }
    });
  }

  /** the planted island inside Columbus Circle */
  private roundabout(r: Rng): void {
    const cx = CIRCLE.x, cz = CIRCLE.z, g = this.g(cx, cz);
    const N = 24;
    for (let k = 0; k < N; k++) {
      const a = (k / N) * 6.2832, b = ((k + 1) / N) * 6.2832, p = (t: number, q: number): [number, number, number] => [cx + Math.sin(t) * q, CURB + 0.03, cz + Math.cos(t) * q];
      g.quad(p(a, 14), p(b, 14), p(b, 7), p(a, 7), T.paver, W, 0, 0, 1, 1.5);
      if (k % 6 < 1) g.quad(p(a - 0.07, 33), p(a + 0.07, 33), p(a + 0.16, 13.5), p(a - 0.16, 13.5), T.paver, W, 0, 0, 1, 4);
    }
    // tiered fountain
    g.cyl(cx, cz, CURB, 0.8, 7, 7, 24, T.concrete, W, false); g.cyl(cx, cz, 0.62, 0.63, 6.7, 6.7, 24, T.pool, W);
    g.cyl(cx, cz, 0.6, 1.9, 0.8, 0.6, 10, T.concrete, W); g.cyl(cx, cz, 1.9, 2.3, 1.2, 2.8, 14, T.concrete, W, false); g.cyl(cx, cz, 2.2, 2.21, 2.6, 2.6, 14, T.pool, W); g.cyl(cx, cz, 2.2, 3.4, 0.4, 0.3, 8, T.concrete, W); g.cyl(cx, cz, 3.4, 3.7, 0.5, 1.4, 10, T.concrete, W);
    this.solid(cx - 5.4, cz - 5.4, cx + 5.4, cz + 5.4, 0.8); this.solid(cx - 6.7, cz - 3, cx + 6.7, cz + 3, 0.8);
    this.light(cx, cz, 16, [0.3, 0.8, 1], 0.7);
    for (let k = 0; k < 8; k++) { const a = (k / 8) * 6.2832 + 0.39; this.put('lamp2', cx + Math.sin(a) * 13.6, cz + Math.cos(a) * 13.6); this.put('bench', cx + Math.sin(a + 0.3) * 12, cz + Math.cos(a + 0.3) * 12, a + 0.3 + Math.PI); }
    for (let k = 0; k < 60; k++) { const a = r() * 6.28, q = 17 + r() * 13, x = cx + Math.sin(a) * q, z = cz + Math.cos(a) * q; if (Math.min(Math.abs(x - cx), Math.abs(z - cz)) < 3.4) continue; this.put(rpick(r, ['treeA', 'palmA', 'treeC', 'palmB', 'bush', 'bush'] as const), x, z, r() * 6, 0.9 + r() * 0.4); }
    this.places.park = { x: cx, z: cz + 10, yaw: 0 };
  }

  // ------------------------------------------------------ beach, sea, pier
  private beach(): void {
    const r = rng(9);
    for (let z = BEACH.z0; z < BEACH.z1; z += 8)
      for (let u = 232; u < 304; u += 8) {
        const z2 = Math.min(z + 8, BEACH.z1), a = coast(z), b = coast(z2), y0 = this.beachY(u + a, z), y1 = this.beachY(u + 8 + a, z), wet = u > 270 ? hex(0xb8a488) : W;
        this.g(u + a, z).quad([u + b, y0, z2], [u + 8 + b, y1, z2], [u + 8 + a, y1, z], [u + a, y0, z], T.sand, wet, u / 4, -z2 / 4, (u + 8) / 4, -z / 4);
      }
    const cols = [0xff5a8a, 0x30c8d0, 0xffc030, 0x8ae070].map(hex);
    for (let k = 0; k < 7; k++) {
      const z = -270 + k * 90 + 22;
      if (Math.abs(z) < 20) continue;
      // lifeguard tower
      const x = 262 + coast(z), g = this.g(x, z), y = this.beachY(x, z), c = cols[k % 4];
      for (const [a, b] of [[-1.4, -1.4], [1.4, -1.4], [1.4, 1.4], [-1.4, 1.4]]) g.beam([x + a * 1.2, y - 0.5, z + b * 1.2], [x + a, y + 2.2, z + b], 0.1, T.white, W);
      g.box(x - 2.3, y + 2.2, z - 2.2, x + 2.3, y + 2.4, z + 2.2, { side: T.planks });
      g.box(x - 1.6, y + 2.4, z - 1.5, x + 1.4, y + 4.7, z + 1.5, { side: T.siding, c });
      g.box(x + 1.4, y + 3.3, z - 1.1, x + 1.45, y + 4.3, z + 1.1, { side: T.darkglass });
      g.box(x - 2.1, y + 4.7, z - 2.1, x + 2.1, y + 4.95, z + 2.1, { side: T.white, c: cols[(k + 1) % 4] });
      g.beam([x - 4.6, y, z], [x - 2.3, y + 2.3, z], 0.35, T.planks, W);
      this.solid(x - 1.6, z - 1.5, x + 1.5, z + 1.5, y + 4.9);
    }
    for (let k = 0; k < 150; k++) {
      const z = BEACH.z0 + 8 + r() * 586, x = 243 + r() * 30 + coast(z);
      if (Math.abs(z - PIER_Z) < 17) continue;
      const y = this.beachY(x, z);
      this.put('umbrella', x, z, 0, 1, y);
      this.put('lounger', x + 0.9, z + 0.3, Math.PI / 2 + 3.14, 1, y);
      if (r() < 0.6) this.put('lounger', x + 0.9, z - 1.1, Math.PI / 2 + 3.14, 1, y);
    }
    for (let k = 0; k < 60; k++) { const z = BEACH.z0 + 6 + r() * 590, x = 236 + r() * 8 + coast(z); if (Math.abs(z - PIER_Z) > 18) this.put(rpick(r, ['palmA', 'palmB', 'palmC'] as const), x, z, r() * 6, 0.9 + r() * 0.3); }
  }
  beachY(x: number, z: number): number { return CURB - Math.pow(clamp((x - coast(z) - 240) / 60, 0, 3), 1.25) * 2.5; }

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
    this.places.pier = { x: 330, z: z, yaw: 0 };
    // sea
    const wgeo = new THREE.PlaneGeometry(5200, 5200).rotateX(-Math.PI / 2);
    this.water = new THREE.Mesh(wgeo, new THREE.ShaderMaterial({
      uniforms: pickU(...SKY_U, 'uLP', 'uLC'),
      vertexShader: 'varying vec3 vW; void main(){ vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }',
      fragmentShader: /* glsl */ `${SKY_GLSL} varying vec3 vW;
${COAST_GLSL}
float wv(vec2 p){ return vn(p * 0.35 + uTime * vec2(0.35, 0.2)) * 0.6 + vn(p * 0.9 - uTime * vec2(0.3, 0.45)) * 0.3 + vn(p * 2.3 + uTime * 0.6) * 0.12; }
void main(){
  vec2 p = floor(vW.xz * 8.0) / 8.0; vec3 v = normalize(vW - uCam); float dist = length(vW - uCam);
  float e = 0.35 + dist * 0.004, a = wv(p), dx = (wv(p + vec2(e, 0.0)) - a) / e, dz = (wv(p + vec2(0.0, e)) - a) / e;
  float am = mix(0.55, 0.13, smoothstep(20.0, 500.0, dist));
  vec3 n = normalize(vec3(-dx * am, 1.0, -dz * am));
  vec3 r = reflect(v, n); r.y = abs(r.y);
  float fr = 0.04 + 0.96 * pow(1.0 - max(dot(-v, n), 0.0), 5.0);
  float day = 1.0 - uNight;
  float bx = vW.x - coast(vW.z), inBeach = smoothstep(-318.0, -296.0, vW.z) * smoothstep(322.0, 300.0, vW.z) * step(232.0, bx);
  float shore = inBeach * smoothstep(330.0, 283.0, bx);
  vec3 deep = mix(vec3(0.004, 0.012, 0.03), vec3(0.01, 0.11, 0.19), day), shal = mix(vec3(0.01, 0.04, 0.06), vec3(0.06, 0.42, 0.44), day);
  vec3 c = mix(deep, shal, shore * 0.85) * (0.35 + 0.65 * length(uHor + uZen));
  c = mix(c, skyCol(r), fr);
  float s = pow(max(dot(r, uSun), 0.0), 260.0); c += uGlow * s * 5.0 + vec3(0.6, 0.7, 1.0) * s * uNight * 0.8;
  float ph = 284.5 + sin(uTime * 0.45 + vW.z * 0.02) * 2.2 + vn(vec2(vW.z * 0.12, uTime * 0.15)) * 4.0;
  float foam = inBeach * (smoothstep(1.6, 0.0, abs(bx - ph)) + 0.7 * smoothstep(1.1, 0.0, abs(bx - ph - 9.0 - sin(uTime * 0.3 + vW.z * 0.05) * 3.0)) * step(0.4, vn(p * 0.8 + uTime * 0.2)));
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
    const x = RED.x, z0 = RED.z, z1 = -900, g = this.g(x, -500), c = hex(0xe05038);
    for (let z = z0; z > z1; z -= 12) {
      const a = this.deckY(z), b = this.deckY(z - 12);
      g.quad([x - 8, a, z], [x + 8, a, z], [x + 8, b, z - 12], [x - 8, b, z - 12], T.asphalt, W, 0, 0, 4, 3);
      for (const s of [-8.4, 8.4]) { g.beam([x + s, a - 0.6, z], [x + s, b - 0.6, z - 12], 0.6, T.metal, c); this.glow(x + s, z, 8, [1, 0.6, 0.3], 0.6); this.coronas.push({ x: x + s, y: a + 3.6, z, c: [1, 0.66, 0.34], s: 1.6, blink: 0 }); g.beam([x + s, a, z], [x + s, a + 3.6, z], 0.06, T.metal, DARK); }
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
    // groynes stop anyone walking round the ends of the beach
    for (const z of [BEACH.z0, BEACH.z1]) { const x = 230 + coast(z); this.g(x, z).box(x, -4, z - 1, x + 100, 1.4, z + 1, { side: T.concrete, c: hex(0x8a8480) }); this.col.add(x, z - 1, x + 100, z + 1, -5, 4); }
    // stunt ramps: two on the promenade, two on the quays, one that clears the canal
    for (const [z, d] of [[-120, 0], [150, Math.PI]]) this.ramp(236 + coast(z), z, d + (coast(z + 5) - coast(z - 5)) / 10);
    this.ramp(-110, 330, Math.PI / 2);
    this.ramp(-333, 20, 0, 5, 9, 2.6);
    const jx = -120, jz = 158;
    this.ramp(jx, jz, 0.5, 6, 12, 3.4);
    this.mark(jx + 4, jz + 8, 0.5, 9, 40);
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
