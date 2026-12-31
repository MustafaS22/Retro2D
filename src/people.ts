import * as THREE from 'three';
import type { City } from './city';
import { Geo, W, hex, type Col } from './geo';
import { worldMat } from './mats';
import { T } from './tiles';
import { clamp, damp, lerp, pick, rand, wrap } from './util';

/** joint indices */
const HIP = 0, CHEST = 1, NECK = 2, HEAD = 3, SL = 4, EL = 5, HL = 6, SR = 7, ER = 8, HR = 9, LL = 10, KL = 11, FL = 12, LR = 13, KR = 14, FR = 15, NJ = 16;
const STICKS: [number, number][] = [[HIP, CHEST], [CHEST, NECK], [NECK, HEAD], [CHEST, SL], [CHEST, SR], [NECK, SL], [NECK, SR], [SL, SR], [SL, EL], [EL, HL], [SR, ER], [ER, HR], [HIP, LL], [HIP, LR], [LL, LR], [LL, KL], [KL, FL], [LR, KR], [KR, FR], [CHEST, LL], [CHEST, LR], [HIP, SL], [HIP, SR], [CHEST, HEAD]];

export type GunId = 'fist' | 'bat' | 'pistol' | 'smg' | 'shotgun' | 'rifle' | 'rpg';
export const GUN_MODELS: GunId[] = ['bat', 'pistol', 'smg', 'shotgun', 'rifle', 'rpg'];
const LONG = new Set<GunId>(['shotgun', 'rifle', 'rpg', 'smg']);

export interface Look { skin: Col; hair: Col; shirt: Col; pants: Col; shoes: Col; hat?: Col; sleeves: boolean; shorts: boolean; big: number; hairStyle: number; vest?: Col }
const SKIN = [0xf1c9a5, 0xd9a070, 0xb87a4b, 0x8a5533, 0x5c3822, 0xe8b48c].map(hex);
const HAIR = [0x1a1210, 0x3a2416, 0x6a4020, 0xc89a50, 0x8a8a8a, 0xd84a8a, 0x2a2a34].map(hex);
const SHIRT = [0xff5a8a, 0x30c8d0, 0xffc030, 0xf5f5f0, 0x2a3a8a, 0x8a3ac0, 0x40a860, 0xe85a30, 0x20222a, 0xa8d8f0, 0xf0a0c0].map(hex);
const PANT = [0x2a3a5a, 0x1c1e26, 0xd8c8a8, 0x5a6a7a, 0xf0f0ea, 0x6a4a3a].map(hex);
export function randomLook(): Look {
  return { skin: pick(SKIN), hair: pick(HAIR), shirt: pick(SHIRT), pants: pick(PANT), shoes: pick([hex(0xf0f0f0), hex(0x1c1c20), hex(0xc03040)]), sleeves: Math.random() < 0.35, shorts: Math.random() < 0.35, big: rand(0.93, 1.07), hairStyle: (Math.random() * 4) | 0, hat: Math.random() < 0.15 ? pick(SHIRT) : undefined };
}
export const HERO: Look = { skin: hex(0xd9a070), hair: hex(0x1a1210), shirt: hex(0x18b8c0), pants: hex(0xf0ece0), shoes: hex(0xf6f6f6), sleeves: false, shorts: false, big: 1.03, hairStyle: 1 };
export const COP: Look = { skin: SKIN[1], hair: HAIR[0], shirt: hex(0x2a3f7a), pants: hex(0x141a30), shoes: hex(0x0c0c10), hat: hex(0x101830), sleeves: true, shorts: false, big: 1.05, hairStyle: 0, vest: hex(0x0e1220) };
export const SWAT: Look = { ...COP, shirt: hex(0x1a1c20), pants: hex(0x14151a), hat: hex(0x16181e), vest: hex(0x2c3036), big: 1.1 };
export const gangLook = (c: number): Look => ({ ...randomLook(), shirt: hex(c), hat: Math.random() < 0.5 ? hex(c) : undefined, pants: hex(0x1c1e26), vest: Math.random() < 0.5 ? hex(0x15151a) : undefined });

export type Role = 'civ' | 'cop' | 'gang' | 'ally' | 'player' | 'contact';
let uid = 1;

