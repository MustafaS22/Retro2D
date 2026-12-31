import * as THREE from 'three';
import { Car, PAINTS, type CarMode, type CarType } from './cars';
import type { Game } from './game';
import { hex } from './geo';
import type { Edge } from './roads';
import { clamp, lerp, pick, rand, wrap } from './util';

const TAXI = hex(0xf6b81a), COPC = hex(0x15171f);
const MIX: CarType[] = ['sedan', 'sedan', 'sedan', 'hatch', 'hatch', 'muscle', 'suv', 'suv', 'van', 'truck', 'taxi', 'taxi', 'sports', 'super'];
/** distance from the end of a street to a stopped car's centre, leaving the crosswalk clear */
const STOP = 6.6;

/** where a driver is going: a line through this street, the junction, and the next street */
interface Lane {
  p: { x: number; z: number; k: number }[];
  i: number;
  /** the street being driven, its direction and where on the line it ends */
  e: Edge; dir: 1 | -1; end: number;
  /** the street after the junction, and where on the line it starts */
  n: Edge; ndir: 1 | -1; start: number; nend: number;
  ax: number; az: number;
}
/** lane centres, measured from the middle of the road */
const lanes = (e: Edge): number[] => (e.hw >= 8 ? [1.9, 5] : [e.hw * 0.37]);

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
    // kerbside parking down both sides of ordinary streets
    for (const e of g.city.net.edges) {
      if (e.fast || e.road.name === 'COLUMBUS CIRCLE') continue;
      const mix = e.road.name === 'OCEAN DRIVE' ? (['sports', 'super', 'muscle', 'sedan'] as CarType[]) : MIX.slice(0, 8);
      for (const side of [-1, 1]) for (let s = e.ta + 11; s < e.len - e.tb - 11; s += 8.5) {
        if (Math.random() > 0.3) continue;
        const p = g.city.net.at(e, s), o = side * (e.hw - 1.05);
        this.bays.push({ x: p.x - p.tz * o, z: p.z + p.tx * o, yaw: Math.atan2(p.tx * side, p.tz * side), t: pick(mix), car: null, dead: 0 });
      }
    }
  }
  /** 0 red, 1 yellow, 2 green for one of a junction's two phases */
  phase(node: number, axis: number): number {
    const t = (this.time + (node % 2) * 9 + axis * 11) % 22;
    return t < 8 ? 2 : t < 10 ? 1 : 0;
  }
  private signals(): void {
    const S = this.g.city.signals, key = S.map((s) => this.phase(s.node, s.axis)).join('');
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
  /** points down one lane of a street, in driving order */
  private strip(e: Edge, dir: 1 | -1, s0: number, s1: number, lane: number): Lane['p'] {
    const out: Lane['p'] = [], n = Math.max(1, Math.ceil(Math.abs(s1 - s0) / 4)), o = lane * dir;
    for (let i = 0; i <= n; i++) { const p = this.g.city.net.at(e, lerp(s0, s1, i / n)); out.push({ x: p.x - p.tz * o, z: p.z + p.tx * o, k: 0 }); }
    return out;
  }
  private laneOf(c: Car, aim?: { x: number; z: number }): Lane {
    const old = this.lanes.get(c);
    if (old) return old;
    const N = this.g.city.net, q = N.near(c.x, c.z, c.y), e = q.e, t = N.at(e, q.s), dir: 1 | -1 = t.tx * Math.sin(c.yaw) + t.tz * Math.cos(c.yaw) >= 0 ? 1 : -1;
    const ls = lanes(e), here = q.d * q.side * dir, lane = ls.reduce((a, b) => (Math.abs(b - here) < Math.abs(a - here) ? b : a));
    const p = this.strip(e, dir, q.s, dir > 0 ? Math.max(q.s, e.len - e.tb) : Math.min(q.s, e.ta), lane);
    const l: Lane = { p, i: 0, e, dir, end: p.length - 1, n: e, ndir: dir, start: 0, nend: 0, ax: aim?.x ?? 0, az: aim?.z ?? 0 };
    this.turn(l, aim);
    this.lanes.set(c, l);
    return l;
  }
  /** choose the street after the next junction and extend the line through it; aim biases the choice toward a goal */
  private turn(l: Lane, aim?: { x: number; z: number }): void {
    const N = this.g.city.net, node = l.dir > 0 ? l.e.b : l.e.a, out = N.nodes[node].out, back = out.find((o) => o.e === l.e.id && o.end === (l.dir > 0 ? 1 : 0))!;
    const goal = aim ? N.near(aim.x, aim.z) : null;
    let best = -1e9, pickd = back;
    for (const o of out) {
      if (o === back) continue;
      const e = N.edges[o.e], straight = -Math.cos(o.ang - back.ang);
      const w = goal ? -(e === goal.e ? (o.end ? e.len - goal.s : goal.s) : e.len + N.toward(o.end ? e.a : e.b, goal)) : Math.random() + straight * 0.45 - (straight < -0.4 ? 2 : 0);
      if (w > best) { best = w; pickd = o; }
    }
    l.p.length = l.end + 1;
    l.n = N.edges[pickd.e];
    l.ndir = pickd.end ? -1 : 1;
    if (aim) { l.ax = aim.x; l.az = aim.z; }
    // which way the turn goes decides the lane: right turns hug the kerb
    const rel = Math.sin(pickd.ang - (back.ang + Math.PI)), ls = lanes(l.n), lane = rel < -0.35 ? ls[ls.length - 1] : rel > 0.35 ? ls[0] : pick(ls);
    const e = l.n, s0 = l.ndir > 0 ? Math.min(e.ta, e.len / 2) : Math.max(e.len - e.tb, e.len / 2), s1 = l.ndir > 0 ? Math.max(e.len - e.tb, e.len / 2) : Math.min(e.ta, e.len / 2), next = this.strip(e, l.ndir, s0, s1, lane);
    const a = l.p[l.p.length - 1], b = next[0], A = N.at(l.e, l.dir > 0 ? l.e.len - l.e.tb : l.e.ta), B = N.at(e, s0), d = Math.hypot(b.x - a.x, b.z - a.z), r = d * 0.42, m = Math.max(2, Math.ceil(d / 3));
    // cubic through the junction, tangent to both lanes
    const c1x = a.x + A.tx * l.dir * r, c1z = a.z + A.tz * l.dir * r, c2x = b.x - B.tx * l.ndir * r, c2z = b.z - B.tz * l.ndir * r;
    for (let i = 1; i < m; i++) { const t = i / m, u = 1 - t, w0 = u * u * u, w1 = 3 * u * u * t, w2 = 3 * u * t * t, w3 = t * t * t; l.p.push({ x: w0 * a.x + w1 * c1x + w2 * c2x + w3 * b.x, z: w0 * a.z + w1 * c1z + w2 * c2z + w3 * b.z, k: 0 }); }
    l.start = l.p.length;
    l.p.push(...next);
    l.nend = l.p.length - 1;
    // bend at each point, for cornering speed
    for (let i = Math.max(1, l.end - 1); i < l.p.length - 1; i++) {
      const p = l.p[i - 1], q = l.p[i], w = l.p[i + 1], d1 = Math.hypot(q.x - p.x, q.z - p.z), d2 = Math.hypot(w.x - q.x, w.z - q.z);
      q.k = d1 + d2 < 0.5 ? 0 : Math.abs(wrap(Math.atan2(w.x - q.x, w.z - q.z) - Math.atan2(q.x - p.x, q.z - p.z))) / ((d1 + d2) / 2);
    }
  }
  /** drive the line; obey = lights and headway */
  follow(c: Car, dt: number, cruise: number, obey: boolean, aim?: { x: number; z: number }): void {
    let l = this.laneOf(c, aim);
    // the goal moved before we were committed: pick the exit again
    if (aim && l.i < l.end - 1 && Math.hypot(aim.x - l.ax, aim.z - l.az) > 25) this.turn(l, aim);
    let b = 1e9, at = l.i;
    for (let i = Math.max(0, l.i - 2); i < Math.min(l.p.length, l.i + 9); i++) { const d = Math.hypot(l.p[i].x - c.x, l.p[i].z - c.z); if (d < b) { b = d; at = i; } }
    if (b > 16) { this.relane(c); l = this.laneOf(c, aim); at = 0; }
    l.i = at;
    if (l.i >= l.start && l.start > 0) {
      // through the junction: the next street becomes this one
      l.p.splice(0, l.start);
      l.i -= l.start;
      l.end = l.nend - l.start;
      l.e = l.n;
      l.dir = l.ndir;
      l.start = 0;
      this.turn(l, aim);
    }
    // look ahead for bends, the stop line and a steering target
    const La = 4.5 + Math.abs(c.fwd) * 0.42, grip = obey ? 4.2 : 20, stop = obey ? 5 : 12;
    let v = cruise, d = 0, toEnd = 1e9, tx = 0, tz = 0, got = false;
    for (let i = l.i; i < l.p.length; i++) {
      const p = l.p[i];
      if (i > l.i) d += Math.hypot(p.x - l.p[i - 1].x, p.z - l.p[i - 1].z);
      if (i === l.end) toEnd = d;
      if (p.k > 0.004) v = Math.min(v, Math.sqrt(grip / p.k + 2 * stop * Math.max(0, d - 3)));
      if (!got && d >= La) { tx = p.x; tz = p.z; got = true; }
      if (d > 70) break;
    }
    if (!got) { const p = l.p[l.p.length - 1]; tx = p.x; tz = p.z; }
    if (obey) {
      const N = this.g.city.net, id = l.dir > 0 ? l.e.b : l.e.a, node = N.nodes[id];
      if (node.lights && toEnd < 1e8) {
        const out = node.out.find((o) => o.e === l.e.id && o.end === (l.dir > 0 ? 1 : 0))!, p = this.phase(id, out.axis), gap = toEnd - STOP;
        if (gap > -1.5 && (p === 0 || (p === 1 && gap > (c.fwd * c.fwd) / 14))) v = Math.min(v, gap < 0.6 ? 0 : Math.sqrt(10 * gap));
      }
      v = Math.min(v, this.headway(c));
    }
    if (v < 0.3) { c.throttle = 0; c.brake = 1; c.ai.stuck = 0; return; }
    Traffic.driveTo(c, tx, tz, v, dt);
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
    for (const o of g.cars) if (o !== c && Math.abs(o.y - c.y) < 3) test(o.x, o.z, o.len / 2, c.s.w + o.s.w * 0.72, o.vx * s + o.vz * k, o === g.car || o.wreck || o.mode === 'idle');
    for (const p of g.ppl) if (!p.hidden && !p.dead && Math.abs(p.y - c.y) < 1.5) test(p.x, p.z, 0.3, c.s.w + 0.35, p.vx * s + p.vz * k, p === g.player);
    return v;
  }

  spawn(type: CarType, x: number, z: number, yaw: number, mode: CarMode, paint = type === 'taxi' ? TAXI : type === 'police' ? COPC : pick(PAINTS), y = 0): Car {
    const c = new Car(type, x, z, yaw, paint, this.g.city);
    if (y > 0.5) c.y = this.g.city.groundY(x, z, y);
    c.mode = mode;
    c.occupied = mode === 'traffic' || mode === 'police' || mode === 'race';
    this.g.cars.push(c);
    return c;
  }
  free(x: number, z: number, r = 6): boolean { return !this.g.cars.some((c) => Math.hypot(c.x - x, c.z - z) < r); }
  /** a random lane position between two distances from the player, unseen when asked */
  roadSpot(min: number, max: number, unseen: boolean, toward = false): { x: number; z: number; yaw: number; y: number } | null {
    const g = this.g, f = g.focus, N = g.city.net;
    for (let n = 0; n < (toward ? 60 : 24); n++) {
      const e = pick(N.edges), dir = Math.random() < 0.5 ? 1 : -1, s = rand(e.ta + 2, e.len - e.tb - 2);
      if (e.len - e.ta - e.tb < 16 || Math.random() * 170 > e.len) continue;
      const p = N.at(e, s), o = pick(lanes(e)) * dir, x = p.x - p.tz * o, z = p.z + p.tx * o, yaw = Math.atan2(p.tx * dir, p.tz * dir), q = Math.hypot(x - f.x, z - f.z), y = N.deckAt(e, s);
      if (toward && Math.sin(yaw) * (f.x - x) + Math.cos(yaw) * (f.z - z) < q * 0.4) continue;
      if (q < min || q > max || !this.free(x, z, 9) || (unseen && q < 130 && g.inView(x, y + 1, z, 3))) continue;
      return { x, z, yaw, y };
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
      const c = this.spawn(pick(MIX), s.x, s.z, s.yaw, 'traffic', undefined, s.y);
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
