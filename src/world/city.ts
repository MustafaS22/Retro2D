import * as THREE from 'three';
import { BLOCKS, CORNER, CURB_H, HALF_ROAD, NODES, P, PARK_OFF, WORLD } from '../config';
import { Rng } from '../util/math';
import { MeshBuilder, type Hex } from '../render/builder';
import { shopFront, type ShopSpec, genBeach, genCommercial, genFarm, genGas, genHouses, genKey, genMarina, genPort, genSwamp, genTrailers, type DCtx } from './districts';
import { Blk, blockGrid, edgeH, edgeV, isBridgeH, isLand, linked, nodeDeg, nodeOk } from './layout';
import * as PR from './props';

export { Blk };

const SHOPS: { bi: number; bj: number; north: boolean; spec: ShopSpec }[] = [
  { bi: 6, bj: 2, north: true, spec: { tag: 'pizza', kind: 'pizza', wall: 0xf6e0b0, awn: 0xd8453a, roof: 0xa84a38, glow: 0xffd84a } },
  { bi: 5, bj: 4, north: true, spec: { tag: 'diner', kind: 'diner', wall: 0xbfe6e0, awn: 0x2fa8a0, roof: 0x2f7a7a, glow: 0xff7a4a } },
  { bi: 6, bj: 6, north: false, spec: { tag: 'garage', kind: 'garage', wall: 0x9a94c0, awn: 0x6a50d0, roof: 0x4a4a68, glow: 0x9a7aff } },
  { bi: 5, bj: 5, north: false, spec: { tag: 'lot', kind: 'lot', wall: 0xd8d0e0, awn: 0xc83a58, roof: 0x6a3a48, glow: 0xff4f6d } },
  { bi: 4, bj: 3, north: true, spec: { tag: 'realty', kind: 'realty', wall: 0xf8e4e8, awn: 0x3aa86a, roof: 0x7a9a5a, glow: 0x7dff9a } },
  { bi: 9, bj: 4, north: true, spec: { tag: 'taxi', kind: 'taxi', wall: 0xf4f0d0, awn: 0xe0b020, roof: 0x6a6a7a, glow: 0xffffff } },
];

export interface Building {
  x0: number;
  z0: number;
  x1: number;
  z1: number;
  h: number;
}
export interface Ramp {
  x0: number;
  z0: number;
  x1: number;
  z1: number;
  dx: number;
  dz: number;
  h: number;
  lo: number;
  len: number;
}
export interface Spot {
  x: number;
  z: number;
  yaw: number;
}
export interface Caster {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
}
export interface TLight {
  x: number;
  z: number;
  i: number;
  j: number;
  axis: number;
  /** centre of the signal housing hanging over the lane */
  hx: number;
  hz: number;
}

/** Collision probe: circle with in/out position and last contact normal. */
export class Probe {
  x = 0;
  z = 0;
  r = 0.5;
  y = 0;
  hit = false;
  nx = 0;
  nz = 0;
}

const CS = 16;
const GOFF = 48;
const GW = Math.ceil((WORLD + GOFF * 2) / CS);

const C = {
  grass: 0x5ab84e,
  grassFar: 0x2ba7a6,
  sand: 0xe6d29a,
  wetSand: 0xc9b278,
  foam: 0xe8fbf4,
  wood: 0x9a6a3a,
  road: 0x383749,
  gutter: 0x262535,
  yellow: 0xe7cf5a,
  white: 0xdadbe6,
  sidewalk: 0xd8c9a2,
  curb: 0xf2e8c8,
  lot: 0x7a7088,
  asphalt: 0x3a3950,
  fence: 0x3c3656,
  path: 0xc4bca6,
  water: 0x3f78c8,
  hazard: 0xf0c030,
  bridge: 0x4a4860,
};
const BUILD_COLS: Hex[] = [0xf0907c, 0xf4e4b4, 0x7ccfc2, 0xf0b4cc, 0x9cc4ee, 0xf0cc68, 0xe6dccc, 0x98cf84, 0xe8a060, 0xc8a0e0];
const NEON: Hex[] = [0xff4fa8, 0x4fe8ff, 0xffe14f, 0x7dff6a, 0xff7a3a, 0xb08aff];
const AWN: Hex[] = [0xd8453a, 0x3a7ad8, 0x2fa86a, 0xe0b030, 0xa84ad0];

function shade(h: Hex, k: number, purple = 0.08): Hex {
  const r = Math.min(255, (((h >> 16) & 255) * k) | 0);
  const g = Math.min(255, (((h >> 8) & 255) * k) | 0);
  const b = Math.min(255, ((h & 255) * k + 255 * purple) | 0);
  return (r << 16) | (g << 8) | b;
}

export class City {
  readonly rng = new Rng(20250611);
  readonly blockType: Blk[] = [];
  readonly buildings: Building[] = [];
  readonly ramps: Ramp[] = [];
  readonly casters: Caster[] = [];
  readonly lamps: { x: number; z: number; gx: number; gz: number }[] = [];
  readonly trees: { x: number; z: number; f: number }[] = [];
  readonly bushes: { x: number; z: number }[] = [];
  readonly tlights: TLight[] = [];
  readonly parkSpots: Spot[] = [];
  readonly lotSpots: Spot[] = [];
  /** animated-water surfaces (ocean, marina basins, pond) are built separately and drawn with the water shader */
  waterGeo: THREE.BufferGeometry | null = null;
  private wm = new MeshBuilder();
  /** street props (lamps, signals, hydrants…) never dissolve; they live in their own mesh */
  private pm!: MeshBuilder;
  /** where contact NPCs stand: sidewalk in front of their building */
  readonly doors: Record<string, { x: number; z: number; faceZ: number }> = {};
  readonly spawn = { x: 0, z: 0 };
  readonly startCar: Spot = { x: 0, z: 0, yaw: 0 };
  readonly spray = { x: 0, z: 0 };
  readonly stunt = { launchX: 0, launchZ: 0, landX0: 0, landZ0: 0, landX1: 0, landZ1: 0 };

  // colliders (axis aligned boxes + circles)
  private bMinX: number[] = [];
  private bMinZ: number[] = [];
  private bMaxX: number[] = [];
  private bMaxZ: number[] = [];
  private bTop: number[] = [];
  private cX: number[] = [];
  private cZ: number[] = [];
  private cR: number[] = [];
  private bGrid: number[][] = [];
  private cGrid: number[][] = [];

  // sidewalk graph
  pedX: Float32Array = new Float32Array(0);
  pedZ: Float32Array = new Float32Array(0);
  pedOk: Uint8Array = new Uint8Array(0);
  /** adjacency: pairs of (to, code) code 0 sidewalk, 1 crossing E-W road, 2 crossing N-S road */
  pedAdj: number[][] = [];
  pedNodeCount = 0;

