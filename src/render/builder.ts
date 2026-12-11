import * as THREE from 'three';

export type Hex = number;
const R = (h: Hex): number => ((h >> 16) & 255) / 255;
const G = (h: Hex): number => ((h >> 8) & 255) / 255;
const B = (h: Hex): number => (h & 255) / 255;

export interface BoxOpt {
  /** procedural window grid on the side faces */
  win?: boolean;
  seed?: number;
  /** y of the floor the window grid starts at */
  vBase?: number;
  /** aFx.y : 1 = emissive, 2 = police flasher */
  emit?: number;
  /** aFx.z : 1 = paint (takes instance colour) */
  paint?: number;
  bottom?: boolean;
  noSides?: boolean;
  noTop?: boolean;
  /** force (1) or forbid (0) the see-through cutaway for this box */
  cut?: number;
}

/**
 * Collects vertex-coloured geometry into flat arrays and builds a single
 * BufferGeometry. Vertex attribute aFx = (window, emissive, paint).
 */
export class MeshBuilder {
  private p: number[] = [];
  private n: number[] = [];
  private c: number[] = [];
  private uv: number[] = [];
  private fx: number[] = [];
  private cutA: number[] = [];
  /** 1 = this geometry may dissolve to reveal the player (large solids only) */
  cutF = 0;
  private idx: number[] = [];
  private vc = 0;

  vertex(x: number, y: number, z: number, nx: number, ny: number, nz: number, col: Hex, u: number, v: number, f0: number, f1: number, f2: number): number {
    this.p.push(x, y, z);
    this.n.push(nx, ny, nz);
    this.c.push(R(col), G(col), B(col));
    this.uv.push(u, v);
    this.fx.push(f0, f1, f2);
    this.cutA.push(this.cutF);
    return this.vc++;
  }

  /** quad a,b,c,d (12 numbers) with flat normal and optional per-vertex uv */
  face(pts: number[], nx: number, ny: number, nz: number, col: Hex, uvs: number[] | null, f0 = 0, f1 = 0, f2 = 0): void {
    const base = this.vc;
    for (let i = 0; i < 4; i++) {
      this.vertex(pts[i * 3], pts[i * 3 + 1], pts[i * 3 + 2], nx, ny, nz, col, uvs ? uvs[i * 2] : 0, uvs ? uvs[i * 2 + 1] : 0, f0, f1, f2);
    }
    this.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
  }

  tri(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, x2: number, y2: number, z2: number, nx: number, ny: number, nz: number, col: Hex, f0 = 0, f1 = 0, f2 = 0): void {
    const a = this.vertex(x0, y0, z0, nx, ny, nz, col, 0, 0, f0, f1, f2);
    const b = this.vertex(x1, y1, z1, nx, ny, nz, col, 0, 0, f0, f1, f2);
    const c = this.vertex(x2, y2, z2, nx, ny, nz, col, 0, 0, f0, f1, f2);
    this.idx.push(a, b, c);
  }

  /** flat ground-aligned rectangle */
  flat(x0: number, z0: number, x1: number, z1: number, y: number, col: Hex, f1 = 0): void {
    this.face([x0, y, z0, x0, y, z1, x1, y, z1, x1, y, z0], 0, 1, 0, col, null, 0, f1, 0);
  }

  box(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, top: Hex, side: Hex, o: BoxOpt = {}): void {
    const win = o.win ? 1 : 0;
    const em = o.emit ?? 0;
    const pa = o.paint ?? 0;
    const sd = o.seed ?? 0;
    const vb = o.vBase ?? 0;
    const prevCut = this.cutF;
    this.cutF = o.cut !== undefined ? o.cut : (y1 - y0 >= 3 && (x1 - x0) * (z1 - z0) >= 24 ? 1 : 0);
    this.boxFaces(x0, y0, z0, x1, y1, z1, top, side, o, win, em, pa, sd, vb);
    this.cutF = prevCut;
  }