export class Human {
  id = uid++;
  y = 0; vx = 0; vz = 0; vy = 0; air = false;
  hp = 100; dead = false; gone = false;
  gun: GunId = 'fist';
  aim = false; aimPitch = 0; aimW = 0;
  phase = Math.random() * 6; gait = 0;
  punch = 0; punchSide = 1; recoil = 0; flinch = 0; cower = 0; handsUp = 0; lean = 0; phone = 0;
  j = new Float32Array(NJ * 3);
  private pj: Float32Array | null = null;
  ragT = 0; rest = 0; getUp = 0;
  /** ai */
  state = 'walk'; st = 0; tx = 0; tz = 0; cd = rand(0, 1); acc = 0.5; tag = ''; see = 0; cash = Math.random() < 0.6 ? (rand(8, 90) | 0) : 0; speedK = rand(0.85, 1.15); strafe = 1; path = 0; corner = 0; blockI = -1; blockJ = 1; side = 1; ccw = Math.random() < 0.5 ? 1 : -1; off = rand(-1.2, 1.2);
  hidden = false;
  constructor(public x: number, public z: number, public yaw: number, public look: Look, public role: Role, city: City) {
    this.y = city.groundY(x, z, 3);
    this.pose(0);
  }
  get ragdoll(): boolean { return this.pj !== null; }
  get height(): number { return (this.cower > 0.5 ? 1.05 : 1.75) * this.look.big; }

  /** move on foot with wall and prop collision */
  move(dt: number, wx: number, wz: number, city: City, accel = 12): void {
    const k = damp(this.air ? 2 : accel, dt);
    this.vx += (wx - this.vx) * k;
    this.vz += (wz - this.vz) * k;
    const p = { x: this.x + this.vx * dt, z: this.z + this.vz * dt };
    city.col.push(p, 0.32, this.y, 1.7);
    city.breakNear(p.x, p.z, 0.3, (b) => { if (b.name === 'umbrella' || b.name === 'cone') return; const dx = p.x - b.x, dz = p.z - b.z, d = Math.hypot(dx, dz) || 1, r = 0.3 + b.r; if (d < r && this.y < b.y + b.h) { p.x = b.x + (dx / d) * r; p.z = b.z + (dz / d) * r; } });
    // refuse to walk off into deep water
    if (city.floorY(p.x, p.z, this.y) < -1.75 && city.floorY(p.x, p.z, this.y) < city.floorY(this.x, this.z, this.y) - 0.001) { p.x = this.x; p.z = this.z; this.vx = this.vz = 0; }
    this.x = p.x; this.z = p.z;
    const g = city.groundY(this.x, this.z, this.y + 0.1);
    if (this.air || this.y > g + 0.45) {
      this.air = true;
      this.vy -= 20 * dt;
      this.y += this.vy * dt;
      if (this.y <= g) { this.y = g; this.air = false; this.vy = 0; }
    } else { this.y += (g - this.y) * damp(18, dt); this.vy = 0; }
    this.gait = Math.hypot(this.vx, this.vz);
  }
  face(yaw: number, dt: number, rate = 10): void {
    this.yaw += wrap(yaw - this.yaw) * damp(rate, dt);
  }

