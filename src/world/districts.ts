import { CURB_H } from '../config';
import type { Rng } from '../util/math';
import { MeshBuilder, type Hex } from '../render/builder';

/** Everything a district generator needs from the City, without exposing its private collider API. */
export interface DCtx {
  m: MeshBuilder;
  /** water surfaces: built into a separate mesh with the animated ocean material */
  w: MeshBuilder;
  rng: Rng;
  collide(x0: number, z0: number, x1: number, z1: number, top: number): void;
  circle(x: number, z: number, r: number): void;
  tree(x: number, z: number, palm: number): void;
  bush(x: number, z: number): void;
  caster(x: number, z: number, w: number, d: number, h: number): void;
  building(x0: number, z0: number, x1: number, z1: number, h: number): void;
  park(x: number, z: number, yaw: number): void;
  lot(x: number, z: number, yaw: number): void;
}

export interface Rect {
  x0: number;
  z0: number;
  x1: number;
  z1: number;
}

const Y = CURB_H;
const YY = Y + 0.02;

const K = {
  lawn: 0x5ab84e,
  lawn2: 0x4ea644,
  drive: 0xbdb7c6,
  walk: 0xe4dcc8,
  gravel: 0xcdb98e,
  asphalt: 0x3e3d52,
  stall: 0xe6e6f2,
  sand: 0xe6d29a,
  wet: 0xc9b278,
  wood: 0x9a6a3a,
  woodD: 0x6a4626,
  brick: 0xa8503c,
  white: 0xf4f2ee,
  pole: 0x6a6682,
  pool: 0x58c8e8,
  poolEdge: 0xe8e4d8,
};
const WALLS: Hex[] = [0xf4ecd0, 0xf0c8c0, 0xbfe0d8, 0xe8e0a8, 0xcfd8ec, 0xf4f0e8, 0xe8b890, 0xd8e8b8];
const ROOFS: Hex[] = [0x9a4a38, 0x2f7a5a, 0x6a5a78, 0x8a5a40, 0x3a6a8a, 0xa8603c];
const TRAIL: Hex[] = [0xf0b0c0, 0xc8d8e8, 0xf4f0e0, 0xbcd8c0, 0xe8d8a0];
const AWN: Hex[] = [0xd8453a, 0x3a7ad8, 0x2fa86a, 0xe0b030, 0xa84ad0];
const BOATS: Hex[] = [0xf4f4f8, 0xd8453a, 0x3a7ad8, 0xf0c030];
const UMB: Hex[] = [0xff5a5a, 0xffd23a, 0x3ad0e8, 0xff8ad8, 0x6ae86a];

function shade(h: Hex, k: number): Hex {
  const r = Math.min(255, (((h >> 16) & 255) * k) | 0);
  const g = Math.min(255, (((h >> 8) & 255) * k) | 0);
  const b = Math.min(255, ((h & 255) * k + 14) | 0);
  return (r << 16) | (g << 8) | b;
}

function overlaps(a: Rect, x: number, z: number, pad: number): boolean {
  return x > a.x0 - pad && x < a.x1 + pad && z > a.z0 - pad && z < a.z1 + pad;
}

// ------------------------------------------------------------------ houses
export function genHouses(c: DCtx, r: Rect): void {
  const cx = (r.x0 + r.x1) / 2;
  const cz = (r.z0 + r.z1) / 2;
  c.m.flat(r.x0, r.z0, r.x1, r.z1, YY, K.lawn);
  const g = 0.5;
  houseLot(c, r.x0, r.z0, cx - g, cz - g, -1);
  houseLot(c, cx + g, r.z0, r.x1, cz - g, -1);
  houseLot(c, r.x0, cz + g, cx - g, r.z1, 1);
  houseLot(c, cx + g, cz + g, r.x1, r.z1, 1);
}