  constructor() {
    this.blockType = blockGrid.slice();
    for (let i = 0; i < GW * GW; i++) {
      this.bGrid.push([]);
      this.cGrid.push([]);
    }
  }

  // ---------------------------------------------------------------- helpers
  nx(i: number): number {
    return i * P;
  }
  corner(i: number, j: number, sx: number, sz: number): { x: number; z: number } {
    return { x: i * P + sx * CORNER, z: j * P + sz * CORNER };
  }
  block(bi: number, bj: number): Blk {
    return this.blockType[bj * BLOCKS + bi];
  }

  private cell(x: number, z: number): number {
    const ix = Math.min(GW - 1, Math.max(0, Math.floor((x + GOFF) / CS)));
    const iz = Math.min(GW - 1, Math.max(0, Math.floor((z + GOFF) / CS)));
    return iz * GW + ix;
  }

  private addBox(x0: number, z0: number, x1: number, z1: number, top: number): void {
    const id = this.bMinX.length;
    this.bMinX.push(x0);
    this.bMinZ.push(z0);
    this.bMaxX.push(x1);
    this.bMaxZ.push(z1);
    this.bTop.push(top);
    // register in every cell the box (plus a probe-radius margin) touches
    const M = 2.5;
    const ix0 = Math.floor((x0 - M + GOFF) / CS);
    const ix1 = Math.floor((x1 + M + GOFF) / CS);
    const iz0 = Math.floor((z0 - M + GOFF) / CS);
    const iz1 = Math.floor((z1 + M + GOFF) / CS);
    for (let iz = Math.max(0, iz0); iz <= Math.min(GW - 1, iz1); iz++) {
      for (let ix = Math.max(0, ix0); ix <= Math.min(GW - 1, ix1); ix++) this.bGrid[iz * GW + ix].push(id);
    }
  }

  private addCircle(x: number, z: number, r: number): void {
    const id = this.cX.length;
    this.cX.push(x);
    this.cZ.push(z);
    this.cR.push(r);
    const ix0 = Math.floor((x - r - 2.5 + GOFF) / CS);
    const ix1 = Math.floor((x + r + 2.5 + GOFF) / CS);
    const iz0 = Math.floor((z - r - 2.5 + GOFF) / CS);
    const iz1 = Math.floor((z + r + 2.5 + GOFF) / CS);
    for (let iz = Math.max(0, iz0); iz <= Math.min(GW - 1, iz1); iz++) {
      for (let ix = Math.max(0, ix0); ix <= Math.min(GW - 1, ix1); ix++) this.cGrid[iz * GW + ix].push(id);
    }
  }

  /** Terrain height at (x,z): road 0, block slab CURB_H, ramps on top. */
  groundY(x: number, z: number): number {
    let y = 0;
    if (x > 0 && x < WORLD && z > 0 && z < WORLD) {
      const lx = x % P;
      const lz = z % P;
      if (lx > HALF_ROAD && lx < P - HALF_ROAD && lz > HALF_ROAD && lz < P - HALF_ROAD) y = CURB_H;
    }
    for (let i = 0; i < this.ramps.length; i++) {
      const r = this.ramps[i];
      if (x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1) {
        const t = ((r.dx !== 0 ? x : z) - r.lo) * (r.dx !== 0 ? r.dx : r.dz);
        const tt = Math.max(0, Math.min(1, t / r.len));
        y = CURB_H + r.h * tt;
      }
    }
    return y;
  }

  /** Push the probe circle out of static solids; accumulates the position correction. */
  collide(p: Probe): void {
    p.hit = false;
    const c = this.cell(p.x, p.z);
    const bl = this.bGrid[c];
    for (let k = 0; k < bl.length; k++) {
      const b = bl[k];
      if (p.y > this.bTop[b] - 0.4) continue;
      const cx = Math.max(this.bMinX[b], Math.min(p.x, this.bMaxX[b]));
      const cz = Math.max(this.bMinZ[b], Math.min(p.z, this.bMaxZ[b]));
      let dx = p.x - cx;
      let dz = p.z - cz;
      const d2 = dx * dx + dz * dz;
      if (d2 >= p.r * p.r) continue;
      if (d2 < 1e-8) {
        // centre inside the box: push out along the shallowest axis
        const l = p.x - this.bMinX[b];
        const r = this.bMaxX[b] - p.x;
        const t = p.z - this.bMinZ[b];
        const bt = this.bMaxZ[b] - p.z;
        const m = Math.min(l, r, t, bt);
        if (m === l) { dx = -1; dz = 0; p.x = this.bMinX[b] - p.r; }
        else if (m === r) { dx = 1; dz = 0; p.x = this.bMaxX[b] + p.r; }
        else if (m === t) { dx = 0; dz = -1; p.z = this.bMinZ[b] - p.r; }
        else { dx = 0; dz = 1; p.z = this.bMaxZ[b] + p.r; }
        p.nx = dx;
        p.nz = dz;
        p.hit = true;
        continue;
      }
      const d = Math.sqrt(d2);
      const pen = p.r - d;
      p.nx = dx / d;
      p.nz = dz / d;
      p.x += p.nx * pen;
      p.z += p.nz * pen;
      p.hit = true;
    }
    const cl = this.cGrid[c];
    for (let k = 0; k < cl.length; k++) {
      const q = cl[k];
      const dx = p.x - this.cX[q];
      const dz = p.z - this.cZ[q];
      const rr = p.r + this.cR[q];
      const d2 = dx * dx + dz * dz;
      if (d2 >= rr * rr || d2 < 1e-8) continue;
      const d = Math.sqrt(d2);
      p.nx = dx / d;
      p.nz = dz / d;
      p.x += p.nx * (rr - d);
      p.z += p.nz * (rr - d);
      p.hit = true;
    }
  }

  /** true if (x,z) is inside a tall solid (blocks sight / bullets). */
  solidAt(x: number, z: number, y: number): boolean {
    const bl = this.bGrid[this.cell(x, z)];
    for (let k = 0; k < bl.length; k++) {
      const b = bl[k];
      if (y < this.bTop[b] && x > this.bMinX[b] && x < this.bMaxX[b] && z > this.bMinZ[b] && z < this.bMaxZ[b]) return true;
    }
    return false;
  }

  /** line of sight blocked by a building-height solid? */
  rayBlocked(x0: number, z0: number, x1: number, z1: number): boolean {
    const dx = x1 - x0;
    const dz = z1 - z0;
    const d = Math.hypot(dx, dz);
    const n = Math.ceil(d / 2.2);
    for (let i = 1; i < n; i++) {
      const t = i / n;
      if (this.solidAt(x0 + dx * t, z0 + dz * t, 5)) return true;
    }
    return false;
  }

