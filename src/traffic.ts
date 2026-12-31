import * as THREE from 'three';
import { Car, PAINTS, type CarMode, type CarType } from './cars';
import { HW, XS, ZS } from './city';
import type { Game } from './game';
import { hex } from './geo';
import { clamp, pick, rand, wrap } from './util';

const TAXI = hex(0xf6b81a), COPC = hex(0x15171f);
const MIX: CarType[] = ['sedan', 'sedan', 'sedan', 'hatch', 'hatch', 'muscle', 'suv', 'suv', 'van', 'truck', 'taxi', 'taxi', 'sports', 'super'];
/** distance from node centre to a stopped car's centre */
const STOP = 15.4;

export interface Lane { dx: number; dz: number; i: number; j: number; lane: number; nx: number; nz: number }

/** signals, lane-following drivers, parked cars, and the steering helper every AI car shares */
export class Traffic {
  time = 0;
  density = 26;
  private bulbs: THREE.InstancedMesh;
  private sig = '';
  private lanes = new Map<Car, Lane>();
  private bays: { x: number; z: number; yaw: number; t: CarType; car: Car | null; dead: number }[] = [];
  private spawnT = 0;

  constructor(private g: Game) {
    const S = g.city.signals;
    this.bulbs = new THREE.InstancedMesh(new THREE.BoxGeometry(0.24, 0.24, 0.06), new THREE.MeshBasicMaterial(), S.length * 2);
    this.bulbs.frustumCulled = false;
    g.pipe.scene.add(this.bulbs);
    this.signals();
    for (const p of g.city.parking) this.bays.push({ ...p, t: pick(['sedan', 'hatch', 'suv', 'muscle', 'van', 'sports'] as const), car: null, dead: 0 });
    for (let j = 0; j < ZS.length; j++) for (let i = 0; i < XS.length; i++) for (const k of [28, 36, 52, 61]) {
      const s = Math.random() < 0.5 ? 1 : -1;
      if (i < XS.length - 1 && Math.random() < 0.3) this.bays.push({ x: XS[i] + k, z: ZS[j] + s * 6.95, yaw: (s * Math.PI) / 2, t: pick(MIX.slice(0, 8)), car: null, dead: 0 });
      if (j < ZS.length - 1 && Math.random() < 0.3) this.bays.push({ x: XS[i] + s * 6.95, z: ZS[j] + k, yaw: s > 0 ? Math.PI : 0, t: pick(i === 6 ? (['sports', 'super', 'muscle', 'sedan'] as CarType[]) : MIX.slice(0, 8)), car: null, dead: 0 });
    }
  }
  /** 0 red, 1 yellow, 2 green for traffic along z (axis 0) or x (axis 1) */
  phase(i: number, j: number, axis: number): number {
    const t = (this.time + ((i + j) % 2) * 9 + axis * 11) % 22;
    return t < 8 ? 2 : t < 10 ? 1 : 0;
  }
  private signals(): void {
    const S = this.g.city.signals, key = S.map((s) => this.phase(s.node % XS.length, (s.node / XS.length) | 0, s.axis)).join('');
    if (key === this.sig) return;
    this.sig = key;
    const M = new THREE.Matrix4(), c = new THREE.Color();
    S.forEach((s, n) => {
      const p = +key[n], rx = -s.fz, rz = s.fx, y = 0.15 + [6.15, 5.87, 5.58][p];
      if (p === 0) c.setRGB(4, 0.15, 0.1); else if (p === 1) c.setRGB(3.5, 1.7, 0.1); else c.setRGB(0.15, 3.4, 1);
      [3.9, 7.4].forEach((o, q) => {
        M.makeRotationY(Math.atan2(s.fx, s.fz)).setPosition(s.x - rx * o - s.fx * 0.2, y, s.z - rz * o - s.fz * 0.2);
        this.bulbs.setMatrixAt(n * 2 + q, M);
        this.bulbs.setColorAt(n * 2 + q, c);
      });
    });
    this.bulbs.instanceMatrix.needsUpdate = true;
    this.bulbs.instanceColor!.needsUpdate = true;
  }

