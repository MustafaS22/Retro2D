import * as THREE from 'three';
import { LANE_OFF, NODES, P } from '../config';
import { linked } from '../world/layout';
import { Drv, Vehicle } from '../entities/vehicle';
import { VT, VTYPES, buildVehicleGeometry, buildWheelGeometry } from '../entities/vehicleModels';
import { PK } from '../render/effects';
import { makeWorldMaterial } from '../render/materials';
import { Probe } from '../world/city';
import { clamp, rand, wrapPi } from '../util/math';
import type { Game } from '../game';

export const MAX_VEH = 96;
const DIX = [1, -1, 0, 0];
const DIZ = [0, 0, 1, -1];
const PAINTS = [0xd8453a, 0x3a7ad8, 0xe8e8f0, 0x2a2a38, 0x2fa86a, 0xe0b030, 0x8a4ad0, 0xe07a2a, 0x7a8aa0, 0xd84a9a];

function hexR(h: number): number {
  return ((h >> 16) & 255) / 255;
}
function hexG(h: number): number {
  return ((h >> 8) & 255) / 255;
}
function hexB(h: number): number {
  return (h & 255) / 255;
}

export class VehicleManager {
  readonly list: Vehicle[] = [];
  readonly group = new THREE.Group();
  private bodies: THREE.InstancedMesh[] = [];
  private bodyCount: number[] = [];
  private wheels: THREE.InstancedMesh;
  private probe = new Probe();
  private maintainT = 0;
  // scratch (no per-frame allocation)
  private e = new THREE.Euler();
  private q = new THREE.Quaternion();
  private qw = new THREE.Quaternion();
  private ew = new THREE.Euler();
  private pos = new THREE.Vector3();
  private scl = new THREE.Vector3(1, 1, 1);
  private one = new THREE.Vector3(1, 1, 1);
  private mB = new THREE.Matrix4();
  private mL = new THREE.Matrix4();
  private mW = new THREE.Matrix4();