  /** traffic light state for traffic moving along `axis` (0: along x, 1: along z). 0 green 1 yellow 2 red */
  light(i: number, j: number, axis: number, t: number): number {
    if (nodeDeg(i, j) < 3) return 0;
    const ph = (t + ((i * 7 + j * 13) % 6) * 3) % 18;
    let ewState: number;
    if (ph < 7) ewState = 0;
    else if (ph < 9) ewState = 1;
    else ewState = 2;
    let nsState: number;
    if (ph < 9) nsState = 2;
    else if (ph < 16) nsState = 0;
    else nsState = 1;
    return axis === 0 ? ewState : nsState;
  }

  // ------------------------------------------------------------ generation
  /** Build the static world mesh plus all colliders / spawn data. */
  build(): THREE.BufferGeometry {
    const m = new MeshBuilder();
    this.pm = m;
    const rng = this.rng;
    const far = 420;
    this.wm.flat(-far, -far, WORLD + far, WORLD + far, -0.02, C.grassFar);
    this.coast(m, rng);

    // roads exist only where a road edge touches land (or a causeway crosses water)
    for (let j = 0; j < NODES; j++) {
      for (let i = 0; i < NODES; i++) {
        if (nodeOk(i, j)) m.flat(i * P - HALF_ROAD, j * P - HALF_ROAD, i * P + HALF_ROAD, j * P + HALF_ROAD, 0.03, C.road);
        if (edgeH(i, j)) m.flat(i * P + HALF_ROAD, j * P - HALF_ROAD, (i + 1) * P - HALF_ROAD, j * P + HALF_ROAD, 0.03, isBridgeH(i, j) ? C.bridge : C.road);
        if (edgeV(i, j)) m.flat(i * P - HALF_ROAD, j * P + HALF_ROAD, i * P + HALF_ROAD, (j + 1) * P - HALF_ROAD, 0.03, C.road);
      }
    }
    this.roadMarkings(m);
    // dark gutter strips along road edges that have a sidewalk beside them
    for (let j = 0; j < NODES; j++) {
      for (let i = 0; i < NODES; i++) {
        if (edgeH(i, j)) {
          const a = i * P + HALF_ROAD;
          const b = (i + 1) * P - HALF_ROAD;
          if (isLand(i, j - 1)) m.flat(a, j * P - HALF_ROAD + 0.0, b, j * P - HALF_ROAD + 0.7, 0.045, C.gutter);
          if (isLand(i, j)) m.flat(a, j * P + HALF_ROAD - 0.7, b, j * P + HALF_ROAD, 0.045, C.gutter);
        }
        if (edgeV(i, j)) {
          const a = j * P + HALF_ROAD;
          const b = (j + 1) * P - HALF_ROAD;
          if (isLand(i - 1, j)) m.flat(i * P - HALF_ROAD, a, i * P - HALF_ROAD + 0.7, b, 0.046, C.gutter);
          if (isLand(i, j)) m.flat(i * P + HALF_ROAD - 0.7, a, i * P + HALF_ROAD, b, 0.046, C.gutter);
        }
      }
    }
    for (let bj = 0; bj < BLOCKS; bj++) {
      for (let bi = 0; bi < BLOCKS; bi++) if (isLand(bi, bj)) this.buildBlock(m, bi, bj, rng);
    }
    this.seaEdges(m);
    this.streetFurniture(m);
    this.perimeter();
    this.buildPedGraph();
    this.makeSpots(rng);

    // start location: south sidewalk of the central park
    this.spawn.x = 6.5 * P;
    this.spawn.z = 6 * P - 7.4;
    this.startCar.x = 6.5 * P + 6;
    this.startCar.z = 6 * P - PARK_OFF;
    this.startCar.yaw = Math.PI / 2;
    this.waterGeo = this.wm.build();
    return m.build();
  }

  /** ragged sand shoals and foam where the island meets the sea, so the coast is not a straight line */
  private coast(m: MeshBuilder, rng: Rng): void {
    const sides: [number, number][] = [[0, -1], [0, 1], [-1, 0], [1, 0]];
    for (let bj = -1; bj <= BLOCKS; bj++) {
      for (let bi = -1; bi <= BLOCKS; bi++) {
        if (isLand(bi, bj)) continue;
        const x0 = bi * P + HALF_ROAD;
        const z0 = bj * P + HALF_ROAD;
        const x1 = (bi + 1) * P - HALF_ROAD;
        const z1 = (bj + 1) * P - HALF_ROAD;
        for (const [dx, dz] of sides) {
          if (!isLand(bi + dx, bj + dz)) continue;
          // the shared side runs along `t`; shoals fan out into the water block
          const n = Math.floor(P / 4.5);
          for (let k = 0; k < n; k++) {
            const t = 2 + k * 4.5 + rng.range(-0.6, 0.6);
            const depth = rng.range(2.5, 13) * (k % 5 === 0 ? 0.4 : 1);
            const wid = rng.range(3.4, 5.6);
            let ax: number, az: number, bx: number, bz: number;
            if (dx !== 0) {
              const edge = dx > 0 ? x1 : x0; // block side that touches land
              const along = z0 + t;
              ax = dx > 0 ? edge - depth : edge;
              bx = dx > 0 ? edge : edge + depth;
              az = along;
              bz = along + wid;
            } else {
              const edge = dz > 0 ? z1 : z0;
              const along = x0 + t;
              az = dz > 0 ? edge - depth : edge;
              bz = dz > 0 ? edge : edge + depth;
              ax = along;
              bx = along + wid;
            }
            // outer foam, wet sand, dry sand (each inset), all barely above the water plane
            m.flat(ax - 0.5, az - 0.5, bx + 0.5, bz + 0.5, -0.016, C.foam);
            m.flat(ax, az, bx, bz, -0.012, C.wetSand);
            if (depth > 6) m.flat(ax + (dx < 0 ? 0 : depth * 0.35), az + (dz < 0 ? 0 : depth * 0.35), bx - (dx > 0 ? 0 : depth * 0.35), bz - (dz > 0 ? 0 : depth * 0.35), -0.008, C.sand);
          }
        }
      }
    }
  }

