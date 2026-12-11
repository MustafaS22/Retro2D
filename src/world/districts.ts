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
  /** register the spot where a contact NPC stands in front of a themed building */
  door(tag: string, x: number, z: number, faceZ: number): void;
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

  // walls (procedural windows) and a roof; several architectural styles
  const style = rng.int(5);
  let topH = wallH + rise;
  let roofCol: Hex = roof;
  const alongX = hw > hd;
  if (style === 0) {
    // classic gable bungalow
    m.box(hx0, Y, hz0, hx1, Y + wallH, hz1, wall, wall, { win: true, seed: rng.int(40), vBase: Y, noTop: true });
    m.gable(hx0, hz0, hx1, hz1, Y + wallH, rise, alongX, roof, shade(wall, 0.92), 0.55);
  } else if (style === 1) {
    // flat-roof Miami modern: white box, dark band, glass ground floor, rooftop slab
    roofCol = 0x5a5870;
    const wh = wallH + 0.8;
    m.box(hx0, Y, hz0, hx1, Y + wh, hz1, 0xf6f4ee, 0xe0ddd6, { win: true, seed: rng.int(40), vBase: Y });
    m.box(hx0 - 0.4, Y + wh, hz0 - 0.4, hx1 + 0.4, Y + wh + 0.35, hz1 + 0.4, 0x4a4a62, 0x38384a);
    const sx0 = hx0 + 0.8;
    m.box(sx0, Y + wh + 0.35, hz0 + 0.8, sx0 + 2.8, Y + wh + 1.5, hz0 + 3.2, wall, shade(wall, 0.85), { win: true, seed: 3, vBase: Y + wh + 0.35 });
    topH = wh + 1.5;
  } else if (style === 2) {
    // Spanish villa: stepped hip roof in terracotta with a tower corner
    roofCol = 0xc8603a;
    const vw = rng.pick([0xf2e2c0, 0xf0d4b0, 0xf4ecd8]);
    m.box(hx0, Y, hz0, hx1, Y + wallH, hz1, vw, shade(vw, 0.9), { win: true, seed: rng.int(40), vBase: Y, noTop: true });
    m.box(hx0 - 0.3, Y + wallH, hz0 - 0.3, hx1 + 0.3, Y + wallH + 0.5, hz1 + 0.3, roofCol, shade(roofCol, 0.8));
    m.box(hx0 + 0.9, Y + wallH + 0.5, hz0 + 0.9, hx1 - 0.9, Y + wallH + 1.0, hz1 - 0.9, shade(roofCol, 1.08), shade(roofCol, 0.85));
    m.box(hx0 + 1.9, Y + wallH + 1.0, hz0 + 1.7, hx1 - 1.9, Y + wallH + 1.4, hz1 - 1.7, shade(roofCol, 1.15), shade(roofCol, 0.9));
    m.box(hx0 - 0.1, Y, hz1 - 2.2, hx0 + 2.2, Y + wallH + 1.8, hz1 + 0.1, vw, shade(vw, 0.9), { win: true, seed: 5, vBase: Y, noTop: true });
    m.box(hx0 - 0.3, Y + wallH + 1.8, hz1 - 2.4, hx0 + 2.4, Y + wallH + 2.3, hz1 + 0.3, roofCol, shade(roofCol, 0.8));
    topH = wallH + 2.3;
  } else if (style === 3) {
    // two-storey deco / beach house with balcony stripe
    const dw = rng.pick([0xbfe6e0, 0xf6c0cc, 0xfff0a8, 0xc8d8f8]);
    const h2 = wallH * 1.75;
    m.box(hx0, Y, hz0, hx1, Y + h2, hz1, dw, shade(dw, 0.88), { win: true, seed: rng.int(40), vBase: Y });
    m.box(hx0 - 0.25, Y + h2, hz0 - 0.25, hx1 + 0.25, Y + h2 + 0.4, hz1 + 0.25, 0xffffff, 0xd8d8e4);
    m.box(hx0 - 0.5, Y + wallH + 0.1, front < 0 ? hz0 - 0.9 : hz1, hx1 + 0.5, Y + wallH + 0.35, front < 0 ? hz0 : hz1 + 0.9, 0xffffff, 0xd0d0dc);
    const rx0 = hx0 + 0.3;
    m.box(rx0, Y + h2 + 0.4, hz0 + 0.5, rx0 + 1.8, Y + h2 + 1.5, hz0 + 2.3, shade(dw, 1.05), shade(dw, 0.8));
    roofCol = 0xffffff;
    topH = h2 + 1.5;
  } else {
    // stilt / elevated beach cottage with steep roof
    const lift = 1.5;
    for (const [px, pz] of [[hx0 + 0.3, hz0 + 0.3], [hx1 - 0.6, hz0 + 0.3], [hx0 + 0.3, hz1 - 0.6], [hx1 - 0.6, hz1 - 0.6]]) m.box(px, Y, pz, px + 0.3, Y + lift, pz + 0.3, K.woodD, K.woodD);
    m.box(hx0, Y + lift, hz0, hx1, Y + lift + wallH, hz1, wall, wall, { win: true, seed: rng.int(40), vBase: Y + lift, noTop: true });
    m.gable(hx0 - 0.3, hz0 - 0.3, hx1 + 0.3, hz1 + 0.3, Y + lift + wallH, rise + 0.6, !alongX, shade(roof, 1.1), shade(wall, 0.92), 0.55);
    m.box(hx0 + 0.5, Y + lift - 0.05, (front < 0 ? hz0 - 1.6 : hz1), hx0 + 3.5, Y + lift + 0.1, (front < 0 ? hz0 : hz1 + 1.6), K.wood, K.woodD);
    topH = lift + wallH + rise + 0.6;
  }
  void roofCol;
  // door + porch + awning on the street-facing wall
  const fz = front < 0 ? hz0 : hz1;
  const dxm = hx1 - 1.8;
  const pz0 = front < 0 ? fz - 1.5 : fz;
  const pz1 = front < 0 ? fz : fz + 1.5;
  m.box(dxm - 1.4, Y, pz0, dxm + 1.4, Y + 0.18, pz1, K.walk, K.walk);
  m.box(dxm - 0.5, Y + 0.18, front < 0 ? fz - 0.12 : fz, dxm + 0.5, Y + 2.3, front < 0 ? fz : fz + 0.12, 0x6a3a2a, 0x6a3a2a);
  const awz0 = front < 0 ? fz - 1.6 : fz;
  const awz1 = front < 0 ? fz : fz + 1.6;
  if (style < 2) m.box(dxm - 1.5, Y + 2.7, awz0, dxm + 1.5, Y + 2.9, awz1, roof, shade(roof, 0.8));
  // hedge along the street frontage
  if (rng.chance(0.45)) m.box(x0 + 0.4, Y, streetZ + (front < 0 ? 0.2 : -1.0), dx0 - 0.3, Y + 0.7, streetZ + (front < 0 ? 1.0 : -0.2), 0x2f8a40, 0x246e32);
  c.building(hx0, hz0, hx1, hz1, topH);
  c.collide(hx0, hz0, hx1, hz1, Y + topH);
  c.caster((hx0 + hx1) / 2, (hz0 + hz1) / 2, hw, hd, topH * 0.7);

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
  c.door('marina', hx + 2.2, hz + 3.2 + 1.3, 1);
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