function houseLot(c: DCtx, x0: number, z0: number, x1: number, z1: number, front: number): void {
  const { m, rng } = c;
  // lawn variation + a lighter patch for texture
  m.flat(x0 + 0.5, z0 + 0.5, x1 - 0.5, z1 - 0.5, YY + 0.005, K.lawn2);
  const hw = rng.range(7, 8.6);
  const hd = rng.range(4.8, 6);
  const hx0 = x0 + rng.range(1.2, Math.max(1.3, x1 - x0 - hw - 3.4));
  const hx1 = hx0 + hw;
  const hz0 = front < 0 ? z0 + 3.4 : z1 - 3.4 - hd;
  const hz1 = hz0 + hd;
  const wallH = rng.range(3.3, 3.9);
  const wall = rng.pick(WALLS);
  const roof = rng.pick(ROOFS);
  const rise = rng.range(1.9, 2.6);
  const house: Rect = { x0: hx0, z0: hz0, x1: hx1, z1: hz1 };

  // driveway + walkway from the street edge
  const streetZ = front < 0 ? z0 : z1;
  const dx0 = hx0 + 0.6;
  const dz0 = Math.min(streetZ, front < 0 ? hz0 : hz1);
  const dz1 = Math.max(streetZ, front < 0 ? hz0 : hz1);
  m.flat(dx0, dz0, dx0 + 3, dz1, YY + 0.012, K.drive);
  m.flat(hx1 - 2.2, dz0, hx1 - 1.4, dz1, YY + 0.012, K.walk);
  if (rng.chance(0.62)) c.park(dx0 + 1.5, streetZ + (front < 0 ? 2.8 : -2.8), front < 0 ? Math.PI : 0);

  // walls (procedural windows) and gable roof
  m.box(hx0, Y, hz0, hx1, Y + wallH, hz1, wall, wall, { win: true, seed: rng.int(40), vBase: Y, noTop: true });
  const alongX = hw > hd;
  m.gable(hx0, hz0, hx1, hz1, Y + wallH, rise, alongX, roof, shade(wall, 0.92), 0.55);
  // chimney
  const chx = hx0 + hw * 0.7;
  const chz = (hz0 + hz1) / 2 + (alongX ? 0 : 0);
  m.box(chx - 0.4, Y + wallH, chz - 0.4, chx + 0.4, Y + wallH + rise + 0.9, chz + 0.4, K.brick, K.brick);
  // door + porch + awning on the street-facing wall
  const fz = front < 0 ? hz0 : hz1;
  const dxm = hx1 - 1.8;
  const pz0 = front < 0 ? fz - 1.5 : fz;
  const pz1 = front < 0 ? fz : fz + 1.5;
  m.box(dxm - 1.4, Y, pz0, dxm + 1.4, Y + 0.18, pz1, K.walk, K.walk);
  m.box(dxm - 0.5, Y + 0.18, front < 0 ? fz - 0.12 : fz, dxm + 0.5, Y + 2.3, front < 0 ? fz : fz + 0.12, 0x6a3a2a, 0x6a3a2a);
  const awz0 = front < 0 ? fz - 1.6 : fz;
  const awz1 = front < 0 ? fz : fz + 1.6;
  m.box(dxm - 1.5, Y + 2.7, awz0, dxm + 1.5, Y + 2.9, awz1, roof, shade(roof, 0.8));
  c.building(hx0, hz0, hx1, hz1, wallH + rise);
  c.collide(hx0, hz0, hx1, hz1, Y + wallH + rise);
  c.caster((hx0 + hx1) / 2, (hz0 + hz1) / 2, hw, hd, wallH + rise * 0.6);

  // mailbox by the curb
  const mx = hx1 + 0.8;
  const mz = streetZ + (front < 0 ? 0.9 : -0.9);
  m.box(mx - 0.07, Y, mz - 0.07, mx + 0.07, Y + 0.9, mz + 0.07, K.woodD, K.woodD);
  m.box(mx - 0.25, Y + 0.9, mz - 0.18, mx + 0.25, Y + 1.25, mz + 0.18, 0x3a5ad0, 0x2a44a8);

  // white picket fence on part of the street frontage
  if (rng.chance(0.4)) {
    const fzz = streetZ + (front < 0 ? 0.35 : -0.35);
    const segs: [number, number][] = [[x0 + 0.3, dx0 - 0.3], [dx0 + 3.3, x1 - 0.3]];
    for (const [a, b] of segs) {
      if (b - a < 1) continue;
      m.box(a, Y, fzz - 0.06, b, Y + 0.85, fzz + 0.06, K.white, K.white);
      c.collide(a, fzz - 0.1, b, fzz + 0.1, Y + 0.9);
    }
  }

  // yard: back-yard pool or a boat on a trailer
  const backZ0 = front < 0 ? hz1 + 0.8 : z0 + 0.8;
  const backZ1 = front < 0 ? z1 - 0.8 : hz0 - 0.8;
  const roomZ = backZ1 - backZ0;
  let used = false;
  if (roomZ >= 3.6 && rng.chance(0.3)) {
    const px0 = hx0 + 0.5;
    const pz0b = front < 0 ? backZ0 : backZ1 - 3.2;
    m.flat(px0 - 0.4, pz0b - 0.4, px0 + 5.4, pz0b + 3.6, YY + 0.012, K.poolEdge);
    m.flat(px0, pz0b, px0 + 5, pz0b + 3.2, YY + 0.03, K.pool);
    c.collide(px0 - 0.4, pz0b - 0.4, px0 + 5.4, pz0b + 3.6, Y + 0.3);
    used = true;
  } else if (x1 - hx1 >= 3 && rng.chance(0.4)) {
    const bx = hx1 + (x1 - hx1) / 2 + 0.1;
    const bz = (hz0 + hz1) / 2;
    const bc = rng.pick(BOATS);
    m.box(bx - 0.55, Y + 0.1, bz - 2.2, bx + 0.55, Y + 0.3, bz + 2.2, 0x3a3a46, 0x3a3a46);
    m.box(bx - 0.85, Y + 0.3, bz - 2.1, bx + 0.85, Y + 1.0, bz + 1.6, bc, shade(bc, 0.82));
    m.box(bx - 0.5, Y + 1.0, bz - 0.4, bx + 0.5, Y + 1.5, bz + 0.6, 0x2a6aa8, 0x2a6aa8);
    c.collide(bx - 0.9, bz - 2.2, bx + 0.9, bz + 2.2, Y + 1.5);
    used = true;
  }

  // trees (palms favoured) and shrubs
  const nt = 1 + rng.int(3);
  for (let i = 0; i < nt; i++) {
    for (let tries = 0; tries < 8; tries++) {
      const tx = rng.range(x0 + 1.2, x1 - 1.2);
      const tz = rng.range(z0 + 1.2, z1 - 1.2);
      if (overlaps(house, tx, tz, 1.4)) continue;
      if (tx > dx0 - 0.8 && tx < dx0 + 3.8 && Math.abs(tz - streetZ) < Math.abs(streetZ - (front < 0 ? hz0 : hz1))) continue;
      if (used && Math.abs(tz - (hz0 + hz1) / 2) < 4 && tx > hx1) continue;
      c.tree(tx, tz, 0.5);
      break;
    }
  }
  const nb = 2 + rng.int(4);
  for (let i = 0; i < nb; i++) {
    const bx = rng.range(hx0 - 0.4, hx1 + 0.4);
    const bz = (front < 0 ? hz1 + 0.6 : hz0 - 0.6) + rng.range(-0.3, 0.3);
    c.bush(bx, bz);
  }
}

