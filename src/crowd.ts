import type { Car } from './cars';
import { GUNS } from './combat';
import type { Game } from './game';
import { Human, gangLook, randomLook, type GunId } from './people';
import { coast } from './roads';
import { clamp, pick, rand } from './util';

/** pedestrians, gang members and the shooting brain that gangs, cops and allies share */
export class Crowd {
  density = 30;
  private t = 0;
  constructor(private g: Game) {}

  add(h: Human): Human {
    this.g.ppl.push(h);
    return h;
  }
  gang(x: number, z: number, color: number, gun: GunId, tag = 'gang'): Human {
    const h = this.add(new Human(x, z, rand(0, 6), gangLook(color), 'gang', this.g.city));
    h.gun = gun;
    h.hp = 90;
    h.state = 'guard';
    h.tag = tag;
    h.acc = 0.5;
    h.cash = rand(20, 120) | 0;
    return h;
  }
  /** the driver leaves the car: thrown out, or bailing on their own */
  driverOut(c: Car, forced: boolean): Human {
    const g = this.g, s = Math.sin(c.yaw), k = Math.cos(c.yaw);
    c.occupied = false;
    c.mode = 'idle';
    c.throttle = 0;
    c.horn = 0;
    c.brake = 0.4;
    const h = this.add(new Human(c.x + k * (c.s.w + 0.6), c.z - s * (c.s.w + 0.6), c.yaw, randomLook(), 'civ', g.city));
    h.y = g.city.groundY(h.x, h.z, c.y + 0.5);
    h.state = 'flee';
    h.st = 12;
    h.tx = c.x;
    h.tz = c.z;
    if (forced) {
      h.ragdollStart(k * 3 + c.vx * 0.5, 2, -s * 3 + c.vz * 0.5);
      // some drivers want it back
      if (Math.random() < 0.3) h.state = 'brawl';
    }
    return h;
  }
  struck(h: Human, by: Human | null): void {
    if (h.role === 'civ' && !h.dead) {
      if (Math.random() < 0.5) this.g.audio.scream(h.x, h.z);
      h.state = by === this.g.player && Math.random() < 0.18 ? 'brawl' : 'flee';
      h.st = 14;
      if (by) { h.tx = by.x; h.tz = by.z; }
    }
    // hurting one gang member wakes the rest
    if (h.role === 'gang' && by === this.g.player) for (const p of this.g.ppl) if (p.role === 'gang' && Math.hypot(p.x - h.x, p.z - h.z) < 45) p.state = 'fight';
  }