  /** steer and throttle toward a point */
  static driveTo(c: Car, tx: number, tz: number, speed: number, dt: number): void {
    const err = wrap(Math.atan2(tx - c.x, tz - c.z) - c.yaw), f = c.fwd, k = c.ai;
    c.hand = false;
    if (k.rev > 0) {
      k.rev -= dt;
      c.throttle = -1;
      c.brake = 0;
      c.steer = clamp(err * 2, -1, 1);
      return;
    }
    c.steer = clamp(-err * 1.9 - c.yr * 0.12, -1, 1);
    const v = speed * clamp(1.25 - Math.abs(err) * 0.8, 0.25, 1);
    c.throttle = c.brake = 0;
    if (f < v - 0.5) c.throttle = clamp((v - f) * 0.35, 0.15, 1);
    else if (f > v + 1) c.brake = clamp((f - v) * 0.16, 0, 1);
    // wedged against something: back out
    k.stuck = speed > 3 && Math.abs(f) < 0.8 ? k.stuck + dt : Math.max(0, k.stuck - dt * 2);
    if (k.stuck > 1.5) { k.stuck = 0; k.rev = rand(0.8, 1.5); }
  }
  relane(c: Car): void { this.lanes.delete(c); }
  private laneOf(c: Car, aim?: { x: number; z: number }): Lane {
    const old = this.lanes.get(c);
    if (old) return old;
    const s = Math.sin(c.yaw), k = Math.cos(c.yaw);
    const near = (a: number[], v: number): number => a.reduce((b, q, i) => (Math.abs(q - v) < Math.abs(a[b] - v) ? i : b), 0);
    const ahead = (a: number[], v: number, d: number): number => { const n = d > 0 ? a.findIndex((q) => q > v) : a.length - 1 - [...a].reverse().findIndex((q) => q < v); return n < 0 || n >= a.length ? (d > 0 ? a.length - 1 : 0) : n; };
    const l: Lane = { dx: 0, dz: 0, i: near(XS, c.x), j: near(ZS, c.z), lane: Math.random() < 0.5 ? 1.9 : 5, nx: 0, nz: 0 };
    if (Math.abs(s) > Math.abs(k)) { l.dx = Math.sign(s); l.i = ahead(XS, c.x, l.dx); } else { l.dz = Math.sign(k) || 1; l.j = ahead(ZS, c.z, l.dz); }
    this.turn(l, aim);
    this.lanes.set(c, l);
    return l;
  }
  /** choose the exit at the node this lane runs into; aim biases it toward a goal */
  private turn(l: Lane, aim?: { x: number; z: number }): void {
    let best = -1e9;
    l.nx = -l.dx;
    l.nz = -l.dz;
    for (const [dx, dz] of [[l.dx, l.dz], [-l.dz, l.dx], [l.dz, -l.dx]]) {
      const i = l.i + dx, j = l.j + dz;
      if (i < 0 || j < 0 || i >= XS.length || j >= ZS.length) continue;
      const w = aim ? -Math.hypot(XS[i] - aim.x, ZS[j] - aim.z) : Math.random() + (dx === l.dx && dz === l.dz ? 0.55 : 0);
      if (w > best) { best = w; l.nx = dx; l.nz = dz; }
    }
    if (!aim && (l.nx !== l.dx || l.nz !== l.dz)) l.lane = l.nx === -l.dz && l.nz === l.dx ? 5 : 1.9;
  }
  /** follow the lane graph; obey = lights and headway */
  follow(c: Car, dt: number, cruise: number, obey: boolean, aim?: { x: number; z: number }): void {
    const l = this.laneOf(c, aim), X = XS[l.i], Z = ZS[l.j], D = (X - c.x) * l.dx + (Z - c.z) * l.dz;
    const st = l.nx === l.dx && l.nz === l.dz, off = (-l.nz * l.dx + l.nx * l.dz) * l.lane;
    let v = cruise;
    if (!st && D < 24) v = Math.min(v, obey ? 6.5 : 13);
    if (obey) {
      const p = this.phase(l.i, l.j, l.dx ? 1 : 0), gap = D - STOP;
      if (gap > -1.2 && (p === 0 || (p === 1 && gap > (c.fwd * c.fwd) / 14))) v = Math.min(v, gap < 0.6 ? 0 : Math.sqrt(10 * gap));
      v = Math.min(v, this.headway(c));
    }
    if (st ? D < 0 : D + off < (off < 0 ? 4.2 : 6.4)) {
      l.i = clamp(l.i + l.nx, 0, XS.length - 1);
      l.j = clamp(l.j + l.nz, 0, ZS.length - 1);
      l.dx = l.nx;
      l.dz = l.nz;
      this.turn(l, aim);
      return;
    }
    if (v < 0.3) { c.throttle = 0; c.brake = 1; c.ai.stuck = 0; return; }
    const La = 4.5 + Math.abs(c.fwd) * 0.42;
    Traffic.driveTo(c, l.dx ? c.x + l.dx * La : X - l.dz * l.lane, l.dz ? c.z + l.dz * La : Z + l.dx * l.lane, v, dt);
  }
  private headway(c: Car): number {
    const s = Math.sin(c.yaw), k = Math.cos(c.yaw), look = 6 + c.fwd * 1.5, g = this.g;
    let v = 99;
    c.ai.lx = 0;
    const test = (x: number, z: number, half: number, wid: number, of: number, pl: boolean): void => {
      const dx = x - c.x, dz = z - c.z, f = dx * s + dz * k;
      if (f < 0.5 || f > look + half + 3 || Math.abs(dx * k - dz * s) > wid) return;
      const gap = f - half - c.s.z1 - 1.6, q = gap < 0.2 ? 0 : gap * 0.9 + Math.max(0, of);
      if (q < v) { v = q; c.ai.lx = pl ? 1 : 0; }
    };
    for (const o of g.cars) if (o !== c) test(o.x, o.z, o.len / 2, c.s.w + o.s.w * 0.72, o.vx * s + o.vz * k, o === g.car || o.wreck || o.mode === 'idle');
    for (const p of g.ppl) if (!p.hidden && !p.dead && Math.abs(p.y - c.y) < 1.5) test(p.x, p.z, 0.3, c.s.w + 0.35, p.vx * s + p.vz * k, p === g.player);
    return v;
  }

