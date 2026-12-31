import { CAM_YAW, NODES } from '../config';
import { PK } from '../render/effects';
import { F_BACK, F_DEAD, F_FRONT, F_SIDE, PED_VARIANTS, COP_VARIANTS, type SpriteAtlas, type SpriteBatch } from '../render/sprites';
import { Probe } from '../world/city';
import { rand } from '../util/math';
import type { Game } from '../game';

export const enum PS {
  Walk = 0,
  Wait = 1,
  Flee = 2,
  Dead = 3,
  Chase = 4,
}

export class Ped {
  active = false;
  kind = 0; // 0 civilian, 1 cop
  variant = 1;
  x = 0;
  y = 0;
  z = 0;
  dx = 0;
  dz = 1;
  hp = 30;
  state: PS = PS.Walk;
  node = 0;
  prev = -1;
  tx = 0;
  tz = 0;
  code = 0;
  waitT = 0;
  anim = 0;
  panicT = 0;
  deadT = 0;
  checkT = 0;
  shootT = 0;
  meleeT = 0;
  los = false;
  losT = 0;
  speed = 1.8;
  moving = false;
  fx = 0;
  fz = 0;
}

const CAM_RX = Math.cos(CAM_YAW);
const CAM_RZ = -Math.sin(CAM_YAW);
const CAM_UX = -Math.sin(CAM_YAW);
const CAM_UZ = -Math.cos(CAM_YAW);

/** Choose and push the billboard frame for a humanoid facing (dx,dz). */
export function pushHuman(batch: SpriteBatch, atlas: SpriteAtlas, base: number, x: number, y: number, z: number, dx: number, dz: number, moving: boolean, anim: number, tint = 0): void {
  const sx = dx * CAM_RX + dz * CAM_RZ;
  const sy = dx * CAM_UX + dz * CAM_UZ;
  let f: number;
  let flip = false;
  const a = anim & 1;
  if (moving && Math.abs(sx) > Math.abs(sy) * 0.85) {
    f = F_SIDE + a;
    flip = sx < 0;
  } else if (sy > 0.05) f = F_BACK + (moving ? a : 0);
  else f = F_FRONT + (moving ? a : 0);
  batch.add(atlas.frames[base + f], x, y, z, 1, flip, 1, 1, 1, tint);
}

export class PedManager {
  readonly list: Ped[] = [];
  private probe = new Probe();
  private maintainT = 0;
  count = 0;

  constructor(private game: Game, cap = 90) {
    for (let i = 0; i < cap; i++) this.list.push(new Ped());
  }

  private free(): Ped | null {
    for (let i = 0; i < this.list.length; i++) if (!this.list[i].active) return this.list[i];
    return null;
  }

  spawnCivilian(node: number): Ped | null {
    const p = this.free();
    if (!p) return null;
    const c = this.game.city;
    p.active = true;
    p.kind = 0;
    p.variant = 1 + Math.floor(Math.random() * (PED_VARIANTS - 1));
    p.x = c.pedX[node] + rand(-1, 1);
    p.z = c.pedZ[node] + rand(-1, 1);
    p.y = c.groundY(p.x, p.z);
    p.hp = 30;
    p.state = PS.Walk;
    p.node = node;
    p.prev = -1;
    p.speed = rand(1.5, 2.3);
    p.anim = Math.floor(Math.random() * 4);
    p.checkT = Math.random() * 0.3;
    p.moving = true;
    this.pickNext(p);
    return p;
  }

  spawnCop(x: number, z: number): Ped | null {
    const p = this.free();
    if (!p) return null;
    p.active = true;
    p.kind = 1;
    p.variant = this.game.police.stars >= 4 ? 1 : 0;
    p.x = x;
    p.z = z;
    p.y = this.game.city.groundY(x, z);
    p.hp = 60;
    p.state = PS.Chase;
    p.node = this.game.city.nearestPedNode(x, z);
    p.speed = 4.9;
    p.shootT = rand(0.4, 1.2);
    p.checkT = Math.random() * 0.3;
    p.moving = true;
    return p;
  }

  /** a driver thrown out of a carjacked car */
  spawnFleeing(x: number, z: number, fx: number, fz: number): void {
    const p = this.free();
    if (!p) return;
    p.active = true;
    p.kind = 0;
    p.variant = 1 + Math.floor(Math.random() * (PED_VARIANTS - 1));
    p.x = x;
    p.z = z;
    p.y = this.game.city.groundY(x, z);
    p.hp = 30;
    p.node = this.game.city.nearestPedNode(x, z);
    this.flee(p, fx, fz, 4);
  }