  private spawnCiv(near: boolean): void {
    const g = this.g, f = g.focus, N = g.city.net;
    for (let n = 0; n < 14; n++) {
      const beach = f.x - coast(f.z) > 150 && Math.random() < 0.4, e = pick(N.edges), side = Math.random() < 0.5 ? 1 : -1, s = rand(e.ta, e.len - e.tb);
      let x: number, z: number;
      if (beach) { z = f.z + rand(-80, 80); x = rand(222, 230) + coast(z); } else {
        if (e.fast) continue;
        const p = N.at(e, s), o = side * (e.hw + 2.2);
        x = p.x - p.tz * o; z = p.z + p.tx * o;
      }
      const d = Math.hypot(x - f.x, z - f.z);
      if (Math.abs(z) > 325 || d > 85 || d < (near ? 8 : 26) || (!near && d < 60 && g.inView(x, 1, z, 1))) continue;
      const p = this.add(new Human(x, z, rand(0, 6), randomLook(), 'civ', g.city));
      p.blockI = beach ? -1 : e.id;
      p.blockJ = Math.random() < 0.5 ? 1 : -1;
      p.side = side;
      this.nextCorner(p);
      if (Math.random() < 0.12) { p.state = 'phone'; p.st = rand(6, 16); }
      return;
    }
  }
  /** next point along the pavement. blockI = street, blockJ = direction along it, side = which pavement */
  private nextCorner(h: Human): void {
    if (h.blockI < 0) { h.tz = clamp(h.z + (Math.random() < 0.5 ? -1 : 1) * rand(25, 70), -290, 295); h.tx = rand(222, 230) + coast(h.tz); return; }
    const N = this.g.city.net;
    let e = N.edges[h.blockI], s = N.on(e, h.x, h.z) + h.blockJ * rand(9, 16);
    if (s < e.ta || s > e.len - e.tb) {
      // round the corner on the same pavement, or now and then over the crossing
      const node = N.nodes[h.blockJ > 0 ? e.b : e.a], i = node.out.findIndex((o) => o.e === e.id && o.end === (h.blockJ > 0 ? 1 : 0)), right = h.side * h.blockJ;
      if (Math.random() < 0.25) { h.side = -h.side; h.blockJ = -h.blockJ; s = h.blockJ > 0 ? e.ta + 2 : e.len - e.tb - 2; } else {
        let o = node.out[i];
        for (let k = 1; k <= node.out.length; k++) { o = node.out[(i + right * k + node.out.length * 9) % node.out.length]; if (!N.edges[o.e].fast) break; }
        e = N.edges[o.e];
        h.blockI = e.id;
        h.blockJ = o.end ? -1 : 1;
        h.side = right * h.blockJ;
        s = o.end ? e.len - e.tb - 1.5 : e.ta + 1.5;
      }
    }
    const p = N.at(e, clamp(s, 0, e.len)), o = h.side * (e.hw + 2.1 + h.off * 0.7);
    h.tx = p.x - p.tz * o;
    h.tz = p.z + p.tx * o;
  }

  walk(h: Human, dt: number, tx: number, tz: number, v: number): number {
    const dx = tx - h.x, dz = tz - h.z, d = Math.hypot(dx, dz) || 1, col = this.g.city.col;
    let a = Math.atan2(dx, dz);
    // feel for walls and slide along whichever side is open
    const free = (q: number): boolean => { const l = Math.min(d, 1 + v * 0.5); return col.ray(h.x, h.y + 0.7, h.z, Math.sin(q), 0, Math.cos(q), l) >= l; };
    if (!free(a)) for (const k of [0.6, 1.2, 1.7]) { if (free(a + k * h.ccw)) { a += k * h.ccw; break; } if (free(a - k * h.ccw)) { a -= k * h.ccw; break; } }
    h.face(a, dt, 8);
    const px = h.x, pz = h.z;
    h.move(dt, Math.sin(h.yaw) * v, Math.cos(h.yaw) * v, this.g.city);
    // sliding on a wall: sidestep for a moment
    if (Math.hypot(h.x - px, h.z - pz) < v * dt * 0.25) { h.path += dt; if (h.path > 0.5) { h.path = 0; h.yaw += h.strafe * 1.5; h.strafe *= -1; h.cd = Math.max(h.cd, 0.3); } } else h.path = 0;
    return d;
  }