  /** colliders keep everything out of the sea; low rails and causeway details dress the road edges */
  private seaEdges(m: MeshBuilder): void {
    const HR = HALF_ROAD;
    const TOP = 40;
    for (let bj = 0; bj < BLOCKS; bj++) {
      for (let bi = 0; bi < BLOCKS; bi++) {
        if (isLand(bi, bj)) continue;
        this.addBox(bi * P + HR, bj * P + HR, (bi + 1) * P - HR, (bj + 1) * P - HR, TOP);
      }
    }
    for (let j = 0; j < NODES; j++) {
      for (let i = 0; i < NODES; i++) {
        if (!nodeOk(i, j)) this.addBox(i * P - HR, j * P - HR, i * P + HR, j * P + HR, TOP);
        if (i < BLOCKS && !edgeH(i, j)) this.addBox(i * P + HR, j * P - HR, (i + 1) * P - HR, j * P + HR, TOP);
        if (j < BLOCKS && !edgeV(i, j)) this.addBox(i * P - HR, j * P + HR, i * P + HR, (j + 1) * P - HR, TOP);
      }
    }
    // rails where an existing road runs beside the sea
    for (let j = 0; j < NODES; j++) {
      for (let i = 0; i < NODES; i++) {
        if (edgeH(i, j)) {
          const a = i * P + HR;
          const b = (i + 1) * P - HR;
          if (!isLand(i, j - 1)) PR.railing(m, a, j * P - HR, b, j * P - HR + 0.5);
          if (!isLand(i, j)) PR.railing(m, a, j * P + HR - 0.5, b, j * P + HR);
        }
        if (edgeV(i, j)) {
          const a = j * P + HR;
          const b = (j + 1) * P - HR;
          if (!isLand(i - 1, j)) PR.railing(m, i * P - HR, a, i * P - HR + 0.5, b);
          if (!isLand(i, j)) PR.railing(m, i * P + HR - 0.5, a, i * P + HR, b);
        }
        if (!nodeOk(i, j)) continue;
        // road ends at the water: close the missing arms
        if (!linked(i, j, i + 1, j)) PR.railing(m, i * P + HR - 0.5, j * P - HR, i * P + HR, j * P + HR);
        if (!linked(i, j, i - 1, j)) PR.railing(m, i * P - HR, j * P - HR, i * P - HR + 0.5, j * P + HR);
        if (!linked(i, j, i, j + 1)) PR.railing(m, i * P - HR, j * P + HR - 0.5, i * P + HR, j * P + HR);
        if (!linked(i, j, i, j - 1)) PR.railing(m, i * P - HR, j * P - HR, i * P + HR, j * P - HR + 0.5);
      }
    }
  }

  private roadMarkings(m: MeshBuilder): void {
    const y = 0.05;
    for (let i = 0; i < NODES; i++) {
      for (let j = 0; j < NODES; j++) {
        if (nodeDeg(i, j) < 3) continue;
        const x = i * P;
        const z = j * P;
        const arms: [number, number][] = [];
        if (linked(i, j, i - 1, j)) arms.push([-1, 0]);
        if (linked(i, j, i + 1, j)) arms.push([1, 0]);
        if (linked(i, j, i, j - 1)) arms.push([0, -1]);
        if (linked(i, j, i, j + 1)) arms.push([0, 1]);
        for (const [dx, dz] of arms) {
          const px = -dz;
          const pz = dx;
          for (let s = -4; s <= 4; s++) {
            const off = s * 1.25;
            const cx = x + dx * 8 + px * off;
            const cz = z + dz * 8 + pz * off;
            const hl = 1.25;
            const hw = 0.38;
            if (dx !== 0) m.flat(cx - hl, cz - hw, cx + hl, cz + hw, y, C.white);
            else m.flat(cx - hw, cz - hl, cx + hw, cz + hl, y, C.white);
          }
          const rx = -dz;
          const rz = dx;
          const sxm = x + dx * 10.2 + rx * 3.0;
          const szm = z + dz * 10.2 + rz * 3.0;
          if (dx !== 0) m.flat(sxm - 0.3, szm - 3, sxm + 0.3, szm + 3, y, C.white);
          else m.flat(sxm - 3, szm - 0.3, sxm + 3, szm + 0.3, y, C.white);
        }
      }
    }
    for (let k = 0; k < NODES; k++) {
      for (let s = 0; s < BLOCKS; s++) {
        const a = s * P + 12;
        const b = (s + 1) * P - 12;
        if (edgeH(s, k)) {
          for (let t = a + 0.5; t + 2.4 < b; t += 5) m.flat(t, k * P - 0.14, t + 2.4, k * P + 0.14, y, C.white);
          for (const o of [-1, 1]) {
            const e = k * P + o * (HALF_ROAD - 1.1);
            m.flat(a, e - 0.1, b, e + 0.1, y, C.white);
          }
        }
        if (edgeV(k, s)) {
          for (let t = a + 0.5; t + 2.4 < b; t += 5) m.flat(k * P - 0.14, t, k * P + 0.14, t + 2.4, y, C.white);
          for (const o of [-1, 1]) {
            const e = k * P + o * (HALF_ROAD - 1.1);
            m.flat(e - 0.1, a, e + 0.1, b, y, C.white);
          }
        }
      }
    }
  }

