import type { Car } from './cars';
import type { Game } from './game';
import type { GunId, Human } from './people';
import { clamp, rand } from './util';

export interface Gun { id: GunId; name: string; dmg: number; rate: number; spread: number; range: number; pellets: number; clip: number; kick: number; force: number; price: number; ammo: number }
export const GUNS: Record<GunId, Gun> = {
  fist: { id: 'fist', name: 'FISTS', dmg: 22, rate: 0.34, spread: 0, range: 1.7, pellets: 0, clip: 0, kick: 0, force: 4, price: 0, ammo: 0 },
  bat: { id: 'bat', name: 'SLUGGER', dmg: 55, rate: 0.5, spread: 0, range: 2.1, pellets: 0, clip: 0, kick: 0, force: 9, price: 120, ammo: 0 },
  pistol: { id: 'pistol', name: 'PISTOL', dmg: 34, rate: 0.21, spread: 0.008, range: 90, pellets: 1, clip: 15, kick: 0.012, force: 3.2, price: 350, ammo: 60 },
  smg: { id: 'smg', name: 'VICE SMG', dmg: 19, rate: 0.078, spread: 0.022, range: 70, pellets: 1, clip: 32, kick: 0.0075, force: 2.4, price: 900, ammo: 128 },
  shotgun: { id: 'shotgun', name: 'BREACHER', dmg: 17, rate: 0.82, spread: 0.055, range: 34, pellets: 9, clip: 6, kick: 0.05, force: 3.4, price: 1300, ammo: 36 },
  rifle: { id: 'rifle', name: 'COAST RIFLE', dmg: 32, rate: 0.112, spread: 0.01, range: 140, pellets: 1, clip: 30, kick: 0.0095, force: 3.4, price: 2600, ammo: 120 },
  rpg: { id: 'rpg', name: 'ROCKET', dmg: 200, rate: 1.5, spread: 0.004, range: 160, pellets: 1, clip: 1, kick: 0.06, force: 0, price: 5000, ammo: 6 },
};
export const ORDER: GunId[] = ['fist', 'bat', 'pistol', 'smg', 'shotgun', 'rifle', 'rpg'];

export interface Cast { t: number; human: Human | null; head: boolean; car: Car | null; heli: boolean; nx: number; ny: number; nz: number; world: boolean }
interface Rocket { x: number; y: number; z: number; dx: number; dy: number; dz: number; t: number; by: Human | null }

export class Combat {
  rockets: Rocket[] = [];
  /** loud events this frame, for the crowd to react to */
  noise: { x: number; z: number; r: number; by: Human | null }[] = [];
  constructor(private g: Game) {}