  /** procedural pose from the current gait and actions, written as world joints */
  pose(dt: number): void {
    const b = this.look.big, v = this.gait, run = clamp((v - 2.4) / 3.4, 0, 1), mv = clamp(v / 1.1, 0, 1);
    this.phase += dt * (v < 0.15 ? 0 : lerp(4.6, 8.4, clamp(v / 6.5, 0, 1)) * (0.55 + 0.45 * clamp(v / 2, 0, 1)));
    this.aimW += ((this.aim ? 1 : 0) - this.aimW) * damp(16, dt);
    this.recoil *= Math.exp(-14 * dt);
    this.flinch *= Math.exp(-7 * dt);
    this.punch = Math.max(0, this.punch - dt * 3.1);
    const ph = this.phase, t = performance.now() * 0.001 + this.id, cw = this.cower;
    const bob = Math.abs(Math.cos(ph)) * lerp(0.025, 0.07, run) * mv, br = Math.sin(t * 1.8) * 0.008;
    const hipY = (0.93 - 0.05 * run - cw * 0.42 - (this.air ? -0.02 : 0)) * b + bob;
    const ln = lerp(0.02, 0.2, run) * mv + this.lean + cw * 0.35 - this.flinch * 0.25;
    const L: number[] = new Array(NJ * 3).fill(0);
    const set = (i: number, x: number, y: number, z: number): void => { L[i * 3] = x; L[i * 3 + 1] = y; L[i * 3 + 2] = z; };
    const get = (i: number): [number, number, number] => [L[i * 3], L[i * 3 + 1], L[i * 3 + 2]];
    const sway = Math.sin(ph) * 0.03 * mv, tw = Math.sin(ph) * lerp(0.1, 0.24, run) * mv;
    // punch twists the whole torso into the hit
    const pu = this.punch > 0 ? Math.sin(clamp((1 - this.punch) * 1.5, 0, 1) * Math.PI) : 0, ptw = pu * 0.75 * this.punchSide;
    set(HIP, sway, hipY, 0);
    const cy = hipY + 0.34 * b, cz = ln * 0.55;
    set(CHEST, sway * 0.5, cy + br, cz);
    set(NECK, 0, hipY + 0.54 * b + br, ln * 0.9);
    set(HEAD, 0, hipY + 0.74 * b + br - cw * 0.06, ln * 1.05 + 0.03 + cw * 0.1);
    const sy = hipY + 0.5 * b + br, sw = 0.215 * b, a = -tw - ptw + this.aimW * (LONG.has(this.gun) ? 0.45 : 0.1);
    // +x is the character's left
    set(SL, Math.cos(a) * sw, sy, ln * 0.8 - Math.sin(a) * sw);
    set(SR, -Math.cos(a) * sw, sy, ln * 0.8 + Math.sin(a) * sw);
    set(LL, 0.1 * b, hipY - 0.04, 0);
    set(LR, -0.1 * b, hipY - 0.04, 0);
    const A = lerp(0.34, 0.62, run) * mv, lift = lerp(0.1, 0.34, run) * mv, lf = 0.44 * b;
    const foot = (s: number): [number, number, number] => {
      const p = ph + (s > 0 ? 0 : Math.PI), z = Math.sin(p) * A, up = Math.max(0, Math.cos(p)) * lift;
      if (this.air) return [s * 0.11, 0.18 + (s > 0 ? 0.18 : 0), s > 0 ? 0.18 : -0.24];
      return [s * (0.11 + cw * 0.05), 0.08 + up + Math.max(0, -Math.sin(p)) * 0.1 * run, z + (v < 0.2 ? s * (0.05 + this.aimW * 0.13) : 0)];
    };
    const ik = (s: [number, number, number], e: [number, number, number], l1: number, l2: number, bend: [number, number, number]): [[number, number, number], [number, number, number]] => {
      let dx = e[0] - s[0], dy = e[1] - s[1], dz = e[2] - s[2], d = Math.hypot(dx, dy, dz) || 1e-4;
      const m = (l1 + l2) * 0.995;
      if (d > m) { const k = m / d; dx *= k; dy *= k; dz *= k; e = [s[0] + dx, s[1] + dy, s[2] + dz]; d = m; }
      const c = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1), h = l1 * Math.sqrt(1 - c * c), q = (bend[0] * dx + bend[1] * dy + bend[2] * dz) / (d * d);
      let bx = bend[0] - dx * q, by = bend[1] - dy * q, bz = bend[2] - dz * q;
      const bl = Math.hypot(bx, by, bz) || 1;
      bx /= bl; by /= bl; bz /= bl;
      return [[s[0] + (dx / d) * l1 * c + bx * h, s[1] + (dy / d) * l1 * c + by * h, s[2] + (dz / d) * l1 * c + bz * h], e];
    };
    for (const [s, h, k, f] of [[1, LL, KL, FL], [-1, LR, KR, FR]]) { const [q, e] = ik(get(h), foot(s), lf, lf, [s * 0.12, 0, 1]); set(k, ...q); set(f, ...e); }
    const al = 0.28 * b, armed = this.gun !== 'fist' && this.gun !== 'bat', long = LONG.has(this.gun);
    const arm = (s: number): [number, number, number] => {
      const p = ph + (s > 0 ? Math.PI : 0), sh = get(s > 0 ? SL : SR), sw2 = Math.sin(p) * lerp(0.28, 0.5, run) * mv, bd = lerp(0.08, 0.42, run);
      let r: [number, number, number] = [sh[0] + s * 0.07, sh[1] - lerp(0.53, 0.3, run * 0.9) * b + Math.max(0, sw2) * 0.35, sh[2] + sw2 + bd * 0.4];
      if (armed && long && this.aimW < 0.5) r = s < 0 ? [-0.14, sh[1] - 0.34, sh[2] + 0.2] : [0.1, sh[1] - 0.26, sh[2] + 0.36];
      else if (armed && s < 0) r = [r[0], r[1], r[2] * 0.6 + 0.06];
      if (this.phone > 0 && s < 0) r = [-0.12, sh[1] + 0.16, sh[2] + 0.12];
      if (cw > 0.3) r = [s * 0.13, sh[1] + 0.2, sh[2] + 0.14];
      if (this.handsUp > 0) r = [s * 0.3, sh[1] + 0.42, sh[2] + 0.06];
      if (this.punch > 0 || (this.aimW > 0.02 && !armed)) {
        const g: [number, number, number] = [s * 0.12, sh[1] - 0.05, sh[2] + 0.3];
        const w = Math.max(this.aimW, this.punch > 0 ? 1 : 0);
        r = [lerp(r[0], g[0], w), lerp(r[1], g[1], w), lerp(r[2], g[2], w)];
        if (this.punch > 0 && this.punchSide === -s) r = this.gun === 'bat' ? [lerp(-0.45, 0.35, pu), sh[1] + 0.25 - pu * 0.45, sh[2] + 0.1 + pu * 0.5] : [lerp(r[0], 0, pu), lerp(r[1], sh[1] + 0.04, pu), sh[2] + 0.3 + pu * 0.4];
      }
      if (armed && this.aimW > 0.01) {
        const pi = this.aimPitch, d = (long ? (s < 0 ? 0.24 : 0.5) : s < 0 ? 0.5 : 0.46) - this.recoil * 0.12, y0 = sy + (long ? 0.05 : 0.1) + this.recoil * 0.05, x = long ? -0.13 : s < 0 ? -0.05 : 0.0;
        const g: [number, number, number] = [x, y0 + Math.sin(pi) * d - (s > 0 ? 0.02 : 0), cz + Math.cos(pi) * d];
        r = [lerp(r[0], g[0], this.aimW), lerp(r[1], g[1], this.aimW), lerp(r[2], g[2], this.aimW)];
      }
      return r;
    };
    for (const [s, h, k, f] of [[1, SL, EL, HL], [-1, SR, ER, HR]]) { const [q, e] = ik(get(h), arm(s), al, al, [s * 0.5, -0.8, -0.6]); set(k, ...q); set(f, ...e); }
    const sn = Math.sin(this.yaw), cs = Math.cos(this.yaw), J = this.j, up = this.getUp > 0 ? damp(9, dt) : 1;
    if (this.getUp > 0) this.getUp -= dt;
    for (let i = 0; i < NJ; i++) {
      const x = L[i * 3], z = L[i * 3 + 2], wx = this.x + x * cs + z * sn, wy = this.y + L[i * 3 + 1], wz = this.z - x * sn + z * cs;
      J[i * 3] = lerp(J[i * 3], wx, up); J[i * 3 + 1] = lerp(J[i * 3 + 1], wy, up); J[i * 3 + 2] = lerp(J[i * 3 + 2], wz, up);
    }
  }

  /** hand the skeleton to physics with an impulse at a joint height */
  ragdollStart(ix: number, iy: number, iz: number, hy = 1.1): void {
    const J = this.j, dt = 1 / 60;
    if (!this.pj) this.pj = new Float32Array(J);
    for (let i = 0; i < NJ; i++) {
      const k = Math.max(0.25, 1 - Math.abs(J[i * 3 + 1] - this.y - hy) * 0.7);
      this.pj[i * 3] = J[i * 3] - (this.vx + ix * k) * dt;
      this.pj[i * 3 + 1] = J[i * 3 + 1] - (this.vy + iy * k + rand(-0.5, 0.5)) * dt;
      this.pj[i * 3 + 2] = J[i * 3 + 2] - (this.vz + iz * k) * dt;
    }
    this.ragT = 0;
    this.rest = 0;
  }
  ragdollStep(dt: number, city: City): void {
    const J = this.j, O = this.pj;
    if (!O) return;
    this.ragT += dt;
    if (this.rest > 0.7) return;
    const n = Math.max(1, Math.min(3, Math.round(dt * 60))), LEN = Human.lens(this.look.big);
    let mv = 0;
    for (let s = 0; s < n; s++) {
      for (let i = 0; i < NJ; i++) {
        const o = i * 3;
        const vx = (J[o] - O[o]) * 0.992, vy = (J[o + 1] - O[o + 1]) * 0.992, vz = (J[o + 2] - O[o + 2]) * 0.992;
        O[o] = J[o]; O[o + 1] = J[o + 1]; O[o + 2] = J[o + 2];
        J[o] += vx; J[o + 1] += vy - 20 / 3600; J[o + 2] += vz;
        mv = Math.max(mv, Math.abs(vx) + Math.abs(vy) + Math.abs(vz));
      }
      for (let k = 0; k < 6; k++) {
        STICKS.forEach(([a, b], q) => {
          const p = a * 3, r = b * 3, dx = J[r] - J[p], dy = J[r + 1] - J[p + 1], dz = J[r + 2] - J[p + 2], d = Math.hypot(dx, dy, dz) || 1e-4, e = ((d - LEN[q]) / d) * 0.5;
          J[p] += dx * e; J[p + 1] += dy * e; J[p + 2] += dz * e; J[r] -= dx * e; J[r + 1] -= dy * e; J[r + 2] -= dz * e;
        });
      }
      for (let i = 0; i < NJ; i++) {
        const o = i * 3, r = i === HEAD ? 0.13 : i === CHEST || i === HIP ? 0.14 : 0.07;
        const p = { x: J[o], z: J[o + 2] };
        if (i % 3 === 0 || i === CHEST) { if (city.col.push(p, r, J[o + 1] - 0.05, 0.1)) { J[o] = p.x; J[o + 2] = p.z; } }
        const g = city.groundY(J[o], J[o + 2], J[o + 1] + 0.2) + r;
        if (J[o + 1] < g) { J[o + 1] = g; O[o] = lerp(O[o], J[o], 0.35); O[o + 2] = lerp(O[o + 2], J[o + 2], 0.35); O[o + 1] = g; }
      }
    }
    this.rest = mv < 0.008 ? this.rest + dt : 0;
    this.x = J[0]; this.z = J[2]; this.y = city.groundY(J[0], J[2], J[1]);
  }
  /** back on its feet from wherever the ragdoll landed */
  stand(): void {
    const J = this.j;
    this.yaw = Math.atan2(J[NECK * 3] - J[0], J[NECK * 3 + 2] - J[2]);
    this.pj = null; this.vx = this.vz = this.vy = 0; this.getUp = 0.7; this.gait = 0;
  }
  revive(): void { this.pj = null; this.dead = false; this.hp = 100; this.getUp = 0; }
  hand(): [number, number, number] { const o = HR * 3; return [this.j[o], this.j[o + 1], this.j[o + 2]]; }
  headPos(): [number, number, number] { const o = HEAD * 3; return [this.j[o], this.j[o + 1], this.j[o + 2]]; }
  chest(): [number, number, number] { const o = CHEST * 3; return [this.j[o], this.j[o + 1], this.j[o + 2]]; }
  shove(ix: number, iy: number, iz: number): void { if (this.pj) for (let i = 0; i < NJ * 3; i += 3) { this.pj[i] -= ix / 60; this.pj[i + 1] -= iy / 60; this.pj[i + 2] -= iz / 60; this.rest = 0; } }
  /** ray test; returns distance and whether the head was hit */
  rayHit(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, max: number): { t: number; head: boolean } | null {
    const J = this.j;
    let best = max, head = false, ok = false;
    for (const [i, r] of [[HEAD, 0.17], [CHEST, 0.27], [HIP, 0.23], [KL, 0.14], [KR, 0.14], [NECK, 0.18]]) {
      const o = i * 3, cx = J[o] - ox, cy = J[o + 1] - oy, cz = J[o + 2] - oz, t = cx * dx + cy * dy + cz * dz;
      if (t < 0 || t > best) continue;
      const d2 = cx * cx + cy * cy + cz * cz - t * t;
      if (d2 < r * r) { best = t; head = i === HEAD; ok = true; }
    }
    return ok ? { t: best, head } : null;
  }
  private static cache = new Map<number, number[]>();
  private static lens(b: number): number[] {
    const k = Math.round(b * 50);
    let l = this.cache.get(k);
    if (!l) {
      const P: Record<number, [number, number, number]> = { [HIP]: [0, 0.93, 0], [CHEST]: [0, 1.27, 0], [NECK]: [0, 1.47, 0], [HEAD]: [0, 1.67, 0], [SL]: [0.215, 1.43, 0], [SR]: [-0.215, 1.43, 0], [EL]: [0.215, 1.15, 0], [HL]: [0.215, 0.87, 0], [ER]: [-0.215, 1.15, 0], [HR]: [-0.215, 0.87, 0], [LL]: [0.1, 0.89, 0], [LR]: [-0.1, 0.89, 0], [KL]: [0.1, 0.45, 0], [KR]: [-0.1, 0.45, 0], [FL]: [0.1, 0.01, 0], [FR]: [-0.1, 0.01, 0] };
      l = STICKS.map(([a, c]) => Math.hypot(P[a][0] - P[c][0], P[a][1] - P[c][1], P[a][2] - P[c][2]) * b);
      this.cache.set(k, l);
    }
    return l;
  }
}

