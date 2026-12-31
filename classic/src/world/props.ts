import { CURB_H } from '../config';
import { MeshBuilder, type Hex } from '../render/builder';

const Y = CURB_H;
const IRON = 0x4a4860;
const IRON_D = 0x34324a;
const CONC = 0xcfc8ba;
const CONC_D = 0xa8a090;

/** Props never dissolve (cut: 0): only big solids are allowed to open up around the player. */
const O = { cut: 0 };

/** curved davit street lamp; the lit head hangs `reach` units out toward (tx,tz) */
export function lampPost(m: MeshBuilder, x: number, z: number, tx: number, tz: number): void {
  m.box(x - 0.24, Y, z - 0.24, x + 0.24, Y + 0.45, z + 0.24, CONC, CONC_D, O);
  m.box(x - 0.12, Y + 0.45, z - 0.12, x + 0.12, Y + 5.0, z + 0.12, IRON, IRON_D, O);
  m.box(x - 0.17, Y + 1.2, z - 0.17, x + 0.17, Y + 1.35, z + 0.17, IRON_D, IRON_D, O);
  // curved arm: rise, then out
  const ax = x + tx * 0.6;
  const az = z + tz * 0.6;
  m.box(Math.min(x, ax) - 0.08, Y + 4.8, Math.min(z, az) - 0.08, Math.max(x, ax) + 0.08, Y + 5.2, Math.max(z, az) + 0.08, IRON, IRON_D, O);
  const hx = x + tx * 1.7;
  const hz = z + tz * 1.7;
  m.box(Math.min(ax, hx) - 0.07, Y + 5.1, Math.min(az, hz) - 0.07, Math.max(ax, hx) + 0.07, Y + 5.25, Math.max(az, hz) + 0.07, IRON, IRON_D, O);
  // lamp head: grey hood with a glowing lens underneath
  m.box(hx - 0.38, Y + 4.98, hz - 0.38, hx + 0.38, Y + 5.2, hz + 0.38, 0x8a88a2, 0x6a6882, O);
  m.box(hx - 0.28, Y + 4.93, hz - 0.28, hx + 0.28, Y + 4.99, hz + 0.28, 0xfff0c0, 0xfff0c0, { emit: 1, cut: 0 });
}

/** signal mast: corner pole + arm out over the road with a 3-lens housing; returns housing centre */
export function signalMast(m: MeshBuilder, x: number, z: number, hx: number, hz: number, axis: number): void {
  m.box(x - 0.14, Y, z - 0.14, x + 0.14, Y + 5.3, z + 0.14, IRON, IRON_D, O);
  m.box(x - 0.2, Y, z - 0.2, x + 0.2, Y + 0.35, z + 0.2, IRON_D, IRON_D, O);
  // arm
  m.box(Math.min(x, hx) - 0.07, Y + 4.85, Math.min(z, hz) - 0.07, Math.max(x, hx) + 0.07, Y + 5.0, Math.max(z, hz) + 0.07, IRON, IRON_D, O);
  // housing (thin along the traffic axis so the lenses show on both faces)
  const tx = axis === 0 ? 0.2 : 0.32;
  const tz = axis === 0 ? 0.32 : 0.2;
  m.box(hx - tx, Y + 3.55, hz - tz, hx + tx, Y + 4.85, hz + tz, 0x23212f, 0x23212f, O);
  // visor + dim lenses on both faces
  const lens: [number, Hex][] = [[4.45, 0x4a1418], [4.2, 0x4a3a10], [3.95, 0x0f3a22]];
  for (const [yy, col] of lens) {
    if (axis === 0) {
      m.box(hx - tx - 0.03, Y + yy - 0.11, hz - 0.17, hx + tx + 0.03, Y + yy + 0.11, hz + 0.17, col, col, O);
    } else {
      m.box(hx - 0.17, Y + yy - 0.11, hz - tz - 0.03, hx + 0.17, Y + yy + 0.11, hz + tz + 0.03, col, col, O);
    }
  }
}

export function hydrant(m: MeshBuilder, x: number, z: number): void {
  m.box(x - 0.2, Y, z - 0.2, x + 0.2, Y + 0.12, z + 0.2, IRON_D, IRON_D, O);
  m.box(x - 0.14, Y + 0.12, z - 0.14, x + 0.14, Y + 0.7, z + 0.14, 0xd8382c, 0xa82a22, O);
  m.box(x - 0.18, Y + 0.7, z - 0.18, x + 0.18, Y + 0.82, z + 0.18, 0xe8a030, 0xc08020, O);
  m.box(x - 0.3, Y + 0.38, z - 0.07, x + 0.3, Y + 0.5, z + 0.07, 0xd8382c, 0xa82a22, O);
}

export function bin(m: MeshBuilder, x: number, z: number, col: Hex = 0x3a8a5a): void {
  m.box(x - 0.28, Y, z - 0.28, x + 0.28, Y + 0.85, z + 0.28, col, col, O);
  m.box(x - 0.32, Y + 0.85, z - 0.32, x + 0.32, Y + 0.95, z + 0.32, IRON, IRON_D, O);
}

export function parkBench(m: MeshBuilder, x: number, z: number, alongX: boolean): void {
  const w = 1.0;
  const d = 0.35;
  const [hx, hz] = alongX ? [w, d] : [d, w];
  m.box(x - hx, Y + 0.38, z - hz, x + hx, Y + 0.48, z + hz, 0x9a6a3a, 0x7a5028, O);
  if (alongX) m.box(x - hx, Y + 0.5, z - hz - 0.08, x + hx, Y + 1.0, z - hz, 0x9a6a3a, 0x7a5028, O);
  else m.box(x - hx - 0.08, Y + 0.5, z - hz, x - hx, Y + 1.0, z + hz, 0x9a6a3a, 0x7a5028, O);
  for (const s of [-1, 1]) {
    const lx = alongX ? x + s * (w - 0.15) : x;
    const lz = alongX ? z : z + s * (w - 0.15);
    m.box(lx - 0.07, Y, lz - 0.07, lx + 0.07, Y + 0.4, lz + 0.07, IRON, IRON_D, O);
  }
}

