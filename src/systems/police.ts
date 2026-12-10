import { Drv, type Vehicle } from '../entities/vehicle';
import { PK } from '../render/effects';
import { clamp, rand } from '../util/math';
import type { Game } from '../game';

const CAR_COUNT = [0, 1, 2, 3, 4, 6];
const FOOT_COUNT = [0, 1, 2, 3, 4, 6];

/** Wanted level: crimes add heat, police chase the last known position, hiding bleeds heat off. */
export class PoliceManager {
  heat = 0;
  stars = 0;
  lastX = 0;
  lastZ = 0;
  hiddenT = 0;
  searching = false;
  private spawnT = 0;
  private sightT = 0;
  private sightedFlag = false;

  constructor(private game: Game) {}

  reset(): void {
    this.heat = 0;
    this.stars = 0;
    this.hiddenT = 0;
    this.searching = false;
    for (const p of this.game.peds.list) if (p.active && p.kind === 1) p.active = false;
    for (const v of this.game.vehicles.list) if (v.active && v.drv === Drv.Police) v.drv = Drv.Ai;
  }

  crime(amount: number, x: number, z: number): void {
    const g = this.game;
    const before = this.stars;
    this.heat = clamp(this.heat + amount, 0, 5);
    this.stars = this.heat <= 0.001 ? 0 : Math.min(5, Math.ceil(this.heat - 0.001));
    this.lastX = g.px;
    this.lastZ = g.pz;
    this.hiddenT = 0;
    void x;
    void z;
    if (this.stars > before) g.toast(this.stars === 1 ? 'WANTED!' : `WANTED LEVEL ${this.stars}`);
  }

  /** a cop has eyes on the player */
  sighted(x: number, z: number): void {
    this.lastX = x;
    this.lastZ = z;
    this.hiddenT = 0;
    this.sightedFlag = true;
  }

  deploy(v: Vehicle): void {
    const sy = Math.sin(v.yaw);
    const cy = Math.cos(v.yaw);
    const n = this.stars >= 3 ? 2 : 1;
    for (let i = 0; i < n; i++) this.game.peds.spawnCop(v.x + cy * 2.2 * (i ? -1 : 1), v.z - sy * 2.2 * (i ? -1 : 1));
  }

  update(dt: number): void {
    const g = this.game;
    if (this.stars === 0) {
      this.searching = false;
      this.sightedFlag = false;
      return;
    }
    // cars look for the player on a timer (officers do their own check)
    this.sightT -= dt;
    if (this.sightT <= 0) {
      this.sightT = 0.3;
      const vs = g.vehicles.list;
      for (let i = 0; i < vs.length; i++) {
        const v = vs[i];
        if (!v.active || v.drv !== Drv.Police || v.wreck) continue;
        const d = Math.hypot(v.x - g.px, v.z - g.pz);
        if (d < 50 && !g.city.rayBlocked(v.x, v.z, g.px, g.pz)) this.sighted(g.px, g.pz);
      }
    }
    if (this.sightedFlag) {
      this.sightedFlag = false;
      this.hiddenT = 0;
      this.searching = false;
    } else {
      this.hiddenT += dt;
      this.searching = this.hiddenT > 1.5;
      if (this.hiddenT > 5) {
        this.heat -= dt * 0.1;
        if (this.heat <= 0) {
          this.heat = 0;
          this.stars = 0;
          this.searching = false;
          g.toast('WANTED LEVEL LOST');
          for (const v of g.vehicles.list) if (v.active && v.drv === Drv.Police) v.drv = Drv.Ai;
          return;
        }
        this.stars = Math.min(5, Math.ceil(this.heat - 0.001));
      }
    }
    // reinforcements
    this.spawnT -= dt;
    if (this.spawnT <= 0) {
      this.spawnT = 1.8;
      let cars = 0;
      for (const v of g.vehicles.list) if (v.active && v.drv === Drv.Police && !v.wreck) cars++;
      if (cars < CAR_COUNT[this.stars]) {
        const v = g.vehicles.spawnTraffic(65, 130, true);
        if (v) v.cruise = 20;
      }
      let cops = 0;
      for (const p of g.peds.list) if (p.active && p.kind === 1 && p.state !== 3) cops++;
      if (g.player.onFoot && cops < FOOT_COUNT[this.stars] && this.stars >= 1) {
        const c = g.city;
        for (let t = 0; t < 8; t++) {
          const n = Math.floor(rand(0, c.pedNodeCount));
          if (!c.pedOk[n]) continue;
          const d = Math.hypot(c.pedX[n] - g.px, c.pedZ[n] - g.pz);
          if (d < 36 || d > 80) continue;
          g.peds.spawnCop(c.pedX[n], c.pedZ[n]);
          break;
        }
      }
    }
    // police cars shoot at 3+ stars when close with a clear line
    if (this.stars >= 3) {
      for (const v of g.vehicles.list) {
        if (!v.active || v.drv !== Drv.Police || v.wreck) continue;
        v.flip -= dt;
        if (v.flip > 0) continue;
        const d = Math.hypot(v.x - g.px, v.z - g.pz);
        if (d < 24 && d > 4 && !g.city.rayBlocked(v.x, v.z, g.px, g.pz)) {
          v.flip = rand(0.8, 1.6);
          const a = Math.atan2(g.px - v.x, g.pz - v.z) + rand(-0.14, 0.14);
          g.bullets.fire(1, v.x, v.y + 1.1, v.z, Math.sin(a), Math.cos(a), 36, 6);
          g.particles.burst(PK.Spark, 2, v.x + Math.sin(a) * 1.5, v.y + 1.2, v.z + Math.cos(a) * 1.5, 2, 1, 0.12, 0.25, 0.05, 0xfff0a0);
        }
      }
    }
  }
}