// ---------------------------------------------------------------- trailers
export function genTrailers(c: DCtx, r: Rect): void {
  const { m, rng } = c;
  const cx = (r.x0 + r.x1) / 2;
  const cz = (r.z0 + r.z1) / 2;
  m.flat(r.x0, r.z0, r.x1, r.z1, YY, K.gravel);
  m.flat(r.x0, r.z0, r.x1, r.z0 + 0.8, YY + 0.01, K.lawn);
  m.flat(r.x0, r.z1 - 0.8, r.x1, r.z1, YY + 0.01, K.lawn);
  const rows = [cz - 9.6, cz, cz + 9.6];
  for (let ri = 0; ri < rows.length; ri++) {
    const rz = rows[ri];
    for (let ci = 0; ci < 2; ci++) {
      const tx0 = ci === 0 ? r.x0 + 0.9 : cx + 0.8;
      const tw = rng.range(11, 12.6);
      const td = 4.4;
      if (rng.chance(0.1)) {
        // empty pad with a junk car
        c.lot(tx0 + tw / 2, rz, rng.chance(0.5) ? Math.PI / 2 : -Math.PI / 2);
        continue;
      }
      const tz0 = rz - td / 2;
      const tz1 = rz + td / 2;
      const tx1 = tx0 + tw;
      const col = rng.pick(TRAIL);
      const roof = shade(rng.pick([0xd8dce8, 0xb8c0d0, 0xc8a890]), 1);
      m.box(tx0, Y, tz0, tx1, Y + 2.9, tz1, col, col, { win: true, seed: rng.int(40), vBase: Y, noTop: true });
      m.gable(tx0, tz0, tx1, tz1, Y + 2.9, 0.65, true, roof, shade(col, 0.9), 0.3);
      // skirting, door + steps, striped awning, AC unit
      m.box(tx0, Y, tz1, tx1, Y + 0.5, tz1 + 0.05, shade(col, 0.7), shade(col, 0.7));
      const dxp = tx0 + tw * 0.28;
      m.box(dxp - 0.45, Y + 0.18, tz1, dxp + 0.45, Y + 2.2, tz1 + 0.12, 0x5a4636, 0x5a4636);
      m.box(dxp - 1, Y, tz1, dxp + 1, Y + 0.35, tz1 + 1.3, K.wood, K.wood);
      const aw = rng.pick(AWN);
      m.box(dxp + 1.5, Y + 2.5, tz1, dxp + 5, Y + 2.7, tz1 + 1.6, aw, shade(aw, 0.78));
      m.box(tx1 - 2.4, Y, tz0 - 0.7, tx1 - 1.2, Y + 0.9, tz0, 0xc8ccd4, 0xa0a4b0);
      c.building(tx0, tz0, tx1, tz1, 3.6);
      c.collide(tx0, tz0, tx1, tz1, Y + 3.5);
      c.caster((tx0 + tx1) / 2, (tz0 + tz1) / 2, tw, td, 3.2);
      if (rng.chance(0.55)) c.lot(dxp + 3, tz1 + 3.2, rng.chance(0.5) ? Math.PI / 2 : -Math.PI / 2);
      if (rng.chance(0.4)) c.bush(tx1 + 0.8, rz + rng.range(-1, 1));
    }
  }
  const nt = 3 + rng.int(3);
  for (let i = 0; i < nt; i++) c.tree(rng.range(r.x0 + 1, r.x1 - 1), rows[rng.int(3)] + (rng.chance(0.5) ? 4.8 : -4.8), 0.6);
}