  rayCar(c: Car, ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, max: number): number {
    const rx = ox - c.x, ry = oy - c.y, rz = oz - c.z;
    const b = rx * dx + ry * dy + rz * dz, q = rx * rx + ry * ry + rz * rz - b * b;
    if (q > 14) return max;
    const s = Math.sin(c.yaw), k = Math.cos(c.yaw), lx = rx * k - rz * s, lz = rx * s + rz * k, vx = dx * k - dz * s, vz = dx * s + dz * k;
    let t0 = 0, t1 = max;
    for (const [o, v, a, e] of [[lx, vx, -c.s.w, c.s.w], [ry, dy, 0.15, c.s.roof], [lz, vz, c.s.z0, c.s.z1]]) {
      const i = 1 / (v || 1e-9), p = (a - o) * i, r = (e - o) * i;
      t0 = Math.max(t0, Math.min(p, r));
      t1 = Math.min(t1, Math.max(p, r));
    }
    return t0 <= t1 && t0 > 0 ? t0 : max;
  }
  cast(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, max: number, skip: Human | null, skipCar: Car | null = null): Cast {
    const g = this.g, h = { t: 0, nx: 0, ny: 0, nz: 0 };
    const out: Cast = { t: max, human: null, head: false, car: null, heli: false, nx: 0, ny: 1, nz: 0, world: false };
    const tw = g.city.col.ray(ox, oy, oz, dx, dy, dz, max, h);
    if (tw < max) Object.assign(out, { t: tw, nx: h.nx, ny: h.ny, nz: h.nz, world: true });
    if (dy < -0.001) {
      let t = (oy - 0.1) / -dy;
      for (let i = 0; i < 2; i++) t = (oy - Math.max(-1.1, g.city.baseY(ox + dx * t, oz + dz * t))) / -dy;
      if (t > 0 && t < out.t) Object.assign(out, { t, nx: 0, ny: 1, nz: 0, world: true });
    }
    for (const c of g.cars) {
      if (c === skipCar) continue;
      const t = this.rayCar(c, ox, oy, oz, dx, dy, dz, out.t);
      if (t < out.t) Object.assign(out, { t, car: c, world: false, nx: -dx, ny: 0.4, nz: -dz });
    }
    for (const p of g.ppl) {
      if (p === skip || p.hidden || p.gone) continue;
      const cx = p.x - ox, cz = p.z - oz, b = cx * dx + cz * dz;
      if (b < -1 || b > out.t + 2 || Math.abs(cx * dz - cz * dx) > 2.2 * Math.max(0.3, Math.hypot(dx, dz))) continue;
      const r = p.rayHit(ox, oy, oz, dx, dy, dz, out.t);
      if (r) Object.assign(out, { t: r.t, human: p, head: r.head, car: null, world: false });
    }
    const hl = g.police.heli;
    if (hl && !hl.dead) {
      const cx = hl.x - ox, cy = hl.y - oy, cz = hl.z - oz, t = cx * dx + cy * dy + cz * dz;
      if (t > 0 && t < out.t && cx * cx + cy * cy + cz * cz - t * t < 4.5) Object.assign(out, { t, heli: true, human: null, car: null, world: false });
    }
    return out;
  }

  /** one trigger pull from a human along a direction */
  fire(by: Human, gun: Gun, ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, spreadK = 1, dmgK = 1): void {
    const g = this.g, pl = by === g.player;
    this.noise.push({ x: ox, z: oz, r: 45, by });
    by.recoil = 1;
    g.audio.shot(gun.id as 'pistol', pl ? undefined : ox, pl ? undefined : oz);
    g.fx.muzzle(ox, oy, oz, dx, dy, dz, gun.id === 'shotgun' ? 1.5 : gun.id === 'smg' ? 0.8 : 1);
    if (gun.id === 'rpg') {
      this.rockets.push({ x: ox + dx, y: oy + dy, z: oz + dz, dx, dy, dz, t: 0, by });
      return;
    }
    const rx = -Math.cos(by.yaw), rz = Math.sin(by.yaw);
    g.fx.chunk(ox - dx * 0.2, oy, oz - dz * 0.2, [0.8, 0.5, 0.12], 1, 0.7, 0.07, rx * 2, rz * 2);
    let hitH = false, hitHead = false, kill = false;
    for (let i = 0; i < gun.pellets; i++) {
      const s = gun.spread * spreadK, a = dx + rand(-s, s), b = dy + rand(-s, s), c = dz + rand(-s, s), l = Math.hypot(a, b, c), vx = a / l, vy = b / l, vz = c / l;
      const h = this.cast(ox, oy, oz, vx, vy, vz, gun.range, by, pl ? g.car : null), hx = ox + vx * h.t, hy = oy + vy * h.t, hz = oz + vz * h.t;
      if (i < 4) g.fx.tracer(ox, oy, oz, hx, hy, hz);
      if (h.human) {
        const was = h.human.dead;
        g.fx.blood(hx, hy, hz, vx, vz, gun.pellets > 1 ? 4 : 9);
        this.hurt(h.human, gun.dmg * dmgK * (h.head ? 2.6 : 1), by, vx * gun.force, 1.2, vz * gun.force, h.head);
        if (!was) { hitH = true; hitHead ||= h.head; kill ||= h.human.dead; }
      } else if (h.car) {
        h.car.damage(gun.dmg * dmgK * 0.9);
        h.car.lastHitBy = pl ? 'player' : 'npc';
        if (h.car.mode === 'traffic') h.car.ai.panic = 9;
        g.fx.sparks(hx, hy, hz, h.nx, h.ny, h.nz, 4);
        if (Math.random() < 0.3) g.fx.chunk(hx, hy, hz, [0.45, 0.6, 0.66], 2, 2, 0.08);
        if (pl) hitH = true;
        if (h.car === g.car && !pl) { g.shake(0.08); if (Math.random() < 0.3) this.hurt(g.player, gun.dmg * dmgK * 0.35, by, 0, 0, 0, false); }
        g.audio.ricochet(hx, hz);
      } else if (h.heli) {
        g.police.hitHeli(gun.dmg * dmgK);
        g.fx.sparks(hx, hy, hz, -vx, 0, -vz, 5);
        if (pl) hitH = true;
      } else if (h.world) {
        g.fx.dust(hx, hy - 0.1, hz, 1, [0.6, 0.57, 0.52], 0.3, 1);
        g.fx.sparks(hx, hy, hz, h.nx, h.ny, h.nz, 3);
        if (h.ny > 0.5) g.fx.decal(hx, hy, hz, 0.06, 0.06, 0, [0.01, 0.01, 0.01], 0.8);
        g.audio.ricochet(hx, hz);
        g.city.breakNear(hx, hz, 0.25, (q) => { if (hy < q.y + q.h && !q.lamp) g.smash(q, vx * 3, vz * 3); });
      }
    }
    if (pl && hitH) { g.hud.hit(hitHead, kill); g.audio.tick(hitHead, kill); }
  }