// ------------------------------------------------------------------- swamp
export function genSwamp(c: DCtx, r: Rect): void {
  const { m, w, rng } = c;
  m.flat(r.x0, r.z0, r.x1, r.z1, YY, 0x4a7a3c);
  // mottled mud/grass patches
  for (let i = 0; i < 16; i++) {
    const x = rng.range(r.x0, r.x1 - 5);
    const z = rng.range(r.z0, r.z1 - 5);
    m.flat(x, z, x + rng.range(2, 6), z + rng.range(2, 6), YY + 0.004, rng.pick([0x3e6a34, 0x56883f, 0x6a6a3a]));
  }
  // dark pools with a muddy rim; sunk below the road, solid to walk into
  const pools: Rect[] = [];
  for (let i = 0; i < 5; i++) {
    const pw = rng.range(6, 11);
    const pd = rng.range(5, 9);
    const px = rng.range(r.x0 + 2, r.x1 - pw - 2);
    const pz = rng.range(r.z0 + 2, r.z1 - pd - 2);
    if (pools.some((q) => px < q.x1 + 3 && px + pw > q.x0 - 3 && pz < q.z1 + 3 && pz + pd > q.z0 - 3)) continue;
    pools.push({ x0: px, z0: pz, x1: px + pw, z1: pz + pd });
    m.flat(px - 0.8, pz - 0.8, px + pw + 0.8, pz + pd + 0.8, YY + 0.01, 0x6a5a38);
    m.flat(px, pz, px + pw, pz + pd, YY + 0.02, 0x2a5a48);
    w.flat(px, pz, px + pw, pz + pd, Y + 0.12, 0x3a7a60);
    c.collide(px, pz, px + pw, pd + pz, Y + 0.3);
  }
  // wooden boardwalk running through the middle with a shack at the end
  const bz = (r.z0 + r.z1) / 2;
  m.box(r.x0 + 1, Y, bz - 0.9, r.x1 - 1, Y + 0.25, bz + 0.9, K.wood, 0xb98650);
  for (let x = r.x0 + 2; x < r.x1 - 1; x += 4) m.box(x, Y, bz - 1.0, x + 0.3, Y + 0.7, bz - 0.7, K.woodD, K.woodD);
  const sx = r.x1 - 10;
  m.box(sx, Y + 0.25, bz + 1, sx + 6.5, Y + 3.2, bz + 5.5, 0x8aa070, 0x6a8058, { win: true, seed: 7, vBase: Y });
  m.gable(sx - 0.3, bz + 0.7, sx + 6.8, bz + 5.8, Y + 3.2, 1.4, true, 0x6a5a40, 0x8aa070, 0.5);
  c.building(sx, bz + 1, sx + 6.5, bz + 5.5, 4.6);
  c.collide(sx, bz + 1, sx + 6.5, bz + 5.5, Y + 4.6);
  // mangroves/cypress: palm=0 bushy
  for (let i = 0; i < 18; i++) {
    const x = rng.range(r.x0 + 1.5, r.x1 - 1.5);
    const z = rng.range(r.z0 + 1.5, r.z1 - 1.5);
    if (pools.some((q) => x > q.x0 - 1 && x < q.x1 + 1 && z > q.z0 - 1 && z < q.z1 + 1)) continue;
    if (Math.abs(z - bz) < 2.5) continue;
    if (x > sx - 1.5 && z > bz) continue;
    c.tree(x, z, 0.1);
  }
  for (let i = 0; i < 10; i++) c.bush(rng.range(r.x0 + 1, r.x1 - 1), rng.range(r.z0 + 1, r.z1 - 1));
}