// -------------------------------------------------------------- commercial
export function genCommercial(c: DCtx, r: Rect): void {
  const { m, rng } = c;
  const north = rng.chance(0.5);
  m.flat(r.x0, r.z0, r.x1, r.z1, YY, K.asphalt);
  const bd = 9;
  const bz0 = north ? r.z0 : r.z1 - bd;
  const bz1 = bz0 + bd;
  // strip of lawn + sidewalk in front of the shops
  m.flat(r.x0, bz0, r.x1, bz1, YY + 0.004, K.lawn);
  const walkZ0 = north ? bz1 : bz0 - 2.2;
  m.flat(r.x0, walkZ0, r.x1, walkZ0 + 2.2, YY + 0.012, K.walk);
  // diner (brick roof, sign) + a second shop
  const dw = rng.range(12, 14);
  const dx0 = r.x0 + 0.5;
  const dx1 = dx0 + dw;
  const wall = rng.pick([0xf4ecd0, 0xbfe0d8, 0xf0c8c0]);
  const roof = rng.pick([0x9a4a38, 0x2f7a5a]);
  m.box(dx0, Y, bz0, dx1, Y + 4.2, bz1, wall, wall, { win: true, seed: rng.int(40), vBase: Y, noTop: true });
  m.gable(dx0, bz0, dx1, bz1, Y + 4.2, 2.3, true, roof, shade(wall, 0.92), 0.6);
  const aw = rng.pick(AWN);
  const az0 = north ? bz1 : bz0 - 1.8;
  m.box(dx0 + 1, Y + 3.2, az0, dx1 - 1, Y + 3.5, az0 + 1.8, aw, shade(aw, 0.78));
  m.box(dx0 + 2, Y, north ? bz1 : bz0 - 0.1, dx0 + 4.4, Y + 2.5, north ? bz1 + 0.1 : bz0, 0x2a3a50, 0x2a3a50);
  c.building(dx0, bz0, dx1, bz1, 6.5);
  c.collide(dx0, bz0, dx1, bz1, Y + 6.5);
  c.caster((dx0 + dx1) / 2, (bz0 + bz1) / 2, dw, bd, 5.4);
  const sx0 = dx1 + 1;
  const sx1 = r.x1 - 0.5;
  const swall = rng.pick(WALLS);
  m.box(sx0, Y, bz0, sx1, Y + 4.2, bz1, swall, swall, { win: true, seed: rng.int(40), vBase: Y, noTop: true });
  m.gable(sx0, bz0, sx1, bz1, Y + 4.2, 1.6, true, rng.pick(ROOFS), shade(swall, 0.92), 0.5);
  const aw2 = rng.pick(AWN);
  m.box(sx0 + 0.5, Y + 3.2, az0, sx1 - 0.5, Y + 3.5, az0 + 1.8, aw2, shade(aw2, 0.78));
  c.building(sx0, bz0, sx1, bz1, 5.8);
  c.collide(sx0, bz0, sx1, bz1, Y + 5.8);
  c.caster((sx0 + sx1) / 2, (bz0 + bz1) / 2, sx1 - sx0, bd, 4.8);

  // parking: two rows of painted stalls facing each other, cars parked in some of them
  const lotZ0 = north ? bz1 + 2.2 : r.z0 + 0.8;
  const lotZ1 = north ? r.z1 - 0.8 : bz0 - 2.2;
  const rowsZ = [lotZ0, lotZ1 - 5.2];
  const stallW = 3.1;
  const n = Math.floor((r.x1 - r.x0 - 1) / stallW);
  for (let ri = 0; ri < 2; ri++) {
    const sz = rowsZ[ri];
    for (let s = 0; s <= n; s++) {
      const x = r.x0 + 0.5 + s * stallW;
      m.flat(x - 0.07, sz, x + 0.07, sz + 5.2, YY + 0.012, K.stall);
      if (s < n) c.lot(x + stallW / 2, sz + 2.6, ri === 0 ? 0 : Math.PI);
    }
  }
  // roadside diner sign: tall pole with emissive panels
  const sgx = r.x1 - 2.2;
  const sgz = north ? lotZ1 - 0.5 : lotZ0 + 0.5;
  m.box(sgx - 0.15, Y, sgz - 0.15, sgx + 0.15, Y + 7, sgz + 0.15, K.pole, K.pole);
  m.box(sgx - 1.6, Y + 6.2, sgz - 0.12, sgx + 1.6, Y + 7.2, sgz + 0.12, 0xe0303a, 0xe0303a, { emit: 1 });
  m.box(sgx - 1.6, Y + 5.0, sgz - 0.12, sgx + 1.6, Y + 6.0, sgz + 0.12, 0x2fa86a, 0x2fa86a, { emit: 1 });
  c.circle(sgx, sgz, 0.3);
  // bus stop shelter at the kerb end
  const bx = r.x0 + 6;
  const bzz = north ? r.z1 - 1.2 : r.z0 + 1.2;
  m.box(bx - 1.6, Y + 2.3, bzz - 0.7, bx + 1.6, Y + 2.5, bzz + 0.7, 0x9ad0e0, 0x6aa0b8);
  m.box(bx - 1.6, Y, bzz - 0.7, bx - 1.45, Y + 2.3, bzz - 0.55, K.pole, K.pole);
  m.box(bx + 1.45, Y, bzz - 0.7, bx + 1.6, Y + 2.3, bzz - 0.55, K.pole, K.pole);
  m.box(bx - 1.2, Y, bzz + 0.3, bx + 1.2, Y + 0.5, bzz + 0.65, K.wood, K.woodD);
  // dumpster + palms
  m.box(r.x1 - 5, Y, north ? bz0 + 0.4 : bz1 - 2.4, r.x1 - 2.5, Y + 1.3, north ? bz0 + 2.4 : bz1 - 0.4, 0x2a7a4a, 0x1f5a38);
  for (let i = 0; i < 4; i++) c.tree(r.x0 + 2 + i * 8.5, north ? r.z1 - 0.6 : r.z0 + 0.6, 0.85);
}