  private buildBlock(m: MeshBuilder, bi: number, bj: number, rng: Rng): void {
    const type = this.block(bi, bj);
    const x0 = bi * P + HALF_ROAD;
    const z0 = bj * P + HALF_ROAD;
    const x1 = (bi + 1) * P - HALF_ROAD;
    const z1 = (bj + 1) * P - HALF_ROAD;
    m.box(x0, 0, z0, x1, CURB_H, z1, C.sidewalk, C.curb);
    const lx0 = x0 + 3;
    const lz0 = z0 + 3;
    const lx1 = x1 - 3;
    const lz1 = z1 - 3;
    const cx = (x0 + x1) / 2;
    const cz = (z0 + z1) / 2;
    const yy = CURB_H + 0.02;

    if (type === Blk.Buildings) {
      m.flat(lx0, lz0, lx1, lz1, yy, C.lot);
      this.genBuildings(m, rng, bi, bj, lx0, lz0, lx1, lz1);
      // street trees in the sidewalk strip, clear of the corners
      for (let t = x0 + 10; t < x1 - 8; t += 8.5) {
        for (const zz of [z0 + 1.4, z1 - 1.4]) {
          if (!rng.chance(0.6)) continue;
          this.trees.push({ x: t, z: zz, f: rng.chance(0.65) ? 2 + rng.int(2) : rng.int(2) });
          this.addCircle(t, zz, 0.5);
          this.casters.push({ x: t, z: zz, w: 2, d: 2, h: 7 });
        }
      }
    } else if (type === Blk.Park) {
      m.flat(lx0, lz0, lx1, lz1, yy, C.grass);
      m.flat(cx - 1.5, lz0, cx + 1.5, lz1, yy + 0.01, C.path);
      m.flat(lx0, cz - 1.5, lx1, cz + 1.5, yy + 0.01, C.path);
      // pond in the NE quadrant
      const px0 = cx + 4;
      const pz0 = cz - 11;
      m.box(px0 - 0.5, CURB_H, pz0 - 0.5, px0 + 9.5, CURB_H + 0.35, pz0 + 7.5, 0x8c8aa0, 0x8c8aa0);
      this.wm.flat(px0, pz0, px0 + 9, pz0 + 7, CURB_H + 0.37, C.water);
      this.addBox(px0 - 0.5, pz0 - 0.5, px0 + 9.5, pz0 + 7.5, 1.1);
      // benches
      for (const [bx, bz] of [[cx - 4, cz - 3], [cx + 4, cz + 3], [cx - 4, cz + 3.4]] as const) {
        m.box(bx - 1.1, CURB_H, bz - 0.4, bx + 1.1, CURB_H + 0.45, bz + 0.4, 0x7a4a2a, 0x5a3a24);
        m.box(bx - 1.1, CURB_H + 0.45, bz - 0.5, bx + 1.1, CURB_H + 0.95, bz - 0.35, 0x7a4a2a, 0x5a3a24);
        this.addBox(bx - 1.1, bz - 0.5, bx + 1.1, bz + 0.5, 1.0);
      }
      const n = 15;
      for (let i = 0; i < n; i++) {
        const tx = rng.range(lx0 + 2, lx1 - 2);
        const tz = rng.range(lz0 + 2, lz1 - 2);
        if (Math.abs(tx - cx) < 3.3 || Math.abs(tz - cz) < 3.3) continue;
        if (tx > px0 - 2 && tx < px0 + 11 && tz > pz0 - 2 && tz < pz0 + 9) continue;
        this.addTree(tx, tz, rng);
      }
      for (let i = 0; i < 6; i++) {
        const bx = rng.range(lx0 + 1, lx1 - 1);
        const bz = rng.range(lz0 + 1, lz1 - 1);
        if (Math.abs(bx - cx) < 2.5 || Math.abs(bz - cz) < 2.5) continue;
        this.bushes.push({ x: bx, z: bz });
      }
    } else if (type === Blk.Stunt) {
      m.flat(lx0, lz0, lx1, lz1, yy, 0x55536c);
      // hazard stripes along edges
      for (let s = 0; s < 14; s++) {
        const c = s % 2 === 0 ? C.hazard : 0x2a2a34;
        m.flat(lx0 + s * 2, lz0, lx0 + s * 2 + 2, lz0 + 0.6, yy + 0.01, c);
        m.flat(lx0 + s * 2, lz1 - 0.6, lx0 + s * 2 + 2, lz1, yy + 0.01, c);
      }
      const h = 2.2;
      // table-top jump: A rises toward +x, B rises toward -x, gap between
      this.addRamp(m, cx - 13, cz - 3.5, cx - 5, cz + 3.5, 1, 0, h);
      this.addRamp(m, cx + 3, cz - 3.5, cx + 11, cz + 3.5, -1, 0, h);
      this.stunt.launchX = cx - 9;
      this.stunt.launchZ = cz;
      this.stunt.landX0 = cx + 1;
      this.stunt.landZ0 = cz - 7;
      this.stunt.landX1 = cx + 17;
      this.stunt.landZ1 = cz + 7;
      // two small kickers
      this.addRamp(m, cx - 12, cz + 7, cx - 6, cz + 12, 0, -1, 1.3);
      this.addRamp(m, cx + 4, cz - 12, cx + 10, cz - 7, 0, 1, 1.3);
      // crates
      for (const [qx, qz] of [[cx + 11, cz + 10], [cx + 8.5, cz + 11], [cx - 12, cz - 11]] as const) {
        m.box(qx - 1, CURB_H, qz - 1, qx + 1, CURB_H + 2, qz + 1, 0xb58a4a, 0x9a7038);
        this.addBox(qx - 1, qz - 1, qx + 1, qz + 1, 2.3);
        this.casters.push({ x: qx, z: qz, w: 2, d: 2, h: 2 });
      }
    } else if (type >= Blk.Houses) {
      this.district(m, type, bi, bj, lx0, lz0, lx1, lz1, rng);
    } else {
      // parking lot with a spray shop canopy
      m.flat(lx0, lz0, lx1, lz1, yy, C.asphalt);
      for (let s = 0; s < 7; s++) {
        const px = lx0 + 2 + s * 3.9;
        m.flat(px - 0.1, lz0 + 1, px + 0.1, lz0 + 6.5, yy + 0.01, C.white);
        m.flat(px - 0.1, lz1 - 6.5, px + 0.1, lz1 - 1, yy + 0.01, C.white);
        if (s < 6) {
          this.lotSpots.push({ x: px + 1.95, z: lz0 + 3.8, yaw: Math.PI });
          this.lotSpots.push({ x: px + 1.95, z: lz1 - 3.8, yaw: 0 });
        }
      }
      const rx0 = cx - 6;
      const rx1 = cx + 6;
      const rz0 = cz - 4;
      const rz1 = cz + 4;
      m.box(rx0, CURB_H + 4.6, rz0, rx1, CURB_H + 5.1, rz1, 0xe0408a, 0xb02a6a);
      for (const [px, pz] of [[rx0 + 0.3, rz0 + 0.3], [rx1 - 0.3, rz0 + 0.3], [rx0 + 0.3, rz1 - 0.3], [rx1 - 0.3, rz1 - 0.3]] as const) {
        m.box(px - 0.25, CURB_H, pz - 0.25, px + 0.25, CURB_H + 4.6, pz + 0.25, 0xb8b4c8, 0x9a96ac);
        this.addCircle(px, pz, 0.4);
      }
      m.box(rx0 + 1, CURB_H + 3.7, rz1, rx1 - 1, CURB_H + 4.5, rz1 + 0.3, 0xff4fa8, 0xff4fa8, { emit: 1 });
      m.flat(rx0 + 1, rz0 + 1, rx1 - 1, rz1 - 1, yy + 0.01, 0x6a4a9a);
      this.casters.push({ x: cx, z: cz, w: 12, d: 8, h: 5.1 });
      this.spray.x = cx;
      this.spray.z = cz;
    }
  }