  private boxFaces(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, top: Hex, side: Hex, o: BoxOpt, win: number, em: number, pa: number, sd: number, vb: number): void {
    if (!o.noTop) this.face([x0, y1, z0, x0, y1, z1, x1, y1, z1, x1, y1, z0], 0, 1, 0, top, null, 0, em, pa);
    if (o.bottom) this.face([x0, y0, z0, x1, y0, z0, x1, y0, z1, x0, y0, z1], 0, -1, 0, side, null, 0, em, pa);
    if (o.noSides) return;
    const floors = Math.max(1, Math.round((y1 - vb) / 3.2));
    const ch = (y1 - vb) / floors;
    const vv = (y: number): number => (y - vb) / ch;
    let uvs: number[] | null = null;
    // +z
    if (win) {
      const len = x1 - x0;
      const cw = len / Math.max(1, Math.round(len / 2.6));
      uvs = [0, vv(y0), len / cw, vv(y0), len / cw, vv(y1), 0, vv(y1)].map((v, i) => (i % 2 === 0 ? v + sd * 13 : v));
    }
    this.face([x0, y0, z1, x1, y0, z1, x1, y1, z1, x0, y1, z1], 0, 0, 1, side, uvs, win, em, pa);
    this.face([x1, y0, z0, x0, y0, z0, x0, y1, z0, x1, y1, z0], 0, 0, -1, side, uvs, win, em, pa);
    if (win) {
      const len = z1 - z0;
      const cw = len / Math.max(1, Math.round(len / 2.6));
      uvs = [0, vv(y0), len / cw, vv(y0), len / cw, vv(y1), 0, vv(y1)].map((v, i) => (i % 2 === 0 ? v + sd * 13 + 5 : v));
    }
    this.face([x1, y0, z1, x1, y0, z0, x1, y1, z0, x1, y1, z1], 1, 0, 0, side, uvs, win, em, pa);
    this.face([x0, y0, z0, x0, y0, z1, x0, y1, z1, x0, y1, z0], -1, 0, 0, side, uvs, win, em, pa);
  }