// --------------------------------------------------------------------- gas
export function genGas(c: DCtx, r: Rect): void {
  const { m, rng } = c;
  const cx = (r.x0 + r.x1) / 2;
  const cz = (r.z0 + r.z1) / 2;
  m.flat(r.x0, r.z0, r.x1, r.z1, YY, K.asphalt);
  m.flat(r.x0, r.z0, r.x1, r.z0 + 1, YY + 0.004, K.lawn);
  // shop at the back
  const sx0 = r.x0 + 2;
  const sx1 = r.x1 - 2;
  const sz0 = r.z0 + 1.5;
  const sz1 = sz0 + 7;
  const wall = rng.pick(WALLS);
  m.box(sx0, Y, sz0, sx1, Y + 4, sz1, wall, wall, { win: true, seed: rng.int(40), vBase: Y, noTop: true });
  m.box(sx0 - 0.3, Y + 4, sz0 - 0.3, sx1 + 0.3, Y + 4.4, sz1 + 0.3, 0xe0303a, 0xb02030);
  m.box(sx0 + 1, Y + 3.3, sz1, sx1 - 1, Y + 3.6, sz1 + 1.4, 0xffd23a, 0xc8a020);
  c.building(sx0, sz0, sx1, sz1, 4.4);
  c.collide(sx0, sz0, sx1, sz1, Y + 4.4);
  c.caster((sx0 + sx1) / 2, (sz0 + sz1) / 2, sx1 - sx0, 7, 4.2);
  // canopy on four pillars with two pump islands
  const kx0 = cx - 8;
  const kx1 = cx + 8;
  const kz0 = cz + 1;
  const kz1 = cz + 9;
  m.box(kx0, Y + 4.6, kz0, kx1, Y + 5.1, kz1, 0xf4f2ee, 0xe0303a);
  m.box(kx0, Y + 4.6, kz1 - 0.2, kx1, Y + 5.1, kz1, 0xe0303a, 0xe0303a, { emit: 0.5 });
  for (const [px, pz] of [[kx0 + 0.6, kz0 + 0.6], [kx1 - 0.6, kz0 + 0.6], [kx0 + 0.6, kz1 - 0.6], [kx1 - 0.6, kz1 - 0.6]] as const) {
    m.box(px - 0.25, Y, pz - 0.25, px + 0.25, Y + 4.6, pz + 0.25, 0xd8d8e4, 0xb0b0c0);
    c.circle(px, pz, 0.4);
  }
  for (const px of [cx - 4, cx + 4]) {
    m.box(px - 0.4, Y, cz + 4.2, px + 0.4, Y + 1.6, cz + 5.8, 0xe0e0ec, 0xe0303a);
    m.box(px - 0.3, Y + 1.6, cz + 4.3, px + 0.3, Y + 1.75, cz + 5.7, 0x2a2a34, 0x2a2a34);
    c.collide(px - 0.6, cz + 4.1, px + 0.6, cz + 5.9, Y + 1.6);
    m.flat(px - 1.1, cz + 3.6, px + 1.1, cz + 6.4, YY + 0.012, 0x6a687e);
  }
  c.caster(cx, (kz0 + kz1) / 2, 16, 8, 5);
  // roadside price sign
  m.box(r.x1 - 2.4, Y, r.z1 - 2.4, r.x1 - 2.1, Y + 6, r.z1 - 2.1, K.pole, K.pole);
  m.box(r.x1 - 3.4, Y + 5.2, r.z1 - 2.5, r.x1 - 1.1, Y + 6.6, r.z1 - 2.0, 0xe0303a, 0xe0303a, { emit: 1 });
  c.circle(r.x1 - 2.25, r.z1 - 2.25, 0.3);
  for (let i = 0; i < 3; i++) c.lot(r.x0 + 4 + i * 3.4, r.z1 - 3.4, Math.PI);
  c.tree(r.x0 + 1.4, r.z1 - 1, 0.8);
}