  private district(m: MeshBuilder, type: Blk, bi: number, bj: number, x0: number, z0: number, x1: number, z1: number, rng: Rng): void {
    const ctx: DCtx = {
      m,
      w: this.wm,
      rng,
      collide: (a, b, c, d, top) => this.addBox(a, b, c, d, top),
      circle: (x, z, r) => this.addCircle(x, z, r),
      tree: (x, z, palm) => {
        const r = rng.next();
        const f = r < palm ? 2 + (rng.chance(0.5) ? 0 : 1) : r < 0.85 ? (rng.chance(0.5) ? 0 : 1) : 4;
        this.trees.push({ x, z, f });
        this.addCircle(x, z, 0.8);
        this.casters.push({ x, z, w: 2.4, d: 2.4, h: 7 });
      },
      bush: (x, z) => this.bushes.push({ x, z }),
      caster: (x, z, w, d, h) => this.casters.push({ x, z, w, d, h }),
      building: (a, b, c, d, h) => this.buildings.push({ x0: a, z0: b, x1: c, z1: d, h }),
      park: (x, z, yaw) => this.lotSpots.push({ x, z, yaw }),
      lot: (x, z, yaw) => this.lotSpots.push({ x, z, yaw }),
      door: (tag, x, z, faceZ) => void (this.doors[tag] = { x, z, faceZ }),
    };
    let r = { x0, z0, x1, z1 };
    const shop = SHOPS.find((q) => q.bi === bi && q.bj === bj);
    if (shop) r = shopFront(ctx, r, shop.spec, shop.north);
    if (type === Blk.Houses) genHouses(ctx, r);
    else if (type === Blk.Trailer) genTrailers(ctx, r);
    else if (type === Blk.Commercial) genCommercial(ctx, r);
    else if (type === Blk.Gas) genGas(ctx, r);
    else if (type === Blk.Marina) genMarina(ctx, r);
    else if (type === Blk.Swamp) genSwamp(ctx, r);
    else if (type === Blk.Farm) genFarm(ctx, r);
    else if (type === Blk.Port) genPort(ctx, r);
    else if (type === Blk.Key) genKey(ctx, r);
    else genBeach(ctx, r);
  }

  private addTree(x: number, z: number, rng: Rng): void {
    this.trees.push({ x, z, f: this.treeKind(rng, false) });
    this.addCircle(x, z, 0.8);
    this.casters.push({ x, z, w: 2.4, d: 2.4, h: 7 });
  }

  private addRamp(m: MeshBuilder, x0: number, z0: number, x1: number, z1: number, dx: number, dz: number, h: number): void {
    const lo = dx !== 0 ? (dx > 0 ? x0 : x1) : dz > 0 ? z0 : z1;
    const len = dx !== 0 ? x1 - x0 : z1 - z0;
    this.ramps.push({ x0, z0, x1, z1, dx, dz, h, lo, len });
    m.ramp(x0, z0, x1, z1, dx, dz, h, CURB_H, 0x8a86a8, 0x6a6688, 0xf0c030);
    // side walls and a back wall (solid below the ramp top)
    // colliders are lower than the ramp crest so a climbing car's front probe clears the lip
    const t = CURB_H + h * 0.62;
    if (dx !== 0) {
      this.addBox(x0, z0 - 0.3, x1, z0 + 0.1, t);
      this.addBox(x0, z1 - 0.1, x1, z1 + 0.3, t);
      if (dx > 0) this.addBox(x1 - 0.1, z0, x1 + 0.3, z1, t);
      else this.addBox(x0 - 0.3, z0, x0 + 0.1, z1, t);
    } else {
      this.addBox(x0 - 0.3, z0, x0 + 0.1, z1, t);
      this.addBox(x1 - 0.1, z0, x1 + 0.3, z1, t);
      if (dz > 0) this.addBox(x0, z1 - 0.1, x1, z1 + 0.3, t);
      else this.addBox(x0, z0 - 0.3, x1, z0 + 0.1, t);
    }
  }

  private genBuildings(m: MeshBuilder, rng: Rng, bi: number, bj: number, x0: number, z0: number, x1: number, z1: number): void {
    const dist = Math.max(Math.abs(bi - 5), Math.abs(bj - 3.5)) * 0.9;
    const base = 6 + Math.max(0, 3 - dist) * 1.7;
    const layout = rng.int(4);
    const rects: [number, number, number, number][] = [];
    if (layout === 0) rects.push([x0, z0, x1, z1]);
    else if (layout === 1) {
      const a = rng.range(11, 17);
      rects.push([x0, z0, x0 + a, z1], [x0 + a + 2, z0, x1, z1]);
    } else if (layout === 2) {
      const a = rng.range(11, 17);
      rects.push([x0, z0, x1, z0 + a], [x0, z0 + a + 2, x1, z1]);
    } else {
      const a = rng.range(11, 16);
      const b = rng.range(11, 16);
      rects.push([x0, z0, x0 + a, z0 + b], [x0 + a + 2, z0, x1, z0 + b], [x0, z0 + b + 2, x0 + a, z1], [x0 + a + 2, z0 + b + 2, x1, z1]);
    }
    for (const [rx0, rz0, rx1, rz1] of rects) {
      const h = base + rng.range(-1.2, 3.6) + (layout === 0 ? 1.6 : 0);
      this.building(m, rng, rx0, rz0, rx1, rz1, h);
    }
  }

  private building(m: MeshBuilder, rng: Rng, x0: number, z0: number, x1: number, z1: number, h: number): void {
    const col = rng.pick(BUILD_COLS);
    const roof = shade(col, 0.62, 0.12);
    const top = CURB_H + h;
    const seed = rng.int(40);
    m.box(x0, CURB_H, z0, x1, top, z1, roof, col, { win: true, seed, vBase: CURB_H });
    // second tier on taller buildings
    let roofY = top;
    if (h > 15 && x1 - x0 > 9 && z1 - z0 > 9) {
      const e = rng.range(3.5, 6);
      m.box(x0 + 2.5, top, z0 + 2.5, x1 - 2.5, top + e, z1 - 2.5, roof, shade(col, 0.92), { win: true, seed: seed + 3, vBase: top - 4 });
      roofY = top + e;
      this.casters.push({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, w: x1 - x0 - 5, d: z1 - z0 - 5, h: h + e });
    }
    // parapet
    const pc = shade(col, 0.75, 0.1);
    m.box(x0, top, z0, x1, top + 0.6, z0 + 0.45, pc, pc);
    m.box(x0, top, z1 - 0.45, x1, top + 0.6, z1, pc, pc);
    m.box(x0, top, z0, x0 + 0.45, top + 0.6, z1, pc, pc);
    m.box(x1 - 0.45, top, z0, x1, top + 0.6, z1, pc, pc);
    // rooftop clutter
    const n = rng.int(3);
    for (let i = 0; i < n; i++) {
      const ax = rng.range(x0 + 1.5, x1 - 4);
      const az = rng.range(z0 + 1.5, z1 - 4);
      if (roofY > top && ax > x0 + 2 && ax < x1 - 5 && az > z0 + 2 && az < z1 - 5) continue;
      m.box(ax, top, az, ax + rng.range(1.5, 3), top + rng.range(0.8, 1.6), az + rng.range(1.5, 3), 0xb4b0c4, 0x8c88a4);
    }
    if (rng.chance(0.35)) {
      const ax = x0 + 1.2;
      const az = z0 + 1.2;
      m.box(ax, roofY, az, ax + 0.18, roofY + rng.range(3, 6), az + 0.18, 0x6a6682, 0x6a6682);
      m.box(ax - 0.15, roofY + 2.4, az - 0.15, ax + 0.33, roofY + 2.55, az + 0.33, 0xff3a3a, 0xff3a3a, { emit: 1 });
    }
    // ground-floor details on the two camera-facing sides (+z, +x)
    const len = x1 - x0;
    if (len > 8) {
      const aw = rng.pick(AWN);
      const a0 = x0 + rng.range(1, 3);
      const a1 = Math.min(x1 - 1, a0 + rng.range(6, 11));
      m.box(a0, CURB_H + 3.1, z1, a1, CURB_H + 3.55, z1 + 1.5, aw, shade(aw, 0.78));
      m.box(a0 + 1.2, CURB_H, z1, a0 + 3.2, CURB_H + 2.5, z1 + 0.14, 0x2a2438, 0x2a2438);
      const nc = rng.pick(NEON);
      const s0 = rng.range(x0 + 1.5, Math.max(x0 + 1.6, x1 - 6));
      m.box(s0, CURB_H + 4.2, z1, Math.min(x1 - 0.5, s0 + rng.range(3, 5.5)), CURB_H + 5.3, z1 + 0.3, nc, nc, { emit: 1 });
    }
    const lz = z1 - z0;
    if (lz > 8 && rng.chance(0.7)) {
      const nc = rng.pick(NEON);
      const s0 = rng.range(z0 + 1.5, Math.max(z0 + 1.6, z1 - 6));
      m.box(x1, CURB_H + 4.2, s0, x1 + 0.3, CURB_H + 5.3, Math.min(z1 - 0.5, s0 + rng.range(3, 5)), nc, nc, { emit: 1 });
    }
    this.buildings.push({ x0, z0, x1, z1, h: roofY - CURB_H });
    this.casters.push({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, w: x1 - x0, d: z1 - z0, h: h });
    this.addBox(x0, z0, x1, z1, top + (roofY - top));
  }