  private pickNext(p: Ped): void {
    const c = this.game.city;
    const adj = c.pedAdj[p.node];
    if (adj.length === 0) {
      p.active = false;
      return;
    }
    let n = adj.length / 2;
    let k = Math.floor(Math.random() * n) * 2;
    if (n > 1 && adj[k] === p.prev) k = ((k / 2 + 1) % n) * 2;
    const to = adj[k];
    p.code = adj[k + 1];
    p.prev = p.node;
    p.node = to;
    p.tx = c.pedX[to] + (p.code === 0 ? rand(-0.7, 0.7) : 0);
    p.tz = c.pedZ[to] + (p.code === 0 ? rand(-0.7, 0.7) : 0);
    n = 0;
    if (p.code !== 0) {
      p.state = PS.Wait;
      p.waitT = 0;
    } else p.state = PS.Walk;
  }

  flee(p: Ped, fromX: number, fromZ: number, secs: number): void {
    if (p.state === PS.Dead) return;
    let dx = p.x - fromX;
    let dz = p.z - fromZ;
    const d = Math.hypot(dx, dz) || 1;
    dx /= d;
    dz /= d;
    p.fx = dx;
    p.fz = dz;
    p.state = PS.Flee;
    p.panicT = secs + Math.random() * 1.5;
  }

  scare(x: number, z: number, r: number): void {
    const r2 = r * r;
    for (let i = 0; i < this.list.length; i++) {
      const p = this.list[i];
      if (!p.active || p.kind !== 0 || p.state === PS.Dead) continue;
      if ((p.x - x) ** 2 + (p.z - z) ** 2 < r2) this.flee(p, x, z, 3.5);
    }
  }

  hurt(p: Ped, dmg: number, byPlayer: boolean, fromX: number, fromZ: number): void {
    if (p.state === PS.Dead) return;
    p.hp -= dmg;
    const g = this.game;
    g.particles.burst(PK.Blood, 4, p.x, p.y + 1.2, p.z, 2.5, 3, 0.7, 0.2, 0.12, 0xb01030);
    if (p.hp <= 0) this.kill(p, byPlayer);
    else if (p.kind === 0) this.flee(p, fromX, fromZ, 4);
    if (byPlayer) g.police.crime(p.kind === 1 ? 0.5 : 0.25, p.x, p.z);
  }

  kill(p: Ped, byPlayer: boolean): void {
    if (p.state === PS.Dead) return;
    const g = this.game;
    p.state = PS.Dead;
    p.deadT = 16;
    p.moving = false;
    g.particles.burst(PK.Blood, 10, p.x, p.y + 1, p.z, 3.5, 4.5, 0.8, 0.22, 0.14, 0xa01028);
    if (byPlayer) {
      if (p.kind === 1) g.police.crime(1.0, p.x, p.z);
      else {
        g.police.crime(0.4, p.x, p.z);
        g.pickups.drop(p.x, p.z, Math.floor(rand(8, 45)) * g.comboMul());
      }
    }
    this.scare(p.x, p.z, 14);
  }