// -------------------------------------------------------------------- farm
export function genFarm(c: DCtx, r: Rect): void {
  const { m, rng } = c;
  m.flat(r.x0, r.z0, r.x1, r.z1, YY, 0x8aa84a);
  const cx = (r.x0 + r.x1) / 2;
  // crop fields: alternating furrow strips in several greens/golds
  const fields: Rect[] = [
    { x0: r.x0 + 1.5, z0: r.z0 + 1.5, x1: cx - 1, z1: (r.z0 + r.z1) / 2 - 1 },
    { x0: cx + 1, z0: r.z0 + 1.5, x1: r.x1 - 1.5, z1: (r.z0 + r.z1) / 2 - 1 },
    { x0: r.x0 + 1.5, z0: (r.z0 + r.z1) / 2 + 12, x1: cx - 1, z1: r.z1 - 1.5 },
  ];
  const crop = [[0x5ea03a, 0x4a8a30], [0xd8b64a, 0xc29a38], [0x7ab848, 0x62a03a], [0x9a7a46, 0x806238]];
  fields.forEach((f, k) => {
    const [a, b] = crop[(k + rng.int(2)) % crop.length];
    const horiz = k % 2 === 0;
    m.flat(f.x0 - 0.4, f.z0 - 0.4, f.x1 + 0.4, f.z1 + 0.4, YY + 0.004, 0x6a4a2a);
    for (let t = 0; ; t++) {
      if (horiz) {
        const z = f.z0 + t * 1.6;
        if (z + 1 > f.z1) break;
        m.flat(f.x0, z, f.x1, z + 1.0, YY + 0.012, t % 2 ? a : b);
      } else {
        const x = f.x0 + t * 1.6;
        if (x + 1 > f.x1) break;
        m.flat(x, f.z0, x + 1.0, f.z1, YY + 0.012, t % 2 ? a : b);
      }
    }
    // post-and-rail fence around the field
    for (const [x0, z0, x1, z1] of [[f.x0 - 0.5, f.z0 - 0.5, f.x1 + 0.5, f.z0 - 0.4], [f.x0 - 0.5, f.z1 + 0.4, f.x1 + 0.5, f.z1 + 0.5]]) {
      m.box(x0, Y + 0.5, z0, x1, Y + 0.65, z1, K.wood, K.woodD);
      c.collide(x0, z0, x1, z1, Y + 0.8);
    }
  });
  // red barn + silo + hay bales in the lower right
  const bx = cx + 3;
  const bz = (r.z0 + r.z1) / 2 + 10;
  m.box(bx, Y, bz, bx + 14, Y + 5, bz + 9, 0xb43a30, 0x8a2a24, { win: true, seed: 11, vBase: Y, noTop: true });
  m.gable(bx - 0.4, bz - 0.4, bx + 14.4, bz + 9.4, Y + 5, 3.2, true, 0x5a5a68, 0xb43a30, 0.5);
  m.box(bx + 5.2, Y, bz - 0.12, bx + 8.8, Y + 3.4, bz, 0xf4ecd8, 0xf4ecd8);
  c.building(bx, bz, bx + 14, bz + 9, 8.2);
  c.collide(bx, bz, bx + 14, bz + 9, Y + 8.2);
  c.caster(bx + 7, bz + 4.5, 14, 9, 6);
  const sx = bx + 17;
  m.box(sx, Y, bz + 2, sx + 4, Y + 9, bz + 6, 0xc8ccd8, 0x9a9eb0);
  m.box(sx - 0.3, Y + 9, bz + 1.7, sx + 4.3, Y + 10, bz + 6.3, 0x8a8ea0, 0x70748a);
  c.collide(sx, bz + 2, sx + 4, bz + 6, Y + 10);
  c.caster(sx + 2, bz + 4, 4, 4, 9);
  for (let i = 0; i < 6; i++) {
    const hx = bx + rng.range(0, 12);
    const hz = bz + 11 + rng.range(0, 2);
    m.box(hx, Y, hz, hx + 1.8, Y + 1.2, hz + 1.2, 0xe0c060, 0xc0a040);
    c.collide(hx, hz, hx + 1.8, hz + 1.2, Y + 1.2);
  }
  // farmhouse
  const fx = r.x0 + 4;
  const fz = (r.z0 + r.z1) / 2 + 2;
  m.box(fx, Y, fz, fx + 7, Y + 3.4, fz + 5, 0xf6f0e0, 0xdcd4c0, { win: true, seed: 4, vBase: Y, noTop: true });
  m.gable(fx, fz, fx + 7, fz + 5, Y + 3.4, 2, true, 0x7a4a3a, 0xf6f0e0, 0.5);
  c.building(fx, fz, fx + 7, fz + 5, 5.4);
  c.collide(fx, fz, fx + 7, fz + 5, Y + 5.4);
  for (let i = 0; i < 4; i++) c.tree(rng.range(r.x0 + 2, r.x1 - 2), rng.range(r.z1 - 6, r.z1 - 1.5), 0.2);
}