export function gunGeo(id: GunId): Geo {
  const g = new Geo(), D = hex(0x1c1e24), M = hex(0x3a3e48), B = hex(0x7a4a28);
  const b = (x: number, y0: number, z0: number, y1: number, z1: number, c: Col, l = T.metal): void => g.box(-x, y0, z0, x, y1, z1, { side: l, c, m: 1 });
  // grip at the origin, barrel along +z
  if (id === 'bat') { g.beam([0, 0, -0.08], [0, 0.35, 0.28], 0.022, T.wood, B); g.beam([0, 0.35, 0.28], [0, 0.68, 0.62], 0.038, T.wood, hex(0xc08a50)); }
  else if (id === 'pistol') { b(0.022, -0.08, -0.04, 0.04, 0.03, D); b(0.022, 0.04, -0.06, 0.1, 0.2, M); }
  else if (id === 'smg') { b(0.025, -0.1, -0.04, 0.04, 0.03, D); b(0.032, 0.03, -0.18, 0.13, 0.26, M); b(0.018, -0.2, 0.08, 0.04, 0.14, D); b(0.014, 0.06, 0.26, 0.09, 0.38, D); }
  else if (id === 'shotgun') { b(0.025, -0.07, -0.05, 0.05, 0.04, B, T.wood); b(0.028, -0.03, -0.38, 0.08, -0.04, B, T.wood); b(0.022, 0.05, -0.05, 0.12, 0.72, D); b(0.032, 0.02, 0.26, 0.08, 0.5, B, T.wood); }
  else if (id === 'rifle') { b(0.024, -0.1, -0.04, 0.04, 0.03, D); b(0.028, -0.02, -0.36, 0.1, -0.06, D); b(0.03, 0.03, -0.08, 0.13, 0.34, M); b(0.014, 0.06, 0.34, 0.09, 0.72, D); b(0.02, -0.18, 0.12, 0.04, 0.2, D); b(0.012, 0.15, 0.0, 0.2, 0.14, D); }
  else { g.mat = new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(0, 0.12, 0); g.cyl(0, 0, -0.5, 0.75, 0.06, 0.06, 8, T.metal, hex(0x4a5a3a)); g.cyl(0, 0, 0.75, 1.0, 0.085, 0.02, 8, T.metal, hex(0x8a2a20)); g.mat = null; b(0.02, -0.08, -0.03, 0.08, 0.03, D); }
  return g;
}