  update(dt: number): void {
    const g = this.game;
    const city = g.city;
    const pol = g.police;
    this.maintainT -= dt;
    if (this.maintainT <= 0) {
      this.maintainT = 0.5;
      this.maintain();
    }
    let n = 0;
    for (let i = 0; i < this.list.length; i++) {
      const p = this.list[i];
      if (!p.active) continue;
      n++;
      p.anim += 0; // keep numeric
      if (p.state === PS.Dead) {
        p.deadT -= dt;
        if (p.deadT <= 0) p.active = false;
        continue;
      }
      // cops follow the heat
      if (p.kind === 1) {
        if (pol.stars > 0 && p.state !== PS.Chase) p.state = PS.Chase;
        else if (pol.stars === 0 && p.state === PS.Chase) {
          p.state = PS.Walk;
          p.node = city.nearestPedNode(p.x, p.z);
          p.prev = -1;
          p.speed = 2;
          this.pickNext(p);
        }
      }
      let mvx = 0;
      let mvz = 0;
      let spd = 0;
      switch (p.state) {
        case PS.Walk: {
          const dx = p.tx - p.x;
          const dz = p.tz - p.z;
          const d = Math.hypot(dx, dz);
          if (d < 0.5) this.pickNext(p);
          else {
            mvx = dx / d;
            mvz = dz / d;
            spd = p.speed;
          }
          break;
        }
        case PS.Wait: {
          p.waitT += dt;
          const nodeI = Math.floor(p.node / 4 / NODES);
          const nodeJ = Math.floor(p.node / 4) % NODES;
          // cross when cars on the crossed road have a red light
          const axis = p.code === 1 ? 0 : 1;
          const st = city.light(nodeI, nodeJ, axis, g.time);
          if (st === 2 || p.waitT > 16) p.state = PS.Walk;
          break;
        }
        case PS.Flee: {
          p.panicT -= dt;
          mvx = p.fx;
          mvz = p.fz;
          spd = 5.4;
          if (p.panicT <= 0) {
            p.state = PS.Walk;
            p.node = city.nearestPedNode(p.x, p.z);
            p.prev = -1;
            this.pickNext(p);
          }
          break;
        }
        case PS.Chase: {
          const tx = pol.lastX;
          const tz = pol.lastZ;
          const dx = tx - p.x;
          const dz = tz - p.z;
          const d = Math.hypot(dx, dz) || 1;
          p.losT -= dt;
          if (p.losT <= 0) {
            p.losT = 0.3;
            p.los = d < 55 && !city.rayBlocked(p.x, p.z, g.px, g.pz);
            if (p.los) pol.sighted(g.px, g.pz);
          }
          const armed = pol.stars >= 2;
          const hold = armed ? (p.los ? 11 : 1.2) : 1.2;
          if (d > hold) {
            mvx = dx / d;
            mvz = dz / d;
            spd = p.speed;
          } else {
            p.dx = dx / d;
            p.dz = dz / d;
          }
          p.shootT -= dt;
          p.meleeT -= dt;
          if (armed && p.los && d < 26 && p.shootT <= 0) {
            p.shootT = rand(0.7, 1.5) * (pol.stars >= 4 ? 0.65 : 1);
            const a = Math.atan2(g.px - p.x, g.pz - p.z) + rand(-0.12, 0.12);
            g.bullets.fire(1, p.x, p.y + 1.1, p.z, Math.sin(a), Math.cos(a), 36, 7);
            g.muzzleFlash(p.x + Math.sin(a) * 0.8, p.y + 1.2, p.z + Math.cos(a) * 0.8, Math.sin(a), Math.cos(a));
          }
          if (d < 1.6 && p.meleeT <= 0 && g.player.onFoot) {
            p.meleeT = 0.75;
            g.hurtPlayer(pol.stars >= 2 ? 4 : 7);
          }
          break;
        }
        default:
          break;
      }
      p.moving = spd > 0;
      if (p.moving) {
        p.x += mvx * spd * dt;
        p.z += mvz * spd * dt;
        p.dx = mvx;
        p.dz = mvz;
        p.anim += dt * (spd > 3 ? 9 : 5);
      }
      // static collisions
      const pr = this.probe;
      pr.x = p.x;
      pr.z = p.z;
      pr.r = 0.45;
      pr.y = p.y + 0.3;
      city.collide(pr);
      if (pr.hit) {
        p.x = pr.x;
        p.z = pr.z;
        if (p.state === PS.Flee) {
          // slide along the obstacle
          const dot = p.fx * pr.nx + p.fz * pr.nz;
          p.fx -= pr.nx * dot;
          p.fz -= pr.nz * dot;
          if (Math.abs(p.fx) + Math.abs(p.fz) < 0.2) {
            p.fx = pr.nx;
            p.fz = pr.nz;
          }
        }
      }
      p.y = city.groundY(p.x, p.z);
      this.vehicleChecks(p, dt);
    }
    this.count = n;
  }