  melee(by: Human, gun: Gun): void {
    const g = this.g, sn = Math.sin(by.yaw), cs = Math.cos(by.yaw), pl = by === g.player;
    by.punch = 1;
    by.punchSide = gun.id === 'bat' ? 1 : -by.punchSide;
    if (pl) g.audio.whoosh();
    let done = false;
    for (const p of g.ppl) {
      if (p === by || p.hidden || done) continue;
      const dx = p.x - by.x, dz = p.z - by.z, d = Math.hypot(dx, dz);
      if (d > gun.range || Math.abs(p.y - by.y) > 1.2 || (d > 0.4 && (dx * sn + dz * cs) / d < 0.45)) continue;
      done = true;
      const [cx, cy, cz] = p.chest(), was = p.dead;
      g.fx.blood(cx, cy + 0.2, cz, sn, cs, 5);
      this.hurt(p, gun.dmg * (pl ? 1 : 0.35), by, sn * gun.force, 2, cs * gun.force, false);
      if (!p.dead && !p.ragdoll && p !== g.player && (gun.id === 'bat' || Math.random() < 0.28)) p.ragdollStart(sn * gun.force, 2.4, cs * gun.force, 1.4);
      g.audio.thud(p.x, p.z, true);
      if (pl) {
        g.shake(0.24);
        g.hitStop(p.dead && !was ? 0.09 : 0.045);
        if (!was) g.hud.hit(false, p.dead);
      }
    }
    if (!done) for (const c of g.cars) {
      const t = this.rayCar(c, by.x, by.y + 0.8, by.z, sn, 0, cs, gun.range);
      if (t >= gun.range) continue;
      c.damage(gun.dmg * 0.4);
      g.fx.sparks(by.x + sn * t, by.y + 0.8, by.z + cs * t, -sn, 0.3, -cs, 5);
      g.audio.crash(5, c.x, c.z);
      if (pl) g.shake(0.15);
      if (c.mode === 'traffic') g.crowd.driverOut(c, true);
      break;
    }
    g.city.breakNear(by.x + sn, by.z + cs, 0.5, (q) => { if (!q.lamp) g.smash(q, sn * 4, cs * 4); });
    this.noise.push({ x: by.x, z: by.z, r: 14, by });
  }