// ------------------------------------------------------------------ marina
export function genMarina(c: DCtx, r: Rect): void {
  const { m, w, rng } = c;
  m.flat(r.x0, r.z0, r.x1, r.z1, YY, K.sand);
  const bx0 = r.x0 + 2.2;
  const bx1 = r.x1 - 2.2;
  const bz0 = r.z0 + 2.2;
  const bz1 = r.z1 - 2.2;
  // wooden boardwalk frame + basin
  // basin floor + wooden boardwalk ring (rim stands above the water line)
  m.flat(bx0, bz0, bx1, bz1, Y + 0.05, 0x1d7f8c);
  const ring: [number, number, number, number][] = [
    [bx0 - 1.6, bz0 - 1.6, bx1 + 1.6, bz0],
    [bx0 - 1.6, bz1, bx1 + 1.6, bz1 + 1.6],
    [bx0 - 1.6, bz0, bx0, bz1],
    [bx1, bz0, bx1 + 1.6, bz1],
  ];
  for (const [a, b, c2, d] of ring) m.box(a, Y, b, c2, Y + 0.5, d, 0xb98650, 0x7a5028);
  w.flat(bx0, bz0, bx1, bz1, Y + 0.3, 0x2fb8c0);
  // pier splits the basin: colliders either side of a 3 wide walkway
  const px = (bx0 + bx1) / 2;
  m.box(px - 1.5, Y + 0.1, bz0, px + 1.5, Y + 0.5, bz1, K.wood, 0xb98650);
  for (let z = bz0 + 1.5; z < bz1; z += 4) {
    m.box(px - 1.6, Y, z - 0.15, px - 1.35, Y + 0.9, z + 0.15, K.woodD, K.woodD);
    m.box(px + 1.35, Y, z - 0.15, px + 1.6, Y + 0.9, z + 0.15, K.woodD, K.woodD);
  }
  c.collide(bx0, bz0, px - 1.5, bz1, Y + 1.2);
  c.collide(px + 1.5, bz0, bx1, bz1, Y + 1.2);
  // moored boats on both sides
  for (let side = 0; side < 2; side++) {
    const bxc = side === 0 ? (bx0 + px - 1.5) / 2 : (px + 1.5 + bx1) / 2;
    for (let z = bz0 + 3.2; z < bz1 - 3; z += 6.4) {
      if (rng.chance(0.2)) continue;
      const col = rng.pick(BOATS);
      const bl = rng.range(3.8, 5);
      const bw = 1.9;
      m.box(bxc - bw / 2, Y + 0.3, z - bl / 2, bxc + bw / 2, Y + 1.0, z + bl / 2, col, shade(col, 0.82));
      m.box(bxc - 0.65, Y + 1.0, z - 0.8, bxc + 0.65, Y + 1.7, z + 1.1, 0x2a5a90, 0x2a5a90);
      m.box(bxc - 0.75, Y + 1.7, z - 0.9, bxc + 0.75, Y + 1.82, z + 1.2, K.white, K.white);
      if (rng.chance(0.4)) {
        m.box(bxc - 0.05, Y + 1.0, z - bl / 2 + 0.9, bxc + 0.05, Y + 5.2, z - bl / 2 + 1.0, 0xe8e8f0, 0xe8e8f0);
        m.sailZ(bxc, Y + 1.4, bxc, Y + 5, bxc + 1.5, Y + 1.5, z - bl / 2 + 0.95, 0xfff4e0);
      }
    }
  }
  // dock hut + palms + a few crates
  const hx = r.x0 + 3;
  const hz = r.z1 - 5.4;
  m.box(hx, Y, hz, hx + 4.4, Y + 2.8, hz + 3.2, 0xf0c8c0, 0xf0c8c0, { win: true, seed: 3, vBase: Y, noTop: true });
  m.gable(hx, hz, hx + 4.4, hz + 3.2, Y + 2.8, 1.5, true, 0x2f7a5a, 0xe8b8b0, 0.4);
  c.building(hx, hz, hx + 4.4, hz + 3.2, 4.3);
  c.collide(hx, hz, hx + 4.4, hz + 3.2, Y + 4.3);
  c.caster(hx + 2.2, hz + 1.6, 4.4, 3.2, 3.6);
  for (let i = 0; i < 5; i++) c.tree(r.x0 + 1.8 + i * 6.4, rng.chance(0.5) ? r.z0 + 1 : r.z1 - 0.9, 0.95);
}