  private streetFurniture(m: MeshBuilder): void {
    const off = HALF_ROAD + 1.0;
    const landSide = (i: number, j: number, horiz: boolean, o: number): boolean => (horiz ? isLand(i, o < 0 ? j - 1 : j) : isLand(o < 0 ? i - 1 : i, j));
    const placeLamp = (x: number, z: number, tx: number, tz: number): void => {
      PR.lampPost(m, x, z, tx, tz);
      this.addCircle(x, z, 0.3);
      this.lamps.push({ x, z, gx: x + tx * 3.4, gz: z + tz * 3.4 });
    };
    for (let k = 0; k < NODES; k++) {
      for (let s = 0; s < BLOCKS; s++) {
        for (const o of [-1, 1]) {
          // lamps alternate sides along the road (0.27 / 0.73 of the segment)
          const t = s * P + P * (o < 0 ? 0.27 : 0.73);
          if (edgeH(s, k) && landSide(s, k, true, o)) placeLamp(t, k * P + o * off, 0, -o);
          if (edgeV(k, s) && landSide(k, s, false, o)) placeLamp(k * P + o * off, t, -o, 0);
        }
        // causeway lamps on both rails
        if (edgeH(s, k) && isBridgeH(s, k)) {
          placeLamp(s * P + P * 0.3, k * P - off + 0.4, 0, 1);
          placeLamp(s * P + P * 0.7, k * P + off - 0.4, 0, -1);
        }
      }
    }
    // sidewalk dressing: hydrants, bins, benches, bus stops, meters, news boxes
    const rng = this.rng;
    for (let k = 0; k < NODES; k++) {
      for (let s = 0; s < BLOCKS; s++) {
        for (const o of [-1, 1]) {
          for (const horiz of [true, false]) {
            if (horiz ? !edgeH(s, k) : !edgeV(k, s)) continue;
            if (!landSide(horiz ? s : k, horiz ? k : s, horiz, o)) continue;
            const bi = horiz ? s : o < 0 ? k - 1 : k;
            const bj = horiz ? (o < 0 ? k - 1 : k) : s;
            const type = this.block(bi, bj);
            const city = type === Blk.Buildings || type === Blk.Commercial || type === Blk.Gas;
            const base = s * P;
            const road = k * P + o * (HALF_ROAD + 0.9 + 1.4);
            const at = (a: number, d = 0): [number, number] => (horiz ? [base + a, road + d * -o] : [road + d * -o, base + a]);
            if (rng.chance(0.55)) {
              const [x, z] = at(11 + rng.range(0, 6));
              PR.hydrant(this.pm, x, z);
              this.addCircle(x, z, 0.3);
            }
            if (rng.chance(city ? 0.7 : 0.35)) {
              const [x, z] = at(26 + rng.range(-3, 3));
              PR.bin(this.pm, x, z, rng.pick([0x3a8a5a, 0x3a6ac8, 0x8a8aa0]));
              this.addCircle(x, z, 0.35);
            }
            if (city && rng.chance(0.5)) {
              const [x, z] = at(18);
              PR.busStop(this.pm, x, z, horiz);
              this.addBox(x - (horiz ? 2.4 : 1), z - (horiz ? 1 : 2.4), x + (horiz ? 2.4 : 1), z + (horiz ? 1 : 2.4), CURB_H + 2.6);
            } else if (rng.chance(0.4)) {
              const [x, z] = at(21);
              PR.parkBench(this.pm, x, z, horiz);
              this.addBox(x - (horiz ? 1 : 0.4), z - (horiz ? 0.4 : 1), x + (horiz ? 1 : 0.4), z + (horiz ? 0.4 : 1), CURB_H + 0.9);
            }
            if (type === Blk.Commercial || type === Blk.Buildings) {
              for (let q = 0; q < 3; q++) {
                const [x, z] = at(31 + q * 3.2);
                PR.meter(this.pm, x, z);
              }
              if (rng.chance(0.5)) {
                const [x, z] = at(9);
                PR.newsBox(this.pm, x, z, rng.pick([0xd8453a, 0x3a7ad8, 0xe0b030]));
              }
            }
          }
        }
      }
    }
    // utility poles + wires through the low-rise districts
    const poleBlocks = new Set<number>([Blk.Houses, Blk.Trailer, Blk.Farm, Blk.Swamp, Blk.Key]);
    const wy = CURB_H + 6.9;
    for (let k = 0; k < NODES; k++) {
      for (let s = 0; s < BLOCKS; s++) {
        if (edgeH(s, k) && (poleBlocks.has(this.blockAt(s, k)) || poleBlocks.has(this.blockAt(s, k - 1)))) {
          const z = k * P + (isLand(s, k) ? 1 : -1) * (HALF_ROAD + 0.7);
          PR.powerPole(this.pm, s * P + P / 2, z, false);
          this.addCircle(s * P + P / 2, z, 0.25);
          if (edgeH(s + 1, k) && (poleBlocks.has(this.blockAt(s + 1, k)) || poleBlocks.has(this.blockAt(s + 1, k - 1)))) {
            const z2 = k * P + (isLand(s + 1, k) ? 1 : -1) * (HALF_ROAD + 0.7);
            for (const w of [-0.9, 0, 0.9]) PR.wire(this.pm, s * P + P / 2, wy, z + w * 0, (s + 1) * P + P / 2, wy, z2 + w * 0);
          }
        }
      }
    }
    // traffic signal masts at every proper junction
    for (let i = 0; i < NODES; i++) {
      for (let j = 0; j < NODES; j++) {
        if (nodeDeg(i, j) < 3) continue;
        for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const) {
          const bi = sx < 0 ? i - 1 : i;
          const bj = sz < 0 ? j - 1 : j;
          if (!isLand(bi, bj)) continue;
          const x = i * P + sx * 6.8;
          const z = j * P + sz * 6.8;
          // SW(-,+) & NE(+,-) serve E-W traffic, NW & SE serve N-S
          const axis = sx * sz < 0 ? 0 : 1;
          const hx = axis === 0 ? x : x - sx * 4.1;
          const hz = axis === 0 ? z - sz * 4.1 : z;
          PR.signalMast(this.pm, x, z, hx, hz, axis);
          this.addCircle(x, z, 0.3);
          this.tlights.push({ x, z, i, j, axis, hx, hz });
        }
      }
    }
  }

  blockAt(bi: number, bj: number): Blk {
    return isLand(bi, bj) ? this.blockType[bj * BLOCKS + bi] : Blk.Sea;
  }

  /** invisible walls just outside the outermost roads (the ocean beyond is not drivable) */
  private perimeter(): void {
    const a = -HALF_ROAD;
    const b = WORLD + HALF_ROAD;
    const n = 80;
    this.addBox(a - n, a - n, b + n, a, 60);
    this.addBox(a - n, b, b + n, b + n, 60);
    this.addBox(a - n, a, a, b, 60);
    this.addBox(b, a, b + n, b, 60);
  }

  /** tree sprite frame: palms dominate on the beach, flame trees add red accents */
  private treeKind(rng: Rng, beach: boolean): number {
    const r = rng.next();
    if (beach) return r < 0.8 ? 2 + (r < 0.4 ? 0 : 1) : 4;
    return r < 0.34 ? 2 + (r < 0.17 ? 0 : 1) : r < 0.82 ? (r < 0.58 ? 0 : 1) : 4;
  }

  // ------------------------------------------------ sidewalk graph & spots
  private buildPedGraph(): void {
    const cnt = NODES * NODES * 4;
    this.pedNodeCount = cnt;
    this.pedX = new Float32Array(cnt);
    this.pedZ = new Float32Array(cnt);
    this.pedOk = new Uint8Array(cnt);
    this.pedAdj = Array.from({ length: cnt }, () => []);
    const id = (i: number, j: number, q: number): number => (i * NODES + j) * 4 + q;
    const sgn: [number, number][] = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < NODES; i++) {
      for (let j = 0; j < NODES; j++) {
        for (let q = 0; q < 4; q++) {
          const n = id(i, j, q);
          this.pedX[n] = i * P + sgn[q][0] * CORNER;
          this.pedZ[n] = j * P + sgn[q][1] * CORNER;
          const bi = sgn[q][0] < 0 ? i - 1 : i;
          const bj = sgn[q][1] < 0 ? j - 1 : j;
          this.pedOk[n] = isLand(bi, bj) && this.block(bi, bj) !== Blk.Swamp ? 1 : 0;
        }
      }
    }
    const link = (a: number, b: number, code: number): void => {
      this.pedAdj[a].push(b, code);
      this.pedAdj[b].push(a, code);
    };
    for (let bj = 0; bj < BLOCKS; bj++) {
      for (let bi = 0; bi < BLOCKS; bi++) {
        if (!this.pedOk[id(bi, bj, 2)]) continue;
        const tl = id(bi, bj, 2);
        const tr = id(bi + 1, bj, 3);
        const br = id(bi + 1, bj + 1, 0);
        const bl = id(bi, bj + 1, 1);
        link(tl, tr, 0);
        link(tr, br, 0);
        link(br, bl, 0);
        link(bl, tl, 0);
      }
    }
    const has = (bi: number, bj: number): boolean => isLand(bi, bj) && this.block(bi, bj) !== Blk.Swamp;
    for (let i = 0; i < NODES; i++) {
      for (let j = 0; j < NODES; j++) {
        if (has(i - 1, j - 1) && has(i, j - 1)) link(id(i, j, 0), id(i, j, 1), 2);
        if (has(i, j - 1) && has(i, j)) link(id(i, j, 1), id(i, j, 2), 1);
        if (has(i, j) && has(i - 1, j)) link(id(i, j, 2), id(i, j, 3), 2);
        if (has(i - 1, j) && has(i - 1, j - 1)) link(id(i, j, 3), id(i, j, 0), 1);
      }
    }
  }

  nearestPedNode(x: number, z: number): number {
    const i0 = Math.max(0, Math.min(NODES - 1, Math.round(x / P)));
    const j0 = Math.max(0, Math.min(NODES - 1, Math.round(z / P)));
    let best = -1;
    let bd = 1e9;
    for (let di = -1; di <= 1; di++) {
      for (let dj = -1; dj <= 1; dj++) {
        const i = i0 + di;
        const j = j0 + dj;
        if (i < 0 || j < 0 || i >= NODES || j >= NODES) continue;
        for (let q = 0; q < 4; q++) {
          const n = (i * NODES + j) * 4 + q;
          if (!this.pedOk[n]) continue;
          const d = (this.pedX[n] - x) ** 2 + (this.pedZ[n] - z) ** 2;
          if (d < bd) {
            bd = d;
            best = n;
          }
        }
      }
    }
    return best;
  }

  private makeSpots(rng: Rng): void {
    for (let k = 0; k < NODES; k++) {
      for (let sg = 0; sg < BLOCKS; sg++) {
        for (const dir of [1, -1]) {
          for (const sp of [15, 31]) {
            if (!rng.chance(0.14)) continue;
            const along = dir > 0 ? sg * P + sp : (sg + 1) * P - sp;
            // dir>0 parks on the +z/+x side of the road, which must border land
            if (edgeH(sg, k) && isLand(sg, dir > 0 ? k : k - 1)) this.parkSpots.push({ x: along, z: k * P + dir * PARK_OFF, yaw: dir > 0 ? Math.PI / 2 : -Math.PI / 2 });
            if (edgeV(k, sg) && isLand(dir > 0 ? k - 1 : k, sg)) this.parkSpots.push({ x: k * P - dir * PARK_OFF, z: along, yaw: dir > 0 ? 0 : Math.PI });
          }
        }
      }
    }
  }
}