// -------------------------------------------------------------------- port
export function genPort(c: DCtx, r: Rect): void {
  const { m, rng } = c;
  m.flat(r.x0, r.z0, r.x1, r.z1, YY, 0x8a8898);
  m.flat(r.x0 + 0.5, r.z0 + 0.5, r.x1 - 0.5, r.z1 - 0.5, YY + 0.004, 0x9a98a8);
  const cols: Hex[] = [0xd8453a, 0x3a6ad8, 0xe0a030, 0x3a9a5a, 0xb0b0c0, 0x8a4ad0];
  // container stacks in rows
  for (let ix = 0; ix < 3; ix++) {
    for (let iz = 0; iz < 3; iz++) {
      const x = r.x0 + 3 + ix * 11;
      const z = r.z0 + 3 + iz * 6.8;
      if (x + 8.5 > r.x1 - 2 || z + 3.2 > r.z1 - 14) continue;
      const lv = 1 + rng.int(3);
      const col = rng.pick(cols);
      for (let l = 0; l < lv; l++) {
        const cc = rng.chance(0.6) ? col : rng.pick(cols);
        m.box(x, Y + l * 2.5, z, x + 8.5, Y + (l + 1) * 2.5, z + 3.2, cc, shade(cc, 0.78), { win: false, cut: 0 });
        // door end ribs
        m.box(x + 8.5, Y + l * 2.5 + 0.1, z + 0.2, x + 8.58, Y + (l + 1) * 2.5 - 0.1, z + 3.0, shade(cc, 0.6), shade(cc, 0.6), { cut: 0 });
      }
      c.collide(x, z, x + 8.5, z + 3.2, Y + lv * 2.5);
      c.caster(x + 4.25, z + 1.6, 8.5, 3.2, lv * 2.5);
    }
  }
  // gantry crane at the water side (low z side)
  const gx = r.x0 + 6;
  const gz = r.z1 - 9;
  for (const px of [gx, gx + 18]) {
    m.box(px, Y, gz, px + 0.8, Y + 11, gz + 0.8, 0xd8a030, 0xb08020, { cut: 0 });
    m.box(px, Y, gz + 4, px + 0.8, Y + 11, gz + 4.8, 0xd8a030, 0xb08020, { cut: 0 });
    c.collide(px, gz, px + 0.8, gz + 0.8, Y + 11);
    c.collide(px, gz + 4, px + 0.8, gz + 4.8, Y + 11);
  }
  m.box(gx - 1, Y + 11, gz - 0.5, gx + 19.8, Y + 12.2, gz + 5.3, 0xd8a030, 0xb08020, { cut: 0 });
  m.box(gx + 8, Y + 9.4, gz + 1.6, gx + 11, Y + 11, gz + 3.2, 0x3a3a4a, 0x2a2a3a, { cut: 0 });
  // warehouse on the far side
  const wx = r.x1 - 24;
  const wz = r.z0 + 3;
  m.box(wx, Y, wz, wx + 20, Y + 5, wz + 10, 0xb8bccc, 0x8e92a8, { win: true, seed: 2, vBase: Y, noTop: true });
  m.gable(wx - 0.3, wz - 0.3, wx + 20.3, wz + 10.3, Y + 5, 1.4, true, 0x6a6e84, 0xb8bccc, 0.5);
  c.building(wx, wz, wx + 20, wz + 10, 6.4);
  c.collide(wx, wz, wx + 20, wz + 10, Y + 6.4);
  c.caster(wx + 10, wz + 5, 20, 10, 5);
  // bollards along the quay
  for (let x = r.x0 + 2; x < r.x1 - 1; x += 7) m.box(x, Y, r.z1 - 1, x + 0.5, Y + 0.6, r.z1 - 0.5, 0x2a2a38, 0x2a2a38, { cut: 0 });
}

