import * as THREE from 'three';
import { T } from './tiles';

export type Col = [number, number, number];
const srgb = (v: number): number => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
const cache = new Map<number, Col>();
export function hex(h: number): Col {
  let c = cache.get(h);
  if (!c) cache.set(h, (c = [srgb(((h >> 16) & 255) / 255), srgb(((h >> 8) & 255) / 255), srgb((h & 255) / 255)]));
  return c;
}
export const W = hex(0xffffff);
type V = [number, number, number];

export interface BoxOpt {
  side?: number; top?: number; c?: Col; tc?: Col;
  /** metres per texture repeat for sides / top (default 4) */
  m?: number;
  noBottom?: boolean; noTop?: boolean;
}

/** Accumulates vertices for the shared world material (uv in tile repeats, one layer index per vertex). */
export class Geo {
  p: number[] = []; n: number[] = []; uv: number[] = []; col: number[] = []; lay: number[] = []; idx: number[] = [];
  /** extra per-vertex channel (car paint mask etc.) */
  ex: number[] = [];
  e = 0;
  /** optional transform applied on push */
  mat: THREE.Matrix4 | null = null;
  private v3 = new THREE.Vector3();

  vert(p: V, n: V, u: number, v: number, c: Col, l: number): number {
    if (this.mat) {
      this.v3.set(p[0], p[1], p[2]).applyMatrix4(this.mat);
      this.p.push(this.v3.x, this.v3.y, this.v3.z);
      this.v3.set(n[0], n[1], n[2]).transformDirection(this.mat);
      this.n.push(this.v3.x, this.v3.y, this.v3.z);
    } else {
      this.p.push(p[0], p[1], p[2]);
      this.n.push(n[0], n[1], n[2]);
    }
    this.uv.push(u, v);
    this.col.push(c[0], c[1], c[2]);
    this.lay.push(l);
    this.ex.push(this.e);
    return this.p.length / 3 - 1;
  }
  /** a,b,c,d counter-clockwise seen from the front; uv spans (u0,v0) at a to (u1,v1) at c */
  quad(a: V, b: V, c: V, d: V, l: number, col: Col, u0 = 0, v0 = 0, u1 = 1, v1 = 1): void {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = d[0] - a[0], vy = d[1] - a[1], vz = d[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const q = Math.hypot(nx, ny, nz) || 1;
    nx /= q; ny /= q; nz /= q;
    const n: V = [nx, ny, nz];
    const i = this.vert(a, n, u0, v0, col, l);
    this.vert(b, n, u1, v0, col, l);
    this.vert(c, n, u1, v1, col, l);
    this.vert(d, n, u0, v1, col, l);
    this.idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  tri(a: V, b: V, c: V, l: number, col: Col, s = 0.25): void {
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
    const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    const q = Math.hypot(nx, ny, nz) || 1;
    nx /= q; ny /= q; nz /= q;
    const f = (p: V): [number, number] => (Math.abs(ny) > 0.7 ? [p[0] * s, p[2] * s] : Math.abs(nx) > 0.7 ? [p[2] * s, p[1] * s] : [p[0] * s, p[1] * s]);
    const n: V = [nx, ny, nz];
    const i = this.vert(a, n, ...f(a), col, l);
    this.vert(b, n, ...f(b), col, l);
    this.vert(c, n, ...f(c), col, l);
    this.idx.push(i, i + 1, i + 2);
  }
  /** horizontal quad facing up, world-aligned uv */
  flat(x0: number, z0: number, x1: number, z1: number, y: number, l: number, c: Col = W, m = 4): void {
    this.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], l, c, x0 / m, -z1 / m, x1 / m, -z0 / m);
  }
  box(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, o: BoxOpt = {}): void {
    const l = o.side ?? T.white, c = o.c ?? W, m = o.m ?? 4, t = o.top ?? l, tc = o.tc ?? c;
    const w = (x1 - x0) / m, d = (z1 - z0) / m, h = (y1 - y0) / m;
    this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], l, c, 0, 0, w, h);
    this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], l, c, 0, 0, w, h);
    this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], l, c, 0, 0, d, h);
    this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], l, c, 0, 0, d, h);
    if (!o.noTop) this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], t, tc, 0, 0, w, d);
    if (!o.noBottom && y0 > 0.3) this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], t, tc, 0, 0, w, d);
  }
  /** four walls with an integer number of window bays and floors per side */
  walls(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, l: number, c: Col, bay: number, floor: number, seed: number): void {
    const w = Math.max(1, Math.round((x1 - x0) / bay)), d = Math.max(1, Math.round((z1 - z0) / bay)), h = Math.max(1, Math.round((y1 - y0) / floor));
    const s = Math.floor(seed * 900);
    this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], l, c, s, 0, s + w, h);
    this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], l, c, s + 40, 0, s + 40 + w, h);
    this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], l, c, s + 80, 0, s + 80 + d, h);
    this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], l, c, s + 120, 0, s + 120 + d, h);
  }
  cyl(x: number, z: number, y0: number, y1: number, r0: number, r1: number, n: number, l: number, c: Col, cap = true, m = 2): void {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, b = ((i + 1) / n) * Math.PI * 2;
      const ca = Math.sin(a), sa = Math.cos(a), cb = Math.sin(b), sb = Math.cos(b);
      this.quad([x + ca * r0, y0, z + sa * r0], [x + cb * r0, y0, z + sb * r0], [x + cb * r1, y1, z + sb * r1], [x + ca * r1, y1, z + sa * r1], l, c, (i / n) * 2, 0, ((i + 1) / n) * 2, (y1 - y0) / m);
      if (cap && r1 > 0.01) this.tri([x + ca * r1, y1, z + sa * r1], [x + cb * r1, y1, z + sb * r1], [x, y1, z], l, c);
    }
  }
  /** beam between two points with a square section */
  beam(a: V, b: V, r: number, l: number, c: Col, r2 = r): void {
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
    const s = new THREE.Vector3().crossVectors(d, Math.abs(d.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0)).normalize();
    const t = new THREE.Vector3().crossVectors(s, d);
    const k = (o: V, r3: number, i: number): V => {
      const u = i === 0 || i === 3 ? -r3 : r3, v = i < 2 ? -r3 : r3;
      return [o[0] + s.x * u + t.x * v, o[1] + s.y * u + t.y * v, o[2] + s.z * u + t.z * v];
    };
    for (let i = 0; i < 4; i++) this.quad(k(a, r, i), k(b, r2, i), k(b, r2, (i + 1) % 4), k(a, r, (i + 1) % 4), l, c);
    this.quad(k(b, r2, 0), k(b, r2, 3), k(b, r2, 2), k(b, r2, 1), l, c);
  }
  build(): THREE.BufferGeometry {
    const b = new THREE.BufferGeometry();
    b.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    b.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    b.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    b.setAttribute('color', new THREE.Float32BufferAttribute(this.col, 3));
    b.setAttribute('aLayer', new THREE.Float32BufferAttribute(this.lay, 1));
    b.setAttribute('aEx', new THREE.Float32BufferAttribute(this.ex, 1));
    b.setIndex(this.idx);
    b.computeBoundingSphere();
    return b;
  }
}