  hurt(h: Human, d: number, by: Human | null, ix: number, iy: number, iz: number, head: boolean): void {
    const g = this.g;
    if (h.dead) { h.shove(ix * 0.5, iy * 0.4, iz * 0.5); return; }
    if (h === g.player) { g.playerHurt(d, by); if (h.dead) h.ragdollStart(ix, iy + 1, iz); return; }
    if (h.tag === 'safe') return;
    h.hp -= d;
    h.flinch = 1;
    h.vx *= 0.4;
    h.vz *= 0.4;
    if (by === g.player) g.police.assault(h, h.hp <= 0);
    g.crowd.struck(h, by);
    if (h.hp <= 0) this.kill(h, by, ix, iy, iz, head);
    else if (d > 60 && !h.ragdoll) h.ragdollStart(ix, iy, iz);
  }
  kill(h: Human, by: Human | null, ix: number, iy: number, iz: number, head: boolean): void {
    const g = this.g;
    if (h.dead) return;
    h.dead = true;
    h.hp = 0;
    h.st = 0;
    h.ragdollStart(ix * 1.5, iy + 1, iz * 1.5, head ? 1.6 : 1.1);
    if (h.cash) g.drop(h.x, h.z, 'cash', h.cash);
    if (h.gun !== 'fist') g.drop(h.x + rand(-0.6, 0.6), h.z + rand(-0.6, 0.6), 'gun', 1, h.gun);
    if (by === g.player) g.onKill(h, head);
  }

  boom(x: number, y: number, z: number, k: number, by: Human | null, skip: Car | null = null): void {
    const g = this.g, R = 8.5 * k;
    g.fx.explosion(x, y, z, k);
    g.audio.boom(x, z);
    this.noise.push({ x, z, r: 90, by });
    const pd = Math.hypot(g.player.x - x, g.player.z - z);
    g.shake(clamp(1.25 - pd / 45, 0, 1));
    g.flashScreen(clamp(0.4 - pd / 60, 0, 0.35));
    for (const p of g.ppl) {
      if (p.hidden) continue;
      const dx = p.x - x, dz = p.z - z, d = Math.hypot(dx, dz, (p.y - y) * 0.7);
      if (d > R || !g.city.col.clear(x, y + 1.2, z, p.x, p.y + 1, p.z)) continue;
      const f = 1 - d / R, l = Math.hypot(dx, dz) || 1, v = 5 + f * 9;
      if (p.dead) { p.shove((dx / l) * v, v * 0.8, (dz / l) * v); continue; }
      this.hurt(p, 170 * f * k, by, (dx / l) * v, 3 + f * 5, (dz / l) * v, false);
      if (!p.dead && !p.ragdoll) p.ragdollStart((dx / l) * v, 4 + f * 4, (dz / l) * v);
    }
    for (const c of g.cars) {
      if (c === skip) continue;
      const dx = c.x - x, dz = c.z - z, d = Math.hypot(dx, dz);
      if (d > R) continue;
      const f = 1 - d / R, l = d || 1, m = c.s.mass;
      c.vx += ((dx / l) * f * 13) / m;
      c.vz += ((dz / l) * f * 13) / m;
      c.yr += rand(-3, 3) * f;
      c.vy = Math.max(c.vy, (f * 9) / m);
      c.air = true;
      c.y += 0.15;
      c.damage(900 * f * k);
      if (by === g.player) c.lastHitBy = 'player';
    }
    g.city.breakNear(x, z, R * 0.55, (q) => g.smash(q, (q.x - x) * 1.2, (q.z - z) * 1.2));
    const h = g.police.heli;
    if (h && Math.hypot(h.x - x, h.y - y, h.z - z) < R) g.police.hitHeli(500);
    if (by === g.player) g.police.crime(26);
  }

  update(dt: number): void {
    const g = this.g;
    for (const r of this.rockets) {
      const v = 46 * dt, h = this.cast(r.x, r.y, r.z, r.dx, r.dy, r.dz, v, r.by, g.car);
      r.t += dt;
      r.x += r.dx * h.t;
      r.y += r.dy * h.t;
      r.z += r.dz * h.t;
      g.fx.part({ x: r.x, y: r.y, z: r.z, s0: 0.35, s1: 0.15, life: 0.08, r: 8, g: 4, b: 1.2, shape: 1, add: true });
      g.fx.part({ x: r.x - r.dx, y: r.y - r.dy, z: r.z - r.dz, vy: 0.4, s0: 0.15, s1: 0.7, life: 1.1, r: 0.8, g: 0.8, b: 0.8, a: 0.6, shape: 2 });
      g.fx.light(r.x, r.y, r.z, 10, [3, 1.6, 0.5], 1);
      if (h.t < v || r.t > 4) { r.t = 99; this.boom(r.x, r.y - 0.4, r.z, 1.05, r.by); }
    }
    this.rockets = this.rockets.filter((r) => r.t < 90);
  }
}