// --------------------------------------------------------------------- key
export function genKey(c: DCtx, r: Rect): void {
  const { m, rng } = c;
  m.flat(r.x0, r.z0, r.x1, r.z1, YY, 0xe6d29a);
  m.flat(r.x0 + 4, r.z0 + 4, r.x1 - 4, r.z1 - 4, YY + 0.004, 0x78b858);
  const pastel: Hex[] = [0xf6a8b8, 0x9ad8e8, 0xf8e08a, 0xb8e6a0, 0xd0b0f0];
  const cx = (r.x0 + r.x1) / 2;
  const cz = (r.z0 + r.z1) / 2;
  const spots: [number, number][] = [[cx - 12, cz - 12], [cx + 4, cz - 12], [cx - 12, cz + 4], [cx + 4, cz + 4]];
  for (const [x, z] of spots) {
    if (!rng.chance(0.85)) continue;
    const col = rng.pick(pastel);
    const hw = 8;
    const hd = 6.5;
    // stilts, raised floor, porch deck
    for (const [px, pz] of [[x, z], [x + hw - 0.4, z], [x, z + hd - 0.4], [x + hw - 0.4, z + hd - 0.4]]) m.box(px, Y, pz, px + 0.4, Y + 1.2, pz + 0.4, K.woodD, K.woodD);
    m.box(x - 0.5, Y + 1.2, z - 0.5, x + hw + 0.5, Y + 1.4, z + hd + 0.5, K.wood, 0xb98650);
    m.box(x, Y + 1.4, z, x + hw, Y + 4.8, z + hd, col, shade(col, 0.85), { win: true, seed: rng.int(40), vBase: Y + 1.4, noTop: true });
    m.gable(x - 0.5, z - 0.5, x + hw + 0.5, z + hd + 0.5, Y + 4.8, 2, true, rng.pick([0xe8e8f0, 0x6a9ab8, 0xc8603a]), col, 0.55);
    m.box(x + 3, Y + 1.4, z - 2.0, x + 7, Y + 1.5, z - 0.5, K.wood, 0xb98650);
    c.building(x, z, x + hw, z + hd, 6.8 + 1.4);
    c.collide(x - 0.5, z - 0.5, x + hw + 0.5, z + hd + 0.5, Y + 6.8);
    c.caster(x + hw / 2, z + hd / 2, hw, hd, 5);
  }
  for (let i = 0; i < 9; i++) {
    const tx = rng.range(r.x0 + 2, r.x1 - 2);
    const tz = rng.range(r.z0 + 2, r.z1 - 2);
    if (spots.some(([x, z]) => tx > x - 2 && tx < x + 10 && tz > z - 3 && tz < z + 8.5)) continue;
    c.tree(tx, tz, 1);
  }
}