/** glass-walled bus shelter with a bench and an ad panel */
export function busStop(m: MeshBuilder, x: number, z: number, alongX: boolean): void {
  const L = 2.4;
  const D = 1.0;
  const [hx, hz] = alongX ? [L, D] : [D, L];
  for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as const) {
    m.box(x + sx * (hx - 0.08) - 0.06, Y, z + sz * (hz - 0.08) - 0.06, x + sx * (hx - 0.08) + 0.06, Y + 2.5, z + sz * (hz - 0.08) + 0.06, IRON, IRON_D, O);
  }
  m.box(x - hx, Y + 2.5, z - hz, x + hx, Y + 2.68, z + hz, 0x3a8ab8, 0x2a6a90, O);
  // back panel (glass)
  if (alongX) m.box(x - hx + 0.1, Y + 0.3, z - hz, x + hx - 0.1, Y + 2.4, z - hz + 0.05, 0x9ad8e8, 0x7ab8c8, O);
  else m.box(x - hx, Y + 0.3, z - hz + 0.1, x - hx + 0.05, Y + 2.4, z + hz - 0.1, 0x9ad8e8, 0x7ab8c8, O);
  // lit ad
  if (alongX) m.box(x + hx - 1.2, Y + 0.7, z - hz + 0.06, x + hx - 0.2, Y + 1.9, z - hz + 0.12, 0xffe9a0, 0xffe9a0, { emit: 1, cut: 0 });
  else m.box(x - hx + 0.06, Y + 0.7, z + hz - 1.2, x - hx + 0.12, Y + 1.9, z + hz - 0.2, 0xffe9a0, 0xffe9a0, { emit: 1, cut: 0 });
  // bench
  const [bx, bz] = alongX ? [x - 0.4, z - hz + 0.45] : [x - hx + 0.45, z - 0.4];
  parkBench(m, bx, bz, alongX);
}

export function mailbox(m: MeshBuilder, x: number, z: number): void {
  m.box(x - 0.08, Y, z - 0.08, x + 0.08, Y + 0.95, z + 0.08, IRON, IRON_D, O);
  m.box(x - 0.3, Y + 0.95, z - 0.2, x + 0.3, Y + 1.35, z + 0.2, 0x2a48c8, 0x1e3698, O);
}

export function newsBox(m: MeshBuilder, x: number, z: number, col: Hex): void {
  m.box(x - 0.25, Y, z - 0.22, x + 0.25, Y + 0.95, z + 0.22, col, col, O);
  m.box(x - 0.2, Y + 0.55, z - 0.23, x + 0.2, Y + 0.85, z + 0.23, 0xcfe8f0, 0x9ab8c8, O);
}

export function meter(m: MeshBuilder, x: number, z: number): void {
  m.box(x - 0.05, Y, z - 0.05, x + 0.05, Y + 1.1, z + 0.05, IRON, IRON_D, O);
  m.box(x - 0.14, Y + 1.1, z - 0.1, x + 0.14, Y + 1.4, z + 0.1, 0x8a8aa8, 0x6a6a88, O);
}

/** wooden utility pole with a crossbar; wires are strung between poles by the caller */
export function powerPole(m: MeshBuilder, x: number, z: number, alongX: boolean): void {
  m.box(x - 0.14, Y, z - 0.14, x + 0.14, Y + 7.4, z + 0.14, 0x6a4a30, 0x4a3220, O);
  const [hx, hz] = alongX ? [0.07, 1.0] : [1.0, 0.07];
  m.box(x - hx, Y + 6.8, z - hz, x + hx, Y + 6.95, z + hz, 0x6a4a30, 0x4a3220, O);
  m.box(x - 0.35, Y + 6.2, z - 0.2, x + 0.35, Y + 6.8, z + 0.2, 0x7a7a8a, 0x5a5a6a, O); // transformer
}

/** a sagging wire between two points (3 straight segments) */
export function wire(m: MeshBuilder, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number): void {
  const col = 0x1e1c2c;
  let px = x0;
  let py = y0;
  let pz = z0;
  for (let i = 1; i <= 4; i++) {
    const t = i / 4;
    const sag = Math.sin(t * Math.PI) * 0.35;
    const nx = x0 + (x1 - x0) * t;
    const ny = y0 + (y1 - y0) * t - sag;
    const nz = z0 + (z1 - z0) * t;
    m.box(Math.min(px, nx) - 0.025, Math.min(py, ny) - 0.025, Math.min(pz, nz) - 0.025, Math.max(px, nx) + 0.025, Math.max(py, ny) + 0.025, Math.max(pz, nz) + 0.025, col, col, O);
    px = nx;
    py = ny;
    pz = nz;
  }
}

export function railing(m: MeshBuilder, x0: number, z0: number, x1: number, z1: number): void {
  m.box(x0, 0, z0, x1, 0.95, z1, 0xe4dcc8, 0xbab198, O);
  m.box(x0 - 0.05, 0.95, z0 - 0.05, x1 + 0.05, 1.1, z1 + 0.05, 0xf4ecd8, 0xd0c8b0, O);
}

export function bollard(m: MeshBuilder, x: number, z: number): void {
  m.box(x - 0.12, Y, z - 0.12, x + 0.12, Y + 0.7, z + 0.12, 0xe8d838, 0xc8b828, O);
}