/** every human part is drawn from six instanced meshes */
export class PeopleRenderer {
  private limb: THREE.InstancedMesh; private torso: THREE.InstancedMesh; private head: THREE.InstancedMesh; private hair: THREE.InstancedMesh[] = []; private hat: THREE.InstancedMesh; private foot: THREE.InstancedMesh; private hip: THREE.InstancedMesh; private vest: THREE.InstancedMesh;
  private guns = new Map<GunId, THREE.InstancedMesh>();
  private all: THREE.InstancedMesh[] = [];
  static CAP = 90;
  constructor(scene: THREE.Scene) {
    const mat = worldMat({ actor: true }), C = PeopleRenderer.CAP;
    const mk = (g: Geo, n: number): THREE.InstancedMesh => {
      const m = new THREE.InstancedMesh(g.build(), mat, n);
      m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3);
      m.castShadow = m.receiveShadow = true;
      m.frustumCulled = false;
      scene.add(m);
      this.all.push(m);
      return m;
    };
    /** tapered octagonal-ish prism between y0 and y1 */
    const taper = (g: Geo, y0: number, w0: number, d0: number, y1: number, w1: number, d1: number, c: Col = W, bev = 0.3, cap = true): void => {
      const ring = (y: number, w: number, d: number): [number, number, number][] => { const a = w * (1 - bev), b = d * (1 - bev); return [[a, y, d], [w, y, b], [w, y, -b], [a, y, -d], [-a, y, -d], [-w, y, -b], [-w, y, b], [-a, y, d]]; };
      const A = ring(y0, w0, d0), B = ring(y1, w1, d1);
      for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; g.quad(A[j], A[i], B[i], B[j], T.white, c); }
      if (cap) for (let i = 1; i < 7; i++) { g.tri(B[0], B[i], B[i + 1], T.white, c); g.tri(A[0], A[i + 1], A[i], T.white, c); }
    };
    const l = new Geo(); taper(l, 0, 1, 1, 1, 0.78, 0.78);
    this.limb = mk(l, C * 10);
    const t = new Geo(); taper(t, 0, 0.145, 0.1, 0.24, 0.19, 0.125, W, 0.35, false); taper(t, 0.24, 0.19, 0.125, 0.4, 0.175, 0.115, W, 0.35, false); taper(t, 0.4, 0.175, 0.115, 0.47, 0.07, 0.07, W, 0.35);
    this.torso = mk(t, C);
    const v = new Geo(); taper(v, 0.02, 0.158, 0.115, 0.24, 0.203, 0.14, W, 0.35); taper(v, 0.24, 0.203, 0.14, 0.36, 0.19, 0.13, W, 0.35);
    this.vest = mk(v, C);
    const p = new Geo(); taper(p, -0.12, 0.13, 0.1, 0.04, 0.155, 0.11, W, 0.35);
    this.hip = mk(p, C);
    const h = new Geo();
    taper(h, -0.13, 0.06, 0.07, -0.06, 0.092, 0.105, W, 0.35); taper(h, -0.06, 0.092, 0.105, 0.09, 0.1, 0.115, W, 0.35); taper(h, 0.09, 0.1, 0.115, 0.13, 0.075, 0.09, W, 0.35);
    for (const s of [-1, 1]) { h.box(s * 0.045 - 0.013, 0.002, 0.108, s * 0.045 + 0.013, 0.028, 0.117, { side: T.white, c: [0.06, 0.05, 0.06] }); h.box(s * 0.045 - 0.022, 0.046, 0.108, s * 0.045 + 0.022, 0.054, 0.118, { side: T.white, c: [0.4, 0.3, 0.27] }); h.box(s * 0.1 - 0.012, -0.03, -0.02, s * 0.1 + 0.012, 0.03, 0.02, { side: T.white, c: [0.85, 0.8, 0.8] }); }
    h.box(-0.014, -0.035, 0.11, 0.014, 0.012, 0.136, { side: T.white, c: [0.88, 0.82, 0.8] });
    h.box(-0.03, -0.07, 0.1, 0.03, -0.058, 0.109, { side: T.white, c: [0.45, 0.2, 0.2] });
    this.head = mk(h, C);
    for (let i = 0; i < 4; i++) {
      const g = new Geo();
      taper(g, 0.07, 0.108, 0.122, 0.15, 0.088, 0.1, W, 0.35);
      g.mat = new THREE.Matrix4().makeTranslation(0, 0, -0.058);
      taper(g, -0.075, 0.078, 0.055, 0.0, 0.104, 0.068, W, 0.35, false); taper(g, 0.0, 0.104, 0.068, 0.09, 0.107, 0.066, W, 0.35, false);
      g.mat = null;
      if (i === 1) taper(g, 0.13, 0.075, 0.115, 0.185, 0.05, 0.085, W, 0.3);
      if (i === 2) { g.mat = new THREE.Matrix4().makeTranslation(0, 0, -0.085); taper(g, -0.23, 0.045, 0.022, -0.1, 0.088, 0.04, W, 0.35, false); taper(g, -0.1, 0.088, 0.04, 0.07, 0.1, 0.052, W, 0.35, false); g.mat = null; }
      if (i === 3) { taper(g, 0.0, 0.14, 0.13, 0.2, 0.13, 0.14, W, 0.4); }
      this.hair.push(mk(g, C));
    }
    const ht = new Geo(); taper(ht, 0.075, 0.116, 0.13, 0.17, 0.1, 0.115, W, 0.35); ht.box(-0.09, 0.075, 0.1, 0.09, 0.09, 0.21, { side: T.white, c: [0.6, 0.6, 0.6] });
    this.hat = mk(ht, C);
    const f = new Geo(); f.box(-0.052, -0.075, -0.075, 0.052, 0.03, 0.17, { side: T.white }); f.box(-0.056, -0.085, -0.08, 0.056, -0.055, 0.18, { side: T.white, c: [0.75, 0.75, 0.75] });
    this.foot = mk(f, C * 2);
    for (const id of GUN_MODELS) this.guns.set(id, mk(gunGeo(id), C));
  }
  draw(ps: Human[]): void {
    for (const m of this.all) m.count = 0;
    const M = new THREE.Matrix4(), X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), P = new THREE.Vector3(), H = new THREE.Vector3();
    const put = (m: THREE.InstancedMesh, c: Col): void => { if (m.count >= m.instanceMatrix.count) return; m.setMatrixAt(m.count, M); m.instanceColor!.setXYZ(m.count, c[0], c[1], c[2]); m.count++; };
    let n = 0;
    for (const h of ps) {
      if (h.hidden || n++ >= PeopleRenderer.CAP) continue;
      const J = h.j, L = h.look, b = L.big, at = (i: number, v: THREE.Vector3): THREE.Vector3 => v.set(J[i * 3], J[i * 3 + 1], J[i * 3 + 2]);
      const basis = (o: number, u: number, left: THREE.Vector3, sx: number, sy: number, sz: number): void => { at(o, P); at(u, Y).sub(P).normalize(); X.copy(left).addScaledVector(Y, -left.dot(Y)).normalize(); Z.crossVectors(X, Y); M.makeBasis(X, Y, Z).scale(new THREE.Vector3(sx, sy, sz)).setPosition(P); };
      const seg = (a: number, c: number, r: number, r2: number, col: Col): void => { at(a, P); at(c, Y).sub(P); const l = Y.length(); Y.divideScalar(l || 1); X.set(Math.abs(Y.x) > 0.9 ? 0 : 1, 0, Math.abs(Y.x) > 0.9 ? 1 : 0).addScaledVector(Y, -(Math.abs(Y.x) > 0.9 ? Y.z : Y.x)).normalize(); Z.crossVectors(X, Y); M.makeBasis(X, Y, Z).scale(new THREE.Vector3(r * b, l + r2 * 0.6, r * b)).setPosition(P); put(this.limb, col); };
      const sh = at(SL, new THREE.Vector3()).sub(at(SR, new THREE.Vector3())), hp = at(LL, new THREE.Vector3()).sub(at(LR, new THREE.Vector3()));
      basis(HIP, CHEST, hp, b, b, b); put(this.hip, L.pants);
      basis(HIP, NECK, sh, b, b * 1.18, b); M.setPosition(P.addScaledVector(Y, 0.02)); put(this.torso, L.shirt);
      if (L.vest) put(this.vest, L.vest);
      seg(SL, EL, 0.062, 0.05, L.shirt); seg(SR, ER, 0.062, 0.05, L.shirt);
      const fa = L.sleeves ? L.shirt : L.skin;
      seg(EL, HL, 0.047, 0.05, fa); seg(ER, HR, 0.047, 0.05, fa);
      seg(LL, KL, 0.086, 0.06, L.pants); seg(LR, KR, 0.086, 0.06, L.pants);
      const sn = L.shorts ? L.skin : L.pants;
      seg(KL, FL, 0.062, 0, sn); seg(KR, FR, 0.062, 0, sn);
      // head follows the shoulders; joints are neck and head centre
      basis(HEAD, HEAD, sh, b, b, b);
      at(NECK, H); at(HEAD, Y).sub(H).normalize(); at(HEAD, P);
      X.copy(sh).addScaledVector(Y, -sh.dot(Y)).normalize(); Z.crossVectors(X, Y);
      if (!h.ragdoll) { Y.set(0, 1, 0); X.copy(sh).setY(0).normalize(); if (h.aimW > 0.3) X.set(Math.cos(h.yaw), 0, -Math.sin(h.yaw)); Z.crossVectors(X, Y); }
      M.makeBasis(X, Y, Z).scale(new THREE.Vector3(b * 1.12, b * 1.12, b * 1.12)).setPosition(P);
      put(this.head, L.skin); if (L.hat) put(this.hat, L.hat); put(this.hair[L.hairStyle], L.hair);
      for (const [k, f] of [[KL, FL], [KR, FR]]) {
        at(f, P); at(k, Y).sub(P).normalize(); Z.crossVectors(hp, Y).normalize();
        if (!h.ragdoll) { Y.lerp(new THREE.Vector3(0, 1, 0), 0.65).normalize(); }
        X.copy(hp).addScaledVector(Y, -hp.dot(Y)).normalize(); Z.crossVectors(X, Y);
        M.makeBasis(X, Y, Z).scale(new THREE.Vector3(b, b, b)).setPosition(P); put(this.foot, L.shoes);
      }
      const g = h.dead ? undefined : this.guns.get(h.gun);
      if (g) {
        at(HR, P);
        if (h.aimW > 0.4 && h.gun !== 'bat') { const cp = Math.cos(h.aimPitch); Z.set(Math.sin(h.yaw) * cp, Math.sin(h.aimPitch) + h.recoil * 0.12, Math.cos(h.yaw) * cp).normalize(); X.set(Math.cos(h.yaw), 0, -Math.sin(h.yaw)); }
        else if (LONG.has(h.gun) && !h.ragdoll) { at(HL, Z).sub(P).normalize(); X.set(Math.cos(h.yaw), 0, -Math.sin(h.yaw)); }
        else { at(ER, Y).sub(P).normalize(); Z.crossVectors(X.set(Math.cos(h.yaw), 0, -Math.sin(h.yaw)), Y).normalize().multiplyScalar(0.5).addScaledVector(Y, h.gun === 'bat' ? 0.1 : -0.6).normalize(); }
        X.addScaledVector(Z, -X.dot(Z)).normalize(); Y.crossVectors(Z, X);
        M.makeBasis(X, Y, Z).setPosition(P); put(g, W);
      }
    }
    for (const m of this.all) { m.visible = m.count > 0; m.instanceMatrix.needsUpdate = true; m.instanceColor!.needsUpdate = true; }
  }
}