  /**
   * Axis-aligned ramp. `dx,dz` is the unit direction in which it rises, `lo` is the
   * low-end coordinate along that axis. Rect given by x0..x1, z0..z1.
   */
  ramp(x0: number, z0: number, x1: number, z1: number, dx: number, dz: number, h: number, y: number, top: Hex, side: Hex, stripe: Hex): void {
    const along = dx !== 0;
    const lo = along ? (dx > 0 ? x0 : x1) : dz > 0 ? z0 : z1;
    const hi = along ? (dx > 0 ? x1 : x0) : dz > 0 ? z1 : z0;
    const len = Math.abs(hi - lo);
    const sl = h / len;
    // slope normal
    const nx = -dx * sl;
    const nz = -dz * sl;
    const nl = Math.hypot(nx, 1, nz);
    const pt = (a: number, w: number, hh: number): number[] => (along ? [a, y + hh, w] : [w, y + hh, a]);
    const wLo = along ? z0 : x0;
    const wHi = along ? z1 : x1;
    // slope surface, split into 4 bands for a hazard-stripe look
    const bands = 6;
    for (let i = 0; i < bands; i++) {
      const a0 = lo + ((hi - lo) * i) / bands;
      const a1 = lo + ((hi - lo) * (i + 1)) / bands;
      const h0 = (h * i) / bands;
      const h1 = (h * (i + 1)) / bands;
      const c = i % 2 === 0 ? top : stripe;
      this.face([...pt(a0, wLo, h0), ...pt(a0, wHi, h0), ...pt(a1, wHi, h1), ...pt(a1, wLo, h1)], nx / nl, 1 / nl, nz / nl, c, null);
    }
    // vertical back wall at the high end
    const bnx = along ? dx : 0;
    const bnz = along ? 0 : dz;
    this.face([...pt(hi, wLo, 0), ...pt(hi, wHi, 0), ...pt(hi, wHi, h), ...pt(hi, wLo, h)], bnx, 0, bnz, side, null);
    // side triangles
    const t = (w: number, sn: number): void => {
      const p0 = pt(lo, w, 0);
      const p1 = pt(hi, w, 0);
      const p2 = pt(hi, w, h);
      if (along) this.tri(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2], 0, 0, sn, side);
      else this.tri(p0[0], p0[1], p0[2], p1[0], p1[1], p1[2], p2[0], p2[1], p2[2], sn, 0, 0, side);
    };
    t(wLo, -1);
    t(wHi, 1);
  }


  /**
   * Gable roof over the footprint x0..x1 / z0..z1 starting at height y. The ridge runs along X when
   * `alongX` (slopes face +/-z), otherwise along Z. `over` is the eave overhang; gable ends are filled with `wall`.
   */
  gable(x0: number, z0: number, x1: number, z1: number, y: number, rise: number, alongX: boolean, roof: Hex, wall: Hex, over = 0.5): void {
    const yr = y + rise;
    const prevCut = this.cutF;
    this.cutF = (x1 - x0) * (z1 - z0) >= 24 ? 1 : 0;
    this.gableFaces(x0, z0, x1, z1, y, rise, alongX, roof, wall, over, yr);
    this.cutF = prevCut;
  }

  private gableFaces(x0: number, z0: number, x1: number, z1: number, y: number, rise: number, alongX: boolean, roof: Hex, wall: Hex, over: number, yr: number): void {
    if (alongX) {
      const zm = (z0 + z1) / 2;
      const hd = (z1 - z0) / 2 + over;
      const xa = x0 - over;
      const xb = x1 + over;
      const l = Math.hypot(hd, rise);
      this.face([xa, yr, zm, xa, y, zm + hd, xb, y, zm + hd, xb, yr, zm], 0, hd / l, rise / l, roof, null);
      this.face([xa, yr, zm, xb, yr, zm, xb, y, zm - hd, xa, y, zm - hd], 0, hd / l, -rise / l, roof, null);
      this.tri(x1, y, z1, x1, y, z0, x1, yr, zm, 1, 0, 0, wall);
      this.tri(x0, y, z0, x0, y, z1, x0, yr, zm, -1, 0, 0, wall);
    } else {
      const xm = (x0 + x1) / 2;
      const hd = (x1 - x0) / 2 + over;
      const za = z0 - over;
      const zb = z1 + over;
      const l = Math.hypot(hd, rise);
      this.face([xm, yr, zb, xm + hd, y, zb, xm + hd, y, za, xm, yr, za], rise / l, hd / l, 0, roof, null);
      this.face([xm, yr, za, xm - hd, y, za, xm - hd, y, zb, xm, yr, zb], -rise / l, hd / l, 0, roof, null);
      this.tri(x0, y, z1, x1, y, z1, xm, yr, z1, 0, 0, 1, wall);
      this.tri(x1, y, z0, x0, y, z0, xm, yr, z0, 0, 0, -1, wall);
    }
  }

  /** vertical double-sided triangle (sails, pennants) in the plane z = const */
  sailZ(x0: number, y0: number, x1: number, y1: number, x2: number, y2: number, z: number, col: Hex): void {
    this.tri(x0, y0, z, x1, y1, z, x2, y2, z, 0, 0, 1, col);
    this.tri(x0, y0, z, x2, y2, z, x1, y1, z, 0, 0, -1, col);
  }

  /** cylinder along the X axis (wheels) */
  cylX(cx: number, cy: number, cz: number, r: number, hw: number, seg: number, col: Hex, cap: Hex, f1 = 0): void {
    for (let i = 0; i < seg; i++) {
      const a0 = (i / seg) * Math.PI * 2;
      const a1 = ((i + 1) / seg) * Math.PI * 2;
      const y0 = cy + Math.sin(a0) * r;
      const z0 = cz + Math.cos(a0) * r;
      const y1 = cy + Math.sin(a1) * r;
      const z1 = cz + Math.cos(a1) * r;
      const am = (a0 + a1) / 2;
      this.face([cx - hw, y0, z0, cx + hw, y0, z0, cx + hw, y1, z1, cx - hw, y1, z1], 0, Math.sin(am), Math.cos(am), i % 2 === 0 ? col : (col & 0xfefefe) >> 1 | 0x101010, null, 0, f1, 0);
      this.tri(cx + hw, cy, cz, cx + hw, y0, z0, cx + hw, y1, z1, 1, 0, 0, i % 2 === 0 ? cap : col);
      this.tri(cx - hw, cy, cz, cx - hw, y1, z1, cx - hw, y0, z0, -1, 0, 0, i % 2 === 0 ? cap : col);
    }
  }

  build(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('aFx', new THREE.Float32BufferAttribute(this.fx, 3));
    g.setAttribute('aCut', new THREE.Float32BufferAttribute(this.cutA, 1));
    g.setIndex(new THREE.Uint32BufferAttribute(this.idx, 1));
    g.computeBoundingSphere();
    return g;
  }

  get vertexCount(): number {
    return this.vc;
  }
}