  private vehicleChecks(p: Ped, dt: number): void {
    const g = this.game;
    const vs = g.vehicles.list;
    p.checkT -= dt;
    const doThreat = p.checkT <= 0 && p.kind === 0;
    if (doThreat) p.checkT = 0.2;
    for (let i = 0; i < vs.length; i++) {
      const v = vs[i];
      if (!v.active) continue;
      const rx = p.x - v.x;
      const rz = p.z - v.z;
      const far = v.t.len * 0.5 + 6;
      if (rx * rx + rz * rz > far * far) continue;
      const sy = Math.sin(v.yaw);
      const cy = Math.cos(v.yaw);
      const sp = Math.abs(v.vF);
      const ahead = rx * sy + rz * cy;
      const lat = rx * cy - rz * sy;
      if (doThreat && sp > 6 && ahead > -1 && ahead < 5 + sp * 0.5 && Math.abs(lat) < 3) {
        // dive sideways out of the car's path
        const side = lat >= 0 ? 1 : -1;
        p.fx = cy * side;
        p.fz = -sy * side;
        p.state = PS.Flee;
        p.panicT = 2.5;
      }
      if (sp > 3.5 && !v.wreck && Math.abs(ahead) < v.t.len * 0.5 + 0.5 && Math.abs(lat) < v.t.wid * 0.5 + 0.55 && Math.abs(v.y - p.y) < 1.5) {
        const byPlayer = v === g.playerVeh;
        g.particles.burst(PK.Blood, 6, p.x, p.y + 1, p.z, 3, 3, 0.6, 0.22, 0.12, 0xb01030);
        p.hp = 0;
        this.kill(p, byPlayer);
        if (byPlayer) g.shake(0.25);
        break;
      }
    }
  }

  private maintain(): void {
    const g = this.game;
    const c = g.city;
    let civ = 0;
    for (let i = 0; i < this.list.length; i++) {
      const p = this.list[i];
      if (!p.active) continue;
      const d2 = (p.x - g.px) ** 2 + (p.z - g.pz) ** 2;
      if (p.kind === 0 && p.state !== PS.Dead) {
        civ++;
        if (d2 > 140 * 140) p.active = false;
      } else if (p.kind === 1 && g.police.stars === 0 && d2 > 70 * 70) p.active = false;
    }
    const want = Math.round(56 * g.density);
    for (let k = 0; k < 3 && civ < want; k++) {
      const node = Math.floor(Math.random() * c.pedNodeCount);
      if (!c.pedOk[node]) continue;
      const d = Math.hypot(c.pedX[node] - g.px, c.pedZ[node] - g.pz);
      if (d < 32 || d > 120) continue;
      if (this.spawnCivilian(node)) civ++;
    }
  }

  populate(): void {
    const g = this.game;
    const c = g.city;
    let n = 0;
    for (let tries = 0; tries < 400 && n < Math.round(52 * g.density); tries++) {
      const node = Math.floor(Math.random() * c.pedNodeCount);
      if (!c.pedOk[node]) continue;
      if (Math.hypot(c.pedX[node] - g.px, c.pedZ[node] - g.pz) < 14) continue;
      if (this.spawnCivilian(node)) n++;
    }
  }

  render(batch: SpriteBatch, atlas: SpriteAtlas): void {
    const g = this.game;
    // story contacts stand in front of their buildings, facing the street, with a little idle sway
    const cs = g.missions.contacts;
    for (let i = 0; i < cs.length; i++) {
      const c = cs[i];
      if (Math.abs(c.hub.x - g.px) > 90 || Math.abs(c.hub.z - g.pz) > 90) continue;
      const toP = Math.atan2(g.px - c.hub.x, g.pz - c.hub.z);
      const near = Math.hypot(g.px - c.hub.x, g.pz - c.hub.z) < 7;
      const dx = near ? Math.sin(toP) : 0;
      const dz = near ? Math.cos(toP) : c.faceZ;
      const y = g.city.groundY(c.hub.x, c.hub.z);
      pushHuman(batch, atlas, atlas.humanBase(c.variant), c.hub.x, y, c.hub.z, dx, dz, false, 0);
      g.shadows.add(c.hub.x, y + 0.04, c.hub.z, 0.8, 0.8, 1.9, 0);
    }
    for (let i = 0; i < this.list.length; i++) {
      const p = this.list[i];
      if (!p.active) continue;
      const base = p.kind === 1 ? atlas.copBase(p.variant % COP_VARIANTS) : atlas.humanBase(p.variant);
      if (p.state === PS.Dead) {
        batch.add(atlas.frames[base + F_DEAD], p.x, p.y + 0.05, p.z, 1, false);
        continue;
      }
      pushHuman(batch, atlas, base, p.x, p.y, p.z, p.dx, p.dz, p.moving, Math.floor(p.anim));
      g.shadows.add(p.x, p.y + 0.04, p.z, 0.8, 0.8, 1.9, 0);
    }
  }
}