// ------------------------------------------------------------------- beach
export function genBeach(c: DCtx, r: Rect): void {
  const { m, rng } = c;
  const cx = (r.x0 + r.x1) / 2;
  const cz = (r.z0 + r.z1) / 2;
  m.flat(r.x0, r.z0, r.x1, r.z1, YY, K.sand);
  // darker wet-sand band and scattered tufts
  const wz = rng.chance(0.5) ? r.z1 - 3 : r.z0;
  m.flat(r.x0, wz, r.x1, wz + 3, YY + 0.006, K.wet);
  // umbrellas + towels
  const n = 5 + rng.int(3);
  for (let i = 0; i < n; i++) {
    const ux = rng.range(r.x0 + 2, r.x1 - 3);
    const uz = rng.range(r.z0 + 2, r.z1 - 3);
    if (Math.hypot(ux - cx, uz - cz) < 4.5) continue;
    const col = rng.pick(UMB);
    m.box(ux - 0.07, Y, uz - 0.07, ux + 0.07, Y + 2.4, uz + 0.07, 0xe8e8f0, 0xe8e8f0);
    m.box(ux - 1.3, Y + 2.3, uz - 1.3, ux + 1.3, Y + 2.55, uz + 1.3, col, shade(col, 0.8));
    m.box(ux - 0.7, Y + 2.2, uz - 0.7, ux + 0.7, Y + 2.3, uz + 0.7, shade(col, 0.9), shade(col, 0.9));
    const tc = rng.pick(UMB);
    m.flat(ux + 0.6, uz + 0.9, ux + 1.6, uz + 3.0, YY + 0.012, tc);
    m.flat(ux - 1.6, uz + 1.2, ux - 0.6, uz + 3.2, YY + 0.012, rng.pick(UMB));
    c.circle(ux, uz, 0.25);
  }
  // lifeguard tower on stilts at the block centre
  m.box(cx - 1.4, Y, cz - 1.4, cx - 1.1, Y + 1.8, cz - 1.1, K.woodD, K.woodD);
  m.box(cx + 1.1, Y, cz - 1.4, cx + 1.4, Y + 1.8, cz - 1.1, K.woodD, K.woodD);
  m.box(cx - 1.4, Y, cz + 1.1, cx - 1.1, Y + 1.8, cz + 1.4, K.woodD, K.woodD);
  m.box(cx + 1.1, Y, cz + 1.1, cx + 1.4, Y + 1.8, cz + 1.4, K.woodD, K.woodD);
  m.box(cx - 1.7, Y + 1.8, cz - 1.7, cx + 1.7, Y + 2.0, cz + 1.7, K.wood, K.wood);
  m.box(cx - 1.3, Y + 2.0, cz - 1.3, cx + 1.3, Y + 3.5, cz + 1.3, 0xff6a5a, 0xe04a3a, { win: true, seed: 9, vBase: Y + 2 });
  m.box(cx - 1.9, Y + 3.5, cz - 1.9, cx + 1.9, Y + 3.75, cz + 1.9, 0xffffff, 0xe8e8f0);
  m.box(cx + 1.2, Y + 3.75, cz + 1.2, cx + 1.3, Y + 5.2, cz + 1.3, 0xe8e8f0, 0xe8e8f0);
  m.box(cx + 0.3, Y + 4.6, cz + 1.22, cx + 1.2, Y + 5.2, cz + 1.28, 0xff3a3a, 0xff3a3a);
  c.collide(cx - 1.8, cz - 1.8, cx + 1.8, cz + 1.8, Y + 3.8);
  c.caster(cx, cz, 3.8, 3.8, 3.7);
  // palms
  for (let i = 0; i < 7; i++) {
    const tx = rng.range(r.x0 + 1.5, r.x1 - 1.5);
    const tz = rng.range(r.z0 + 1.5, r.z1 - 1.5);
    if (Math.hypot(tx - cx, tz - cz) < 4) continue;
    c.tree(tx, tz, 1);
  }
}