  constructor(private game: Game) {
    for (let i = 0; i < MAX_VEH; i++) {
      const v = new Vehicle();
      v.id = i;
      this.list.push(v);
    }
    const mat = makeWorldMaterial(false);
    for (let t = 0; t < VTYPES.length; t++) {
      const m = new THREE.InstancedMesh(buildVehicleGeometry(t as VT), mat, MAX_VEH);
      m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(MAX_VEH * 3), 3);
      m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      m.instanceColor.setUsage(THREE.DynamicDrawUsage);
      m.frustumCulled = false;
      m.count = 0;
      this.bodies.push(m);
      this.bodyCount.push(0);
      this.group.add(m);
    }
    this.wheels = new THREE.InstancedMesh(buildWheelGeometry(), mat, MAX_VEH * 4);
    this.wheels.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(MAX_VEH * 4 * 3).fill(1), 3);
    this.wheels.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.wheels.frustumCulled = false;
    this.wheels.count = 0;
    this.group.add(this.wheels);
  }

  // ------------------------------------------------------------------ spawn
  private free(): Vehicle | null {
    for (let i = 0; i < MAX_VEH; i++) if (!this.list[i].active) return this.list[i];
    // pool exhausted: recycle the farthest off-screen vehicle (never the player's car or a mission target)
    const g = this.game;
    let best: Vehicle | null = null;
    let bd = 70 * 70;
    for (let i = 0; i < MAX_VEH; i++) {
      const v = this.list[i];
      if (v === g.playerVeh || v.isTarget) continue;
      const d = (v.x - g.px) ** 2 + (v.z - g.pz) ** 2;
      if (d > bd) {
        bd = d;
        best = v;
      }
    }
    return best;
  }

  spawn(type: number, x: number, z: number, yaw: number, paint: number = -1): Vehicle | null {
    const v = this.free();
    if (!v) return null;
    v.reset(type, x, z, yaw, this.game.city.groundY(x, z));
    const c = paint >= 0 ? paint : PAINTS[Math.floor(Math.random() * PAINTS.length)];
    v.cr = hexR(c);
    v.cg = hexG(c);
    v.cb = hexB(c);
    if (type === VT.Bus) {
      v.cr = 0.96;
      v.cg = 0.96;
      v.cb = 0.98;
    }
    if (type === VT.Garbage) {
      v.cr = 1;
      v.cg = 1;
      v.cb = 1;
    }
    if (type === VT.Taxi) {
      v.cr = 1;
      v.cg = 0.82;
      v.cb = 0.15;
    }
    if (type === VT.Police) {
      v.cr = 1;
      v.cg = 1;
      v.cb = 1;
    }
    return v;
  }

  /** place a car on the lane of edge (fi,fj)->(ti,tj) at distance s from the start node */
  placeOnLane(v: Vehicle, fi: number, fj: number, ti: number, tj: number, s: number): void {
    const dx = Math.sign(ti - fi);
    const dz = Math.sign(tj - fj);
    v.fi = fi;
    v.fj = fj;
    v.ti = ti;
    v.tj = tj;
    v.hasNext = false;
    v.x = fi * P + dx * s - dz * LANE_OFF;
    v.z = fj * P + dz * s + dx * LANE_OFF;
    v.yaw = Math.atan2(dx, dz);
    v.y = this.game.city.groundY(v.x, v.z);
    v.vx = Math.sin(v.yaw) * 8;
    v.vz = Math.cos(v.yaw) * 8;
  }

  private randomEdge(out: { fi: number; fj: number; ti: number; tj: number }): void {
    for (let tries = 0; tries < 40; tries++) {
      const horizontal = Math.random() < 0.5;
      const k = Math.floor(Math.random() * NODES);
      const s = Math.floor(Math.random() * (NODES - 1));
      const dir = Math.random() < 0.5 ? 1 : -1;
      const a = dir > 0 ? s : s + 1;
      const b = dir > 0 ? s + 1 : s;
      const fi = horizontal ? a : k;
      const fj = horizontal ? k : a;
      const ti = horizontal ? b : k;
      const tj = horizontal ? k : b;
      if (!linked(fi, fj, ti, tj)) continue;
      out.fi = fi;
      out.fj = fj;
      out.ti = ti;
      out.tj = tj;
      return;
    }
    // fall back to a known road: the first edge of the central avenue
    out.fi = 5;
    out.fj = 6;
    out.ti = 6;
    out.tj = 6;
  }

  private edge = { fi: 0, fj: 0, ti: 0, tj: 0 };

  spawnTraffic(minD: number, maxD: number, police = false, forceType = -1): Vehicle | null {
    const g = this.game;
    for (let tries = 0; tries < 28; tries++) {
      this.randomEdge(this.edge);
      const e = this.edge;
      const s = 14 + Math.random() * (P - 30);
      const dx = Math.sign(e.ti - e.fi);
      const dz = Math.sign(e.tj - e.fj);
      const x = e.fi * P + dx * s - dz * LANE_OFF;
      const z = e.fj * P + dz * s + dx * LANE_OFF;
      const d = Math.hypot(x - g.px, z - g.pz);
      if (d < minD || d > maxD) continue;
      if (this.crowded(x, z, 7)) continue;
      const r = Math.random();
      const type = forceType >= 0 ? forceType : police ? VT.Police : r < 0.36 ? VT.Sedan : r < 0.5 ? VT.Sport : r < 0.6 ? VT.Van : r < 0.74 ? VT.Taxi : r < 0.86 ? VT.Pickup : r < 0.94 ? VT.Bus : VT.Garbage;
      const v = this.spawn(type, x, z, 0);
      if (!v) return null;
      this.placeOnLane(v, e.fi, e.fj, e.ti, e.tj, s);
      v.drv = police ? Drv.Police : Drv.Ai;
      v.cruise = 10 + Math.random() * 6;
      return v;
    }
    return null;
  }

  crowded(x: number, z: number, r: number): boolean {
    const r2 = r * r;
    for (let i = 0; i < MAX_VEH; i++) {
      const o = this.list[i];
      if (o.active && (o.x - x) ** 2 + (o.z - z) ** 2 < r2) return true;
    }
    return false;
  }

  nearest(x: number, z: number, maxD: number): Vehicle | null {
    let best: Vehicle | null = null;
    let bd = maxD * maxD;
    for (let i = 0; i < MAX_VEH; i++) {
      const v = this.list[i];
      if (!v.active) continue;
      const d = (v.x - x) ** 2 + (v.z - z) ** 2;
      if (d < bd) {
        bd = d;
        best = v;
      }
    }
    return best;
  }

  /** initial scatter: parked cars + traffic around the map */
  populate(): void {
    const g = this.game;
    const city = g.city;
    // parked cars
    let parked = 0;
    for (const sp of city.parkSpots) {
      if (parked >= Math.round(46 * g.density)) break;
      if (Math.hypot(sp.x - city.startCar.x, sp.z - city.startCar.z) < 11) continue;
      const r = Math.random();
      const v = this.spawn(r < 0.4 ? VT.Sedan : r < 0.55 ? VT.Sport : r < 0.68 ? VT.Van : r < 0.78 ? VT.Taxi : VT.Pickup, sp.x, sp.z, sp.yaw + (Math.random() < 0.04 ? Math.PI : 0));
      if (v) {
        v.parked = true;
        parked++;
      }
    }
    for (const sp of city.lotSpots) {
      if (Math.random() < 0.55) continue;
      const v = this.spawn(Math.random() < 0.6 ? VT.Sedan : VT.Sport, sp.x, sp.z, sp.yaw);
      if (v) v.parked = true;
    }
    // the player's starter car
    const s = city.startCar;
    this.spawn(VT.Sport, s.x, s.z, s.yaw, 0xe0b030);
    for (let i = 0, n = Math.round(26 * g.density); i < n; i++) this.spawnTraffic(35, 400);
  }

  // ----------------------------------------------------------------- update
  update(dt: number): void {
    const g = this.game;
    this.maintainT -= dt;
    if (this.maintainT <= 0) {
      this.maintainT = 0.6;
      this.maintain();
    }
    for (let i = 0; i < MAX_VEH; i++) {
      const v = this.list[i];
      if (!v.active) continue;
      v.hitCool -= dt;
      switch (v.drv) {
        case Drv.Ai:
          this.aiTraffic(v, dt);
          break;
        case Drv.Police:
          this.aiPolice(v, dt);
          break;
        case Drv.None:
          v.throttle = 0;
          v.brake = 0;
          v.steer = 0;
          break;
        default:
          break;
      }
      v.drive(dt);
      this.vertical(v, dt);
      this.collideStatic(v);
      this.wheelFx(v, dt);
      if (v.burning || v.hp < v.maxHp * 0.6) this.emitSmoke(v, dt);
      if (v.burning && !v.wreck) {
        v.burnT -= dt;
        v.hp -= 4 * dt;
        if (v.burnT <= 0 || v.hp <= 0) this.explode(v);
      }
      if (v.wreck) {
        v.wreckT += dt;
        if (v.wreckT > 18) v.burning = false;
      }
    }
    // pairwise collisions
    for (let i = 0; i < MAX_VEH; i++) {
      const a = this.list[i];
      if (!a.active) continue;
      for (let j = i + 1; j < MAX_VEH; j++) {
        const b = this.list[j];
        if (!b.active) continue;
        const dx = b.x - a.x;
        const dz = b.z - a.z;
        const rr = (a.t.len + b.t.len) * 0.5 + 0.6;
        if (dx * dx + dz * dz > rr * rr) continue;
        if (Math.abs(a.y - b.y) > 1.6) continue;
        this.collidePair(a, b);
      }
    }
    // despawn far-away vehicles
    for (let i = 0; i < MAX_VEH; i++) {
      const v = this.list[i];
      if (!v.active || v === g.playerVeh) continue;
      const d2 = (v.x - g.px) ** 2 + (v.z - g.pz) ** 2;
      if (v.isTarget) continue;
      if (d2 > 190 * 190 || (v.wreck && d2 > 110 * 110) || (v.drv === Drv.Ai && d2 > 150 * 150)) v.active = false;
    }
  }

  /** skid marks + tire smoke while sliding, exhaust puffs while accelerating (only near the camera) */
  private wheelFx(v: Vehicle, dt: number): void {
    const g = this.game;
    const dx = v.x - g.px;
    const dz = v.z - g.pz;
    if (dx * dx + dz * dz > 1600 || v.wreck) return;
    const T = v.t;
    const sy = Math.sin(v.yaw);
    const cy = Math.cos(v.yaw);
    const sp = Math.abs(v.vF);
    const sliding = v.grounded && sp > 3.5 && (v.slip > 2.6 || (v.handbrake && sp > 5) || (v.brake > 0.7 && v.vF > 10));
    if (sliding) {
      if (v === g.playerVeh) g.skid = Math.min(1, 0.4 + v.slip * 0.12);
      const mx = v.x - sy * T.wheelZ;
      const mz = v.z - cy * T.wheelZ;
      const moved = (mx - v.skidX) ** 2 + (mz - v.skidZ) ** 2;
      if (moved > 0.4) {
        const ok = moved < 9; // a jump in position means a fresh slide: do not draw a long streak
        if (ok) {
          const len = Math.sqrt(moved) + 0.25;
          const yaw = Math.atan2(v.vx, v.vz);
          for (let s = -1; s <= 1; s += 2) {
            const wx = mx + cy * T.wheelX * s;
            const wz = mz - sy * T.wheelX * s;
            g.skids.add((wx + (v.skidX + cy * T.wheelX * s)) * 0.5, v.y + 0.07, (wz + (v.skidZ - sy * T.wheelX * s)) * 0.5, 0.3, len, yaw);
          }
        }
        v.skidX = mx;
        v.skidZ = mz;
      }
      v.fxT -= dt;
      if (v.fxT <= 0) {
        v.fxT = 0.06;
        g.particles.spawn(PK.Smoke, v.x - sy * T.wheelZ + rand(-0.5, 0.5), v.y + 0.25, v.z - cy * T.wheelZ + rand(-0.5, 0.5), rand(-0.4, 0.4), rand(0.5, 1.2), rand(-0.4, 0.4), 0.55, 0.3, 0.95, 0xcfcde0);
      }
    } else {
      v.skidX = v.x - sy * T.wheelZ;
      v.skidZ = v.z - cy * T.wheelZ;
      if (v.drv !== Drv.None && v.throttle > 0.4 && v.grounded && sp < T.maxSpeed * 0.9) {
        v.fxT -= dt;
        if (v.fxT <= 0) {
          v.fxT = 0.16;
          g.particles.spawn(PK.Smoke, v.x - sy * (T.len * 0.5 + 0.1) + cy * 0.5, v.y + 0.35, v.z - cy * (T.len * 0.5 + 0.1) - sy * 0.5, -sy * 0.8 + rand(-0.2, 0.2), rand(0.4, 0.8), -cy * 0.8 + rand(-0.2, 0.2), 0.45, 0.18, 0.5, 0x9b99ad);
        }
      }
    }
  }

  private maintain(): void {
    const g = this.game;
    let ai = 0;
    for (let i = 0; i < MAX_VEH; i++) {
      const v = this.list[i];
      if (v.active && v.drv === Drv.Ai && !v.wreck) ai++;
    }
    const want = Math.round(26 * g.density);
    if (ai < want) {
      // a few patrol cars mix into normal traffic when there is no heat
      const patrol = g.police.stars === 0 && Math.random() < 0.07;
      const v = this.spawnTraffic(55, 140, patrol);
      if (v && patrol) v.drv = Drv.Ai;
    }
  }

  private vertical(v: Vehicle, dt: number): void {
    const city = this.game.city;
    const gy = city.groundY(v.x, v.z);
    if (v.grounded) {
      const dy = gy - v.y;
      if (dy < -0.55) {
        v.grounded = false;
        v.vy = clamp(v.lastVy, -6, 14);
      } else {
        v.lastVy = clamp(v.lastVy * 0.5 + (dy / Math.max(dt, 0.004)) * 0.5, -15, 14);
        v.y = gy;
      }
    }
    if (!v.grounded) {
      v.vy -= 24 * dt;
      v.y += v.vy * dt;
      v.airTime += dt;
      if (v.y <= gy) {
        const impact = -v.vy;
        v.y = gy;
        v.vy = 0;
        v.grounded = true;
        v.lastAir = v.airTime;
        v.airTime = 0;
        if (impact > 12 && !v.wreck) {
          this.damage(v, (impact - 12) * 3, false);
          this.game.particles.burst(PK.Spark, 6, v.x, v.y + 0.3, v.z, 5, 4, 0.35, 0.22, 0.05, 0xffe08a);
          if (v === this.game.playerVeh) this.game.shake(0.5);
        }
        this.game.onVehicleLanded(v);
      }
    }
    // body attitude
    const sy = Math.sin(v.yaw);
    const cy = Math.cos(v.yaw);
    let pt: number;
    if (v.grounded) {
      const hf = city.groundY(v.x + sy * 1.6, v.z + cy * 1.6);
      const hb = city.groundY(v.x - sy * 1.6, v.z - cy * 1.6);
      pt = clamp(Math.atan2(hf - hb, 3.2), -0.5, 0.5);
      if (Math.abs(hf - hb) < 0.4) pt = 0;
    } else {
      pt = clamp(Math.atan2(v.vy, Math.max(3, Math.abs(v.vF))) * 0.9, -0.5, 0.5);
    }
    v.pitch += (pt - v.pitch) * Math.min(1, dt * 9);
    const rt = v.grounded ? clamp(-v.steer * v.vF * 0.0045, -0.12, 0.12) : 0;
    v.roll += (rt - v.roll) * Math.min(1, dt * 6);
  }

  private collideStatic(v: Vehicle): void {
    const city = this.game.city;
    const p = this.probe;
    const sy = Math.sin(v.yaw);
    const cy = Math.cos(v.yaw);
    const L = v.t.len;
    for (let k = -1; k <= 1; k++) {
      const off = k * L * 0.32;
      const ox = v.x + sy * off;
      const oz = v.z + cy * off;
      p.x = ox;
      p.z = oz;
      p.y = v.y;
      p.r = v.t.wid * 0.5 + 0.05;
      city.collide(p);
      if (!p.hit) continue;
      v.x += p.x - ox;
      v.z += p.z - oz;
      const vn = v.vx * p.nx + v.vz * p.nz;
      if (vn < 0) {
        const impact = -vn;
        v.vx -= 1.2 * vn * p.nx;
        v.vz -= 1.2 * vn * p.nz;
        if (impact > 5 && v.hitCool <= 0) {
          v.hitCool = 0.3;
          this.damage(v, (impact - 5) * 1.5, false);
          this.game.particles.burst(PK.Spark, 5, ox, v.y + 0.7, oz, 4, 3, 0.3, 0.2, 0.04, 0xffe08a);
          if (v === this.game.playerVeh) {
            this.game.shake(Math.min(1, impact / 16));
            if (impact > 9) this.game.hitStop(0.035 + Math.min(0.07, impact * 0.003));
          }
          if (v.drv === Drv.Ai && impact > 6) v.panic = 3;
        }
      }
    }
  }

  private collidePair(a: Vehicle, b: Vehicle): void {
    const sa = Math.sin(a.yaw);
    const ca = Math.cos(a.yaw);
    const sb = Math.sin(b.yaw);
    const cb = Math.cos(b.yaw);
    const oa = a.t.len * 0.27;
    const ob = b.t.len * 0.27;
    const ra = a.t.wid * 0.5 + 0.1;
    const rb = b.t.wid * 0.5 + 0.1;
    const ma = a.t.mass * (a.drv === Drv.None && !a.wreck ? 1.3 : 1);
    const mb = b.t.mass * (b.drv === Drv.None && !b.wreck ? 1.3 : 1);
    for (let i = -1; i <= 1; i += 2) {
      for (let j = -1; j <= 1; j += 2) {
        const ax = a.x + sa * oa * i;
        const az = a.z + ca * oa * i;
        const bx = b.x + sb * ob * j;
        const bz = b.z + cb * ob * j;
        let dx = ax - bx;
        let dz = az - bz;
        const rr = ra + rb;
        const d2 = dx * dx + dz * dz;
        if (d2 >= rr * rr) continue;
        let d = Math.sqrt(d2);
        if (d < 1e-4) {
          dx = 1;
          dz = 0;
          d = 1e-4;
        }
        const nx = dx / d;
        const nz = dz / d;
        const pen = rr - d;
        const ia = 1 / ma;
        const ib = 1 / mb;
        const sum = ia + ib;
        a.x += nx * pen * (ia / sum);
        a.z += nz * pen * (ia / sum);
        b.x -= nx * pen * (ib / sum);
        b.z -= nz * pen * (ib / sum);
        const rv = (a.vx - b.vx) * nx + (a.vz - b.vz) * nz;
        if (rv < 0) {
          const jn = (-(1 + 0.25) * rv) / sum;
          a.vx += nx * jn * ia;
          a.vz += nz * jn * ia;
          b.vx -= nx * jn * ib;
          b.vz -= nz * jn * ib;
          const imp = -rv;
          if (imp > 4 && a.hitCool <= 0 && b.hitCool <= 0) {
            a.hitCool = 0.3;
            b.hitCool = 0.3;
            const byPlayer = a === this.game.playerVeh || b === this.game.playerVeh;
            this.damage(a, (imp - 4) * 1.4 * (mb / ma), b === this.game.playerVeh);
            this.damage(b, (imp - 4) * 1.4 * (ma / mb), a === this.game.playerVeh);
            this.game.particles.burst(PK.Spark, 6, (ax + bx) / 2, a.y + 0.8, (az + bz) / 2, 5, 4, 0.3, 0.22, 0.04, 0xffe08a);
            if (byPlayer) {
              this.game.shake(Math.min(1, imp / 14));
              if (imp > 9) this.game.hitStop(0.04 + Math.min(0.07, imp * 0.003));
              const other = a === this.game.playerVeh ? b : a;
              if (other.drv === Drv.Police && imp > 5) this.game.police.crime(0.3, other.x, other.z);
            }
            if (a.drv === Drv.Ai) a.panic = 3;
            if (b.drv === Drv.Ai) b.panic = 3;
          }
        }
      }
    }
  }

  damage(v: Vehicle, amt: number, byPlayer: boolean): void {
    if (v.wreck || amt <= 0) return;
    v.hp -= amt;
    if (byPlayer) v.lastHitPlayer = this.game.time;
    if (!v.burning && v.hp < v.maxHp * 0.25) {
      v.burning = true;
      v.burnT = 4.5 + Math.random() * 2.5;
    }
    if (v.hp <= 0) this.explode(v);
  }

  explode(v: Vehicle): void {
    if (v.wreck) return;
    v.wreck = true;
    v.hp = 0;
    v.burning = true;
    v.vy = 7;
    v.grounded = false;
    v.vx *= 0.6;
    v.vz *= 0.6;
    if (v.drv === Drv.Player) this.game.ejectPlayer(v, 30);
    v.drv = Drv.None;
    this.game.explosion(v.x, v.z, 7.5, v.lastHitPlayer > this.game.time - 12);
  }

  private emitSmoke(v: Vehicle, dt: number): void {
    v.smokeT -= dt;
    if (v.smokeT > 0) return;
    const frac = v.hp / v.maxHp;
    const ps = this.game.particles;
    const sy = Math.sin(v.yaw);
    const cy = Math.cos(v.yaw);
    const ex = v.x + sy * v.t.len * 0.3;
    const ez = v.z + cy * v.t.len * 0.3;
    if (v.burning && (!v.wreck || v.wreckT < 18)) {
      v.smokeT = 0.05;
      ps.spawn(PK.Fire, ex + rand(-0.4, 0.4), v.y + v.t.smokeY, ez + rand(-0.4, 0.4), rand(-0.6, 0.6), rand(1, 2.4), rand(-0.6, 0.6), 0.55, 0.4, 1.1, 0xffc040);
      ps.spawn(PK.Smoke, ex + rand(-0.3, 0.3), v.y + v.t.smokeY + 0.5, ez + rand(-0.3, 0.3), rand(-0.5, 0.5), rand(1.5, 2.8), rand(-0.5, 0.5), 1.5, 0.5, 1.9, 0x2a2a34);
    } else if (frac < 0.6) {
      v.smokeT = frac < 0.4 ? 0.1 : 0.2;
      const dark = frac < 0.4 ? 0x3a3a46 : 0x9a98aa;
      ps.spawn(PK.Smoke, ex, v.y + v.t.smokeY, ez, rand(-0.3, 0.3), rand(1.2, 2), rand(-0.3, 0.3), 1.2, 0.35, 1.3, dark);
    }
  }

  // --------------------------------------------------------------------- AI
  private chooseNext(v: Vehicle, towardI: number, towardJ: number, useTarget: boolean): void {
    const sdx = v.ti - v.fi;
    const sdz = v.tj - v.fj;
    let bi = -1;
    let bj = -1;
    if (useTarget) {
      // greedy Manhattan step toward the target node, never a U-turn, prefer going straight
      const di = towardI - v.ti;
      const dj = towardJ - v.tj;
      for (let k = 0; k < 2; k++) {
        let ni: number;
        let nj: number;
        if (k === 0) {
          if (di === 0) continue;
          ni = v.ti + Math.sign(di);
          nj = v.tj;
        } else {
          if (dj === 0) continue;
          ni = v.ti;
          nj = v.tj + Math.sign(dj);
        }
        if ((ni === v.fi && nj === v.fj) || !linked(v.ti, v.tj, ni, nj)) continue;
        if (bi < 0 || (ni - v.ti === sdx && nj - v.tj === sdz)) {
          bi = ni;
          bj = nj;
        }
      }
    }
    if (bi < 0) {
      // weighted random neighbour: straight x5, turns x2, no U-turn
      let total = 0;
      for (let k = 0; k < 4; k++) {
        const ni = v.ti + DIX[k];
        const nj = v.tj + DIZ[k];
        if (ni < 0 || nj < 0 || ni >= NODES || nj >= NODES || (ni === v.fi && nj === v.fj) || !linked(v.ti, v.tj, ni, nj)) continue;
        total += DIX[k] === sdx && DIZ[k] === sdz ? 5 : 2;
      }
      if (total === 0) {
        bi = v.fi;
        bj = v.fj;
      } else {
        let r = Math.random() * total;
        for (let k = 0; k < 4; k++) {
          const ni = v.ti + DIX[k];
          const nj = v.tj + DIZ[k];
          if (ni < 0 || nj < 0 || ni >= NODES || nj >= NODES || (ni === v.fi && nj === v.fj) || !linked(v.ti, v.tj, ni, nj)) continue;
          r -= DIX[k] === sdx && DIZ[k] === sdz ? 5 : 2;
          bi = ni;
          bj = nj;
          if (r <= 0) break;
        }
      }
    }
    v.ni = bi;
    v.nj = bj;
    v.hasNext = true;
  }

  /** put a vehicle that has left its lane back on the nearest road edge */
  private snap(v: Vehicle, destI: number, destJ: number, useDest: boolean): void {
    const ci = clamp(Math.round(v.x / P), 0, NODES - 1);
    const cj = clamp(Math.round(v.z / P), 0, NODES - 1);
    let best = 1e9;
    let bi = ci;
    let bj = cj;
    const sy = Math.sin(v.yaw);
    const cy = Math.cos(v.yaw);
    for (let k = 0; k < 4; k++) {
      const i = ci + DIX[k];
      const j = cj + DIZ[k];
      if (!linked(ci, cj, i, j)) continue;
      let score = -(DIX[k] * sy + DIZ[k] * cy) * 20;
      if (useDest) score += Math.abs(i - destI) + Math.abs(j - destJ);
      if (score < best) {
        best = score;
        bi = i;
        bj = j;
      }
    }
    v.fi = ci;
    v.fj = cj;
    v.ti = bi;
    v.tj = bj;
    v.hasNext = false;
  }

  private followLimit(v: Vehicle, fx: number, fz: number, desired: number, ignoreSoft: boolean): number {
    const g = this.game;
    const rx = fz;
    const rz = -fx;
    for (let i = 0; i < MAX_VEH; i++) {
      const o = this.list[i];
      if (!o.active || o === v) continue;
      const dx = o.x - v.x;
      const dz = o.z - v.z;
      const ahead = dx * fx + dz * fz;
      if (ahead < 0.5 || ahead > 18) continue;
      const lat = Math.abs(dx * rx + dz * rz);
      if (lat > 1.7) continue;
      const gap = ahead - (v.t.len + o.t.len) * 0.5;
      const lim = Math.max(0, gap - 2.2) * 1.5 + Math.max(0, o.vF * 0.9);
      if (lim < desired) desired = lim;
    }
    const peds = g.peds.list;
    for (let i = 0; i < peds.length; i++) {
      const p = peds[i];
      if (!p.active || p.state === 3) continue;
      const dx = p.x - v.x;
      const dz = p.z - v.z;
      const ahead = dx * fx + dz * fz;
      if (ahead < 0.5 || ahead > 13) continue;
      const lat = Math.abs(dx * rx + dz * rz);
      if (lat > 1.6) continue;
      const lim = Math.max(0, ahead - 3.2) * 1.4;
      if (lim < desired && !ignoreSoft) desired = lim;
    }
    if (g.player.onFoot && !ignoreSoft) {
      const dx = g.px - v.x;
      const dz = g.pz - v.z;
      const ahead = dx * fx + dz * fz;
      if (ahead > 0.5 && ahead < 13 && Math.abs(dx * rx + dz * rz) < 1.6) desired = Math.min(desired, Math.max(0, ahead - 3.2) * 1.4);
    }
    return desired;
  }

  private aiTraffic(v: Vehicle, dt: number): void {
    if (v.wreck) {
      v.throttle = 0;
      v.brake = 0;
      return;
    }
    if (v.revT > 0) {
      v.revT -= dt;
      v.throttle = -0.8;
      v.brake = 0;
      v.steer = 0.5;
      return;
    }
    if (v.panic > 0) v.panic -= dt;
    for (let pass = 0; pass < 2; pass++) {
      const ax = v.fi * P;
      const az = v.fj * P;
      const dx = Math.sign(v.ti - v.fi);
      const dz = Math.sign(v.tj - v.fj);
      if (dx === 0 && dz === 0) {
        this.snap(v, 0, 0, false);
        continue;
      }
      const bx = v.ti * P;
      const bz = v.tj * P;
      const s = (v.x - ax) * dx + (v.z - az) * dz;
      const rem = P - s;
      const lat = (v.x - ax) * -dz + (v.z - az) * dx - LANE_OFF;
      if (Math.abs(lat) > 9 && v.grounded) {
        this.snap(v, 0, 0, false);
        continue;
      }
      if (!v.hasNext && rem < 30) this.chooseNext(v, 0, 0, false);
      if (rem < 3 && v.hasNext) {
        v.fi = v.ti;
        v.fj = v.tj;
        v.ti = v.ni;
        v.tj = v.nj;
        v.hasNext = false;
        continue;
      }
      this.pursue(v, dt, ax, az, bx, bz, dx, dz, s, rem, v.panic > 0);
      return;
    }
  }

  /** lane following with lookahead target, speed control, signals and car-following */
  private pursue(v: Vehicle, dt: number, ax: number, az: number, bx: number, bz: number, dx: number, dz: number, s: number, rem: number, panic: boolean): void {
    const L = clamp(3.8 + v.vF * 0.32, 4.5, 11);
    let tx: number;
    let tz: number;
    let turning = false;
    if (v.hasNext && rem < L + 2) {
      const ndx = Math.sign(v.ni - v.ti);
      const ndz = Math.sign(v.nj - v.tj);
      turning = ndx !== dx || ndz !== dz;
      const sn = Math.max(3, L - rem);
      tx = bx + ndx * sn - ndz * LANE_OFF;
      tz = bz + ndz * sn + ndx * LANE_OFF;
    } else {
      tx = ax + dx * (s + L) - dz * LANE_OFF;
      tz = az + dz * (s + L) + dx * LANE_OFF;
    }
    const want = Math.atan2(tx - v.x, tz - v.z);
    const err = wrapPi(want - v.yaw);
    v.steer = clamp(err * 2.2, -1, 1);
    let desired = v.cruise * (panic ? 1.35 : 1);
    if (v.isTarget) desired = v.t.maxSpeed * 0.82;
    if (v.hasNext && rem < 26 && turning) desired = Math.min(desired, 7.5);
    desired = Math.min(desired, 12 - Math.abs(err) * 7 + 4);
    if (desired < 3.5) desired = 3.5;
    // signals
    if (!panic && !v.isTarget && rem > 9.5 && rem < 34) {
      const axis = dx !== 0 ? 0 : 1;
      const st = this.game.city.light(v.ti, v.tj, axis, this.game.time);
      if (st === 2 || (st === 1 && rem > 17)) {
        const lim = Math.sqrt(Math.max(0, 2 * 8 * (rem - 12.2)));
        desired = Math.min(desired, lim);
      }
    }
    desired = this.followLimit(v, Math.sin(v.yaw), Math.cos(v.yaw), desired, false);
    this.applySpeed(v, desired, dt);
  }

  private applySpeed(v: Vehicle, desired: number, dt: number): void {
    const err = desired - v.vF;
    if (err > 0) {
      v.throttle = clamp(err * 0.7, 0, 1);
      v.brake = 0;
    } else {
      v.throttle = 0;
      v.brake = clamp(-err * 0.35, 0, 1);
    }
    // stuck detection -> reverse out
    if (desired > 2 && Math.abs(v.vF) < 0.4 && v.grounded) {
      v.stuckT += dt;
      if (v.stuckT > 4.5) {
        v.stuckT = 0;
        v.revT = 1.3;
      }
    } else v.stuckT = Math.max(0, v.stuckT - dt);
  }

  private aiPolice(v: Vehicle, dt: number): void {
    const g = this.game;
    const pol = g.police;
    if (v.wreck) {
      v.throttle = 0;
      v.brake = 0;
      return;
    }
    if (v.revT > 0) {
      v.revT -= dt;
      v.throttle = -0.9;
      v.brake = 0;
      v.steer = -0.6;
      return;
    }
    if (pol.stars === 0) {
      v.drv = Drv.Ai;
      v.cruise = 11;
      this.snap(v, 0, 0, false);
      return;
    }
    const tx = pol.lastX;
    const tz = pol.lastZ;
    const dist = Math.hypot(tx - v.x, tz - v.z);
    const los = !g.city.rayBlocked(v.x, v.z, tx, tz);
    // on-foot target close by: park and deploy officers
    if (g.player.onFoot && dist < 15 && los) {
      v.throttle = 0;
      v.brake = 1;
      v.steer = 0;
      if (!v.deployed && Math.abs(v.vF) < 2) {
        v.deployed = true;
        g.police.deploy(v);
      }
      return;
    }
    if (los && dist < 36) {
      // direct pursuit
      const lead = g.player.onFoot ? 0 : 0.25;
      const aimX = tx + g.pvx * lead;
      const aimZ = tz + g.pvz * lead;
      const want = Math.atan2(aimX - v.x, aimZ - v.z);
      const err = wrapPi(want - v.yaw);
      v.steer = clamp(err * 2.6, -1, 1);
      let desired = Math.min(v.t.maxSpeed * 0.95, 7 + dist * 1.1);
      if (Math.abs(err) > 0.9) desired = Math.min(desired, 9);
      desired = this.followLimit(v, Math.sin(v.yaw), Math.cos(v.yaw), desired, true);
      this.applySpeed(v, Math.max(desired, dist < 4 ? 0 : 5), dt);
      v.fi = clamp(Math.round(v.x / P), 0, NODES - 1);
      v.fj = clamp(Math.round(v.z / P), 0, NODES - 1);
      v.hasNext = false;
      v.seen = true;
      return;
    }
    // route along streets toward the last known position
    const di = clamp(Math.round(tx / P), 0, NODES - 1);
    const dj = clamp(Math.round(tz / P), 0, NODES - 1);
    for (let pass = 0; pass < 2; pass++) {
      const ax = v.fi * P;
      const az = v.fj * P;
      const dx = Math.sign(v.ti - v.fi);
      const dz = Math.sign(v.tj - v.fj);
      if (dx === 0 && dz === 0) {
        this.snap(v, di, dj, true);
        continue;
      }
      const bx = v.ti * P;
      const bz = v.tj * P;
      const s = (v.x - ax) * dx + (v.z - az) * dz;
      const rem = P - s;
      const lat = (v.x - ax) * -dz + (v.z - az) * dx;
      if (Math.abs(lat) > 9 || s < -10 || s > P + 10) {
        this.snap(v, di, dj, true);
        continue;
      }
      if (!v.hasNext && rem < 30) this.chooseNext(v, di, dj, true);
      if (rem < 3 && v.hasNext) {
        v.fi = v.ti;
        v.fj = v.tj;
        v.ti = v.ni;
        v.tj = v.nj;
        v.hasNext = false;
        continue;
      }
      const sv = v.cruise;
      v.cruise = Math.min(v.t.maxSpeed * 0.8, 22);
      this.pursue(v, dt, ax, az, bx, bz, dx, dz, s, rem, true);
      v.cruise = sv;
      return;
    }
  }

  // ------------------------------------------------------------- rendering
  render(): void {
    const g = this.game;
    for (let t = 0; t < this.bodies.length; t++) this.bodyCount[t] = 0;
    let wc = 0;
    const wheelArr = this.wheels.instanceMatrix.array as Float32Array;
    for (let i = 0; i < MAX_VEH; i++) {
      const v = this.list[i];
      if (!v.active) continue;
      const mesh = this.bodies[v.type];
      const idx = this.bodyCount[v.type]++;
      const T = v.t;
      this.e.set(-v.pitch, v.yaw, v.roll, 'YXZ');
      this.q.setFromEuler(this.e);
      this.pos.set(v.x, v.y, v.z);
      this.scl.set(1, v.wreck ? 0.82 : 1, 1);
      this.mB.compose(this.pos, this.q, this.scl);
      this.mB.toArray(mesh.instanceMatrix.array as Float32Array, idx * 16);
      // paint, darkened by damage / burnt out
      const dmg = v.wreck ? 1 : 1 - v.hp / v.maxHp;
      const burn = Math.min(1, dmg * 0.7 + (v.wreck ? 0.3 : 0));
      const ca = mesh.instanceColor!.array as Float32Array;
      ca[idx * 3] = v.cr + (0.1 - v.cr) * burn;
      ca[idx * 3 + 1] = v.cg + (0.09 - v.cg) * burn;
      ca[idx * 3 + 2] = v.cb + (0.12 - v.cb) * burn;
      // wheels
      for (let w = 0; w < 4; w++) {
        const sx = w & 1 ? 1 : -1;
        const sz = w & 2 ? -1 : 1;
        this.pos.set(sx * T.wheelX, 0.38, sz * T.wheelZ);
        this.ew.set(v.wheelSpin, sz > 0 ? v.wheelSteer : 0, 0, 'YXZ');
        this.qw.setFromEuler(this.ew);
        this.mL.compose(this.pos, this.qw, this.one);
        this.mW.multiplyMatrices(this.mB, this.mL);
        this.mW.toArray(wheelArr, wc * 16);
        wc++;
      }
      // shadow + headlight pools
      g.shadows.add(v.x, v.y + 0.04, v.z, T.wid * 0.95, T.len * 0.95, 1.4, v.yaw);
      if (g.dayNight.night > 0.35 && !v.wreck && v.drv !== Drv.None && g.lightBudget > 0) {
        const dd = (v.x - g.px) ** 2 + (v.z - g.pz) ** 2;
        if (dd < 2000) {
          g.lightBudget--;
          const sy = Math.sin(v.yaw);
          const cy = Math.cos(v.yaw);
          // two narrow cones starting at the headlamps (apex at the bumper), not a yellow disc
          const hl = T.len * 0.5 - 0.1;
          for (const sd of [-0.62, 0.62]) {
            g.glow.add(v.x + sy * (hl + 4.6) + cy * sd, v.y + 0.3, v.z + cy * (hl + 4.6) - sy * sd, 2.6, 9.2, v.yaw, 0.62, 0.6, 0.46, 1);
          }
        }
      }
    }
    for (let t = 0; t < this.bodies.length; t++) {
      const m = this.bodies[t];
      m.count = this.bodyCount[t];
      m.instanceMatrix.needsUpdate = true;
      m.instanceColor!.needsUpdate = true;
    }
    this.wheels.count = wc;
    this.wheels.instanceMatrix.needsUpdate = true;
  }
}