  spawn(type: CarType, x: number, z: number, yaw: number, mode: CarMode, paint = type === 'taxi' ? TAXI : type === 'police' ? COPC : pick(PAINTS)): Car {
    const c = new Car(type, x, z, yaw, paint, this.g.city);
    c.mode = mode;
    c.occupied = mode === 'traffic' || mode === 'police' || mode === 'race';
    this.g.cars.push(c);
    return c;
  }
  free(x: number, z: number, r = 6): boolean { return !this.g.cars.some((c) => Math.hypot(c.x - x, c.z - z) < r); }
  /** a random lane position between two distances from the player, unseen when asked */
  roadSpot(min: number, max: number, unseen: boolean, toward = false): { x: number; z: number; yaw: number } | null {
    const g = this.g, f = g.focus;
    for (let n = 0; n < (toward ? 50 : 16); n++) {
      const i = (Math.random() * XS.length) | 0, j = (Math.random() * ZS.length) | 0, d = Math.random() < 0.5 ? 1 : -1, l = Math.random() < 0.5 ? 1.9 : 5, k = rand(HW + 6, 90 - HW - 6);
      let x: number, z: number, yaw: number;
      if (Math.random() < 0.5) {
        if (j === ZS.length - 1) continue;
        x = XS[i] - d * l; z = ZS[j] + k; yaw = d > 0 ? 0 : Math.PI;
      } else {
        if (i === XS.length - 1) continue;
        x = XS[i] + k; z = ZS[j] + d * l; yaw = (d * Math.PI) / 2;
      }
      const q = Math.hypot(x - f.x, z - f.z);
      if (toward && Math.sin(yaw) * (f.x - x) + Math.cos(yaw) * (f.z - z) < q * 0.5) continue;
      if (q < min || q > max || !this.free(x, z, 9) || (unseen && q < 130 && g.inView(x, 1, z, 3))) continue;
      return { x, z, yaw };
    }
    return null;
  }

  update(dt: number): void {
    const g = this.g, f = g.focus;
    this.time += dt;
    this.signals();
    this.spawnT -= dt;
    let n = 0;
    for (const c of g.cars) if (c.mode === 'traffic') n++;
    for (let q = g.fresh ? this.density : 1; q > 0 && this.spawnT < 0 && n < this.density; q--) {
      const s = this.roadSpot(g.fresh ? 22 : 55, 190, !g.fresh);
      if (!s) continue;
      const c = this.spawn(pick(MIX), s.x, s.z, s.yaw, 'traffic');
      c.ai.cruise = rand(9.5, 13.5);
      c.vx = Math.sin(s.yaw) * 8;
      c.vz = Math.cos(s.yaw) * 8;
      n++;
    }
    if (this.spawnT < 0) this.spawnT = 0.12;
    for (const k of this.bays) {
      const d = Math.hypot(k.x - f.x, k.z - f.z);
      if (k.car) {
        if (k.car.gone || k.car.mode !== 'parked') { k.car = null; k.dead = 60; } else if (d > 150) { k.car.gone = true; k.car = null; }
      } else if ((k.dead -= dt) < 0 && d < 125 && (d > 60 || g.fresh) && g.cars.length < 62 && this.free(k.x, k.z, 5)) k.car = this.spawn(k.t, k.x, k.z, k.yaw, 'parked');
    }
    for (const c of g.cars) {
      const d = Math.hypot(c.x - f.x, c.z - f.z), a = c.ai;
      if (c.wreck && c !== g.car && d > 70 && !g.inView(c.x, 1, c.z, 3)) c.gone = true;
      if (c.mode === 'idle' && d > 140 && c !== g.car && !c.tag) c.gone = true;
      if (c.mode !== 'traffic') continue;
      if (c.wreck) { c.mode = 'idle'; continue; }
      if (c.burn > 0 || c.hp < c.s.hp * 0.22) { g.crowd.driverOut(c, false); continue; }
      a.panic = Math.max(0, a.panic - dt);
      this.follow(c, dt, a.panic > 0 ? 24 : a.cruise * (g.sky.rain > 0.5 ? 0.85 : 1), a.panic <= 0);
      // horn, then impatience
      if (a.lx && c.speed < 1) { a.lz += dt; c.horn = a.lz > 1.4 && a.lz % 2.2 < 0.45 ? 1 : 0; if (a.lz > 7) { a.panic = 2.2; a.lz = 0; } } else a.lz = c.horn = 0;
      if (d > 215) c.gone = true;
    }
    for (const c of this.lanes.keys()) if (c.gone) this.lanes.delete(c);
  }
}