  /** close in, strafe, and shoot in bursts */
  fight(h: Human, t: Human, dt: number, dmgK: number): void {
    const g = this.g, gun = GUNS[h.gun], dx = t.x - h.x, dz = t.z - h.z, d = Math.hypot(dx, dz);
    h.cd -= dt;
    h.st -= dt;
    h.acc = clamp(h.acc + dt * 0.12, 0.2, 1);
    if (h.see <= 0) {
      const [cx, cy, cz] = [h.x, h.y + 1.45, h.z];
      h.path = g.city.col.clear(cx, cy, cz, t.x, t.y + 1.2, t.z) ? 0 : 1;
      h.see = 0.25;
    }
    h.see -= dt;
    const los = h.path === 0 || d < 3;
    if (!gun.pellets) {
      h.aim = d < 4;
      if (d > 1.3) { h.see = Math.max(h.see, 0); this.walk(h, dt, t.x, t.z, 5.6 * h.speedK); } else {
        h.face(Math.atan2(dx, dz), dt, 14);
        h.move(dt, 0, 0, g.city);
        if (h.cd < 0) { h.cd = rand(0.6, 1.1); g.combat.melee(h, gun); }
      }
      return;
    }
    const want = h.gun === 'shotgun' ? 8 : 15;
    if (!los || d > 48) { h.aim = false; this.walk(h, dt, t.x, t.z, 5.2 * h.speedK); h.path = 1; return; }
    h.aim = true;
    h.face(Math.atan2(dx, dz), dt, 9);
    h.aimPitch += (Math.atan2(t.y + 1.15 - (h.y + 1.45), d) - h.aimPitch) * Math.min(1, dt * 10);
    if (h.st < 0) { h.st = rand(0.8, 2.2); h.strafe = pick([-1, 0, 0, 1]); }
    const k = clamp((d - want) * 0.25, -1, 1) * 2.4, s = h.strafe * 1.9, sn = dx / d, cs = dz / d;
    h.move(dt, sn * k - cs * s, cs * k + sn * s, g.city);
    if (h.cd < 0) {
      // bursts with a pause; accuracy improves the longer they have a bead on you
      h.corner = (h.corner + 1) % (h.gun === 'pistol' ? 3 : h.gun === 'shotgun' ? 1 : 6) || 0;
      h.cd = h.corner === 0 ? rand(0.7, 1.6) : gun.rate * 1.25;
      const [ox, oy, oz] = h.hand(), ty = t.y + (t.cower > 0.5 ? 0.6 : 1.1), ex = t.x - ox, ey = ty - oy, ez = t.z - oz, l = Math.hypot(ex, ey, ez), run = t.gait * 0.006 + (t === g.player && g.car ? g.car.speed * 0.003 : 0);
      const e = 0.045 * (1.35 - h.acc) + run;
      g.combat.fire(h, gun, ox + (ex / l) * 0.4, oy + 0.06, oz + (ez / l) * 0.4, ex / l + rand(-e, e), ey / l + rand(-e, e) * 0.6, ez / l + rand(-e, e), 1, dmgK);
    }
  }