// ------------------------------------------------------------- contact shops
export interface ShopSpec {
  tag: string;
  kind: 'pizza' | 'diner' | 'garage' | 'realty' | 'taxi' | 'lot';
  wall: Hex;
  awn: Hex;
  roof: Hex;
  glow: Hex;
}

/** a themed storefront at one end of a block: returns the rect left over for the rest of the district */
export function shopFront(c: DCtx, r: Rect, spec: ShopSpec, north: boolean): Rect {
  const { m, rng } = c;
  const w = 15;
  const d = 9;
  const x0 = r.x0 + 4 + rng.range(0, Math.max(1, r.x1 - r.x0 - w - 8));
  const x1 = x0 + w;
  const z0 = north ? r.z0 + 2.4 : r.z1 - 2.4 - d;
  const z1 = z0 + d;
  const f = north ? z0 : z1; // street-facing wall
  const sgn = north ? -1 : 1;
  m.flat(r.x0, north ? r.z0 : r.z1 - 11.4, r.x1, north ? r.z0 + 11.4 : r.z1, YY, K.walk);
  const h = spec.kind === 'garage' ? 4.6 : 5.2;
  m.box(x0, Y, z0, x1, Y + h, z1, spec.wall, shade(spec.wall, 0.85), { win: spec.kind !== 'garage', seed: rng.int(40), vBase: Y, noTop: spec.kind !== 'garage' });
  if (spec.kind !== 'garage') m.gable(x0, z0, x1, z1, Y + h, 1.8, true, spec.roof, shade(spec.wall, 0.9), 0.55);
  const dx = x0 + w * 0.5;
  // storefront glass band + door + awning
  const gz0 = north ? f - 0.1 : f;
  const gz1 = north ? f : f + 0.1;
  m.box(x0 + 1.2, Y + 0.5, gz0, x1 - 1.2, Y + 2.7, gz1, 0x7ad8f0, 0x4aa8c8);
  m.box(dx - 0.9, Y + 0.1, gz0 - (north ? 0.04 : 0), dx + 0.9, Y + 2.5, gz1 + (north ? 0 : 0.04), 0x3a3a4e, 0x3a3a4e);
  const az0 = north ? f - 2.0 : f;
  m.box(x0 + 0.6, Y + 3.0, az0, x1 - 0.6, Y + 3.25, az0 + 2.0, spec.awn, shade(spec.awn, 0.75));
  for (let sx = x0 + 1.4; sx < x1 - 1; sx += 2.4) m.box(sx, Y + 3.0, az0, sx + 1.2, Y + 3.26, az0 + 2.0, 0xf6f4ee, 0xd6d4ce);
  // kind-specific landmark so each place reads from the air
  const cx = (x0 + x1) / 2;
  const cz = (z0 + z1) / 2;
  if (spec.kind === 'pizza') {
    for (let i = 0; i < 4; i++) m.box(cx - 2.2 + i * 0.5, Y + h + 1.6 + i * 0.55, cz - 1, cx + 2.2 - i * 0.5, Y + h + 2.15 + i * 0.55, cz + 1, i === 3 ? 0xd8453a : 0xf2c030, 0xc89820, { emit: 1 });
  } else if (spec.kind === 'diner') {
    m.box(x1 - 2, Y, f - sgn * 0.8 - 0.15, x1 - 1.7, Y + 7.5, f - sgn * 0.8 + 0.15, K.pole, K.pole);
    m.box(x1 - 3.6, Y + 6.2, f - sgn * 0.8 - 0.2, x1 - 0.1, Y + 7.6, f - sgn * 0.8 + 0.2, 0xe0303a, 0xe0303a, { emit: 1 });
  } else if (spec.kind === 'garage') {
    m.box(x0 + 1.5, Y, gz0 - (north ? 0.05 : 0), x0 + 6.5, Y + 3.2, gz1 + (north ? 0 : 0.05), 0x55536a, 0x3a384c);
    m.box(x1 - 6.5, Y, gz0 - (north ? 0.05 : 0), x1 - 1.5, Y + 3.2, gz1 + (north ? 0 : 0.05), 0x55536a, 0x3a384c);
    m.box(x0, Y + h, z0, x1, Y + h + 0.6, z1, 0x3a384c, 0x2a2838);
  } else if (spec.kind === 'realty') {
    m.box(x0 + 1, Y + h, z0 + 1, x0 + 1.25, Y + h + 6, z0 + 1.25, 0xe8e8f0, 0xe8e8f0);
    m.box(x0 + 1.25, Y + h + 4, z0 + 1, x0 + 3.4, Y + h + 5.6, z0 + 1.1, 0x3a7ad8, 0x3a7ad8, { emit: 1 });
  } else if (spec.kind === 'taxi') {
    for (let i = 0; i < 10; i++) m.box(x0 + 0.5 + i * 1.4, Y + h - 0.5, f - sgn * 0.02 - 0.06, x0 + 1.2 + i * 1.4, Y + h - 0.1, f - sgn * 0.02 + 0.06, i % 2 ? 0x1a1a22 : 0xffd23a, 0xffd23a);
    m.box(cx - 2, Y + h + 1.6, cz - 0.5, cx + 2, Y + h + 2.6, cz + 0.5, 0xffd23a, 0xe0b020, { emit: 1 });
  }
  // glowing sign band over the awning (tinted per contact)
  m.box(x0 + 0.6, Y + 3.5, f - sgn * 0.05 - 0.1, x1 - 0.6, Y + 4.4, f - sgn * 0.05 + 0.1, spec.glow, shade(spec.glow, 0.8), { emit: 1 });
  c.building(x0, z0, x1, z1, h + 2);
  c.collide(x0, z0, x1, z1, Y + h + 2);
  c.caster(cx, cz, w, d, h);
  c.door(spec.tag, dx, f + sgn * 1.2, sgn);
  // keep clear of the door; return the remaining rect
  return north ? { x0: r.x0, z0: r.z0 + d + 4.8, x1: r.x1, z1: r.z1 } : { x0: r.x0, z0: r.z0, x1: r.x1, z1: r.z1 - d - 4.8 };
}
