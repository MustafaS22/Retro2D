import * as THREE from 'three';
import { MeshBuilder } from '../render/builder';
import { makeWorldMaterial } from '../render/materials';
import { PK } from '../render/effects';
import type { Game } from '../game';
import { PS } from './peds';

const CAP = 96;

/** Pooled projectiles (pistol / SMG / police bullets / rockets). */
export class Bullets {
  readonly mesh: THREE.InstancedMesh;
  private x = new Float32Array(CAP);
  private y = new Float32Array(CAP);
  private z = new Float32Array(CAP);
  private dx = new Float32Array(CAP);
  private dz = new Float32Array(CAP);
  private spd = new Float32Array(CAP);
  private life = new Float32Array(CAP);
  private dmg = new Float32Array(CAP);
  private owner = new Uint8Array(CAP); // 0 player, 1 police
  private rocket = new Uint8Array(CAP);
  private col: Float32Array;
  private tmpM = new THREE.Matrix4();
  private qy = new THREE.Quaternion();
  private ax = new THREE.Vector3(0, 1, 0);
  private pos = new THREE.Vector3();
  private scl = new THREE.Vector3();

  constructor(private game: Game) {
    const b = new MeshBuilder();
    b.box(-0.07, -0.07, -0.5, 0.07, 0.07, 0.5, 0xffffff, 0xffffff, { emit: 1, paint: 1 });
    this.mesh = new THREE.InstancedMesh(b.build(), makeWorldMaterial(false), CAP);
    this.col = new Float32Array(CAP * 3);
    this.mesh.instanceColor = new THREE.InstancedBufferAttribute(this.col, 3);
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  }

  fire(owner: number, x: number, y: number, z: number, dx: number, dz: number, speed: number, dmg: number, rocket = false): void {
    let i = -1;
    for (let k = 0; k < CAP; k++) {
      if (this.life[k] <= 0) {
        i = k;
        break;
      }
    }
    if (i < 0) return;
    this.x[i] = x;
    this.y[i] = y;
    this.z[i] = z;
    this.dx[i] = dx;
    this.dz[i] = dz;
    this.spd[i] = speed;
    this.life[i] = rocket ? 2.2 : 1.1;
    this.dmg[i] = dmg;
    this.owner[i] = owner;
    this.rocket[i] = rocket ? 1 : 0;
  }

  update(dt: number): void {
    const g = this.game;
    let n = 0;
    for (let i = 0; i < CAP; i++) {
      if (this.life[i] <= 0) continue;
      this.life[i] -= dt;
      const steps = Math.max(1, Math.ceil((this.spd[i] * dt) / 0.9));
      const sdt = dt / steps;
      let dead = false;
      for (let s = 0; s < steps && !dead; s++) {
        this.x[i] += this.dx[i] * this.spd[i] * sdt;
        this.z[i] += this.dz[i] * this.spd[i] * sdt;
        dead = this.hit(i);
      }
      if (this.rocket[i] && !dead) {
        g.particles.spawn(PK.Smoke, this.x[i], this.y[i], this.z[i], 0, 0.5, 0, 0.5, 0.3, 0.8, 0x8a88a0);
        g.particles.spawn(PK.Fire, this.x[i], this.y[i], this.z[i], 0, 0, 0, 0.18, 0.3, 0.1, 0xffc040);
      }
      if (dead || this.life[i] <= 0) {
        this.life[i] = 0;
        continue;
      }
      // write instance
      this.qy.setFromAxisAngle(this.ax, Math.atan2(this.dx[i], this.dz[i]));
      this.pos.set(this.x[i], this.y[i], this.z[i]);
      const k = this.rocket[i] ? 2.4 : 1;
      this.scl.set(this.rocket[i] ? 2.4 : 1, this.rocket[i] ? 2.4 : 1, k * (this.rocket[i] ? 1.6 : 1.5));
      this.tmpM.compose(this.pos, this.qy, this.scl);
      this.tmpM.toArray(this.mesh.instanceMatrix.array as Float32Array, n * 16);
      const isR = this.rocket[i] === 1;
      this.col[n * 3] = 1;
      this.col[n * 3 + 1] = isR ? 0.6 : this.owner[i] === 1 ? 0.6 : 0.95;
      this.col[n * 3 + 2] = isR ? 0.2 : this.owner[i] === 1 ? 0.4 : 0.5;
      n++;
    }
    this.mesh.count = n;
    this.mesh.instanceMatrix.needsUpdate = true;
    (this.mesh.instanceColor as THREE.InstancedBufferAttribute).needsUpdate = true;
  }

  /** returns true if the bullet is consumed */
  private hit(i: number): boolean {
    const g = this.game;
    const x = this.x[i];
    const z = this.z[i];
    const y = this.y[i];
    const rocket = this.rocket[i] === 1;
    if (g.city.solidAt(x, z, y + 0.3)) {
      g.particles.burst(PK.Spark, 4, x, y, z, 3, 2, 0.25, 0.22, 0.04, 0xffe08a);
      if (rocket) g.explosion(x - this.dx[i] * 0.6, z - this.dz[i] * 0.6, 6, true);
      return true;
    }
    if (this.owner[i] === 0) {
      const ps = g.peds.list;
      for (let k = 0; k < ps.length; k++) {
        const p = ps[k];
        if (!p.active || p.state === PS.Dead) continue;
        const dx = p.x - x;
        const dz = p.z - z;
        if (dx * dx + dz * dz < 0.5) {
          if (rocket) g.explosion(x, z, 6, true);
          else g.peds.hurt(p, this.dmg[i], true, x - this.dx[i], z - this.dz[i]);
          return true;
        }
      }
    } else if (g.player.onFoot && !g.player.dead) {
      const dx = g.px - x;
      const dz = g.pz - z;
      if (dx * dx + dz * dz < 0.55) {
        g.hurtPlayer(this.dmg[i]);
        return true;
      }
    }
    const vs = g.vehicles.list;
    for (let k = 0; k < vs.length; k++) {
      const v = vs[k];
      if (!v.active) continue;
      const rx = x - v.x;
      const rz = z - v.z;
      const lim = v.t.len * 0.5 + 0.3;
      if (rx * rx + rz * rz > lim * lim) continue;
      const sy = Math.sin(v.yaw);
      const cy = Math.cos(v.yaw);
      const ahead = rx * sy + rz * cy;
      const lat = rx * cy - rz * sy;
      if (Math.abs(ahead) < v.t.len * 0.5 && Math.abs(lat) < v.t.wid * 0.5 + 0.1 && y - v.y < 1.9) {
        if (v === g.playerVeh && this.owner[i] === 0) continue;
        g.particles.burst(PK.Spark, 3, x, y, z, 3, 2, 0.2, 0.2, 0.04, 0xffe08a);
        if (rocket) g.explosion(x, z, 6, true);
        else {
          g.vehicles.damage(v, this.dmg[i] * 0.55, this.owner[i] === 0);
          if (v === g.playerVeh && this.owner[i] === 1) g.hurtPlayer(this.dmg[i] * 0.4);
          if (this.owner[i] === 0 && v.drv === 1) v.panic = 4;
        }
        return true;
      }
    }
    return false;
  }
}