  update(dt: number): void {
    const g = this.g, f = g.focus, P = g.player;
    this.t -= dt;
    let civ = 0;
    for (const p of g.ppl) if (p.role === 'civ' && !p.dead) civ++;
    const night = g.sky.hour < 6 ? 0.55 : 1, want = this.density * night * (g.sky.rain > 0.5 ? 0.6 : 1);
    if (g.fresh) for (let i = civ; i < want; i++) this.spawnCiv(true);
    else if (this.t < 0 && civ < want) { this.t = 0.15; this.spawnCiv(false); }
    for (const n of g.combat.noise) for (const h of g.ppl) {
      if (h.dead || h === n.by || h.role !== 'civ' || h.state === 'brawl' || Math.hypot(h.x - n.x, h.z - n.z) > n.r) continue;
      if (h.state !== 'flee' && Math.random() < 0.3) g.audio.scream(h.x, h.z);
      h.cower = Math.random() < 0.15 ? 1 : h.cower;
      h.state = 'flee';
      h.st = rand(7, 14);
      h.tx = n.x;
      h.tz = n.z;
    }
    g.combat.noise.length = 0;

    for (const h of g.ppl) {
      if (h === P) continue;
      const d = Math.hypot(h.x - f.x, h.z - f.z);
      if (h.ragdoll) {
        h.ragdollStep(dt, g.city);
        if (h.dead) { h.st += dt; if (d > 60 ? h.st > 6 : h.st > 45) h.gone = true; if (h.st > 0.6 && h.st - dt <= 0.6) { const c = h.chest(); g.fx.decal(c[0], h.y, c[2], 0.5, 0.42, rand(0, 6), [0.26, 0.006, 0.012], 0.85); } } else if (h.rest > 0.4 || h.ragT > 4) h.stand();
        continue;
      }
      if (h.hidden) continue;
      if (h.role === 'civ') {
        if (d > 105) { h.gone = true; continue; }
        this.civ(h, dt);
      } else if (h.role === 'gang') {
        if (h.state === 'guard') {
          h.aim = false;
          h.move(dt, 0, 0, g.city);
          if (d < 24 && !P.dead && h.tag !== 'calm' && g.missions.hostile && g.city.col.clear(h.x, h.y + 1.5, h.z, P.x, P.y + 1.3, P.z)) for (const q of g.ppl) if (q.role === 'gang' && Math.hypot(q.x - h.x, q.z - h.z) < 30) q.state = 'fight';
        } else if (P.dead) h.state = 'guard';
        else this.fight(h, this.foe(h) ?? P, dt, 0.3);
        if (!g.missions.active && d > 130) h.gone = true;
      } else if (h.role === 'ally') {
        const e = g.ppl.filter((q) => q.role === 'gang' && !q.dead && q.state === 'fight').sort((a, b) => Math.hypot(a.x - h.x, a.z - h.z) - Math.hypot(b.x - h.x, b.z - h.z))[0];
        if (e) this.fight(h, e, dt, 0.5);
        else { h.aim = false; const q = Math.hypot(P.x - h.x, P.z - h.z); if (q > 3.2) this.walk(h, dt, P.x, P.z, q > 8 ? 6 : 3); else h.move(dt, 0, 0, g.city); }
      } else if (h.role === 'contact') { h.move(dt, 0, 0, g.city); if (d < 14) h.face(Math.atan2(P.x - h.x, P.z - h.z), dt, 4); }
      h.pose(dt);
    }
  }
  private foe(h: Human): Human | null {
    let b: Human | null = null, m = Math.hypot(this.g.player.x - h.x, this.g.player.z - h.z);
    for (const q of this.g.ppl) if (q.role === 'ally' && !q.dead) { const d = Math.hypot(q.x - h.x, q.z - h.z); if (d < m) { m = d; b = q; } }
    return b;
  }
  private civ(h: Human, dt: number): void {
    const g = this.g;
    h.phone = h.state === 'phone' ? 1 : 0;
    if (h.state === 'flee') {
      h.st -= dt;
      if (h.st < 0) { h.state = 'walk'; h.cower = 0; this.nextCorner(h); return; }
      if (h.cower > 0.5) { h.move(dt, 0, 0, g.city); return; }
      const dx = h.x - h.tx, dz = h.z - h.tz, l = Math.hypot(dx, dz) || 1;
      h.handsUp = l < 7 && h.id % 3 === 0 ? 1 : 0;
      this.walk(h, dt, h.x + (dx / l) * 9 + Math.sin(h.id) * 3, h.z + (dz / l) * 9 + Math.cos(h.id) * 3, 5.9 * h.speedK);
      return;
    }
    h.handsUp = 0;
    if (h.state === 'brawl') {
      h.st -= dt;
      if (h.st < -18 || g.player.dead || g.car) { h.state = 'walk'; h.aim = false; this.nextCorner(h); return; }
      const st = h.st;
      this.fight(h, g.player, dt, 1);
      h.st = st;
      return;
    }
    if (h.state === 'phone') { h.st -= dt; h.move(dt, 0, 0, g.city); if (h.st < 0) h.state = 'walk'; return; }
    // stop short of moving cars
    for (const c of g.cars) {
      if (c.speed < 3) continue;
      const dx = h.x - c.x, dz = h.z - c.z, f = (dx * c.vx + dz * c.vz) / c.speed, s = Math.abs(dx * c.vz - dz * c.vx) / c.speed;
      if (f > 0 && f < c.speed * 1.3 && s < 2.6) {
        if (s < 1.9 && f < c.speed * 0.75 && c.speed > 9) { const q = Math.sign(dx * c.vz - dz * c.vx) || 1; h.move(dt, (c.vz / c.speed) * q * 6.5, (-c.vx / c.speed) * q * 6.5, g.city, 20); h.face(Math.atan2(h.vx, h.vz), dt); return; }
        h.move(dt, 0, 0, g.city);
        return;
      }
    }
    if (this.walk(h, dt, h.tx, h.tz, 1.45 * h.speedK * (g.sky.rain > 0.5 ? 2 : 1)) < 1) this.nextCorner(h);
  }
}
