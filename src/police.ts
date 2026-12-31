import * as THREE from 'three';
import type { Car } from './cars';
import { XS, ZS } from './city';
import type { Game } from './game';
import { Geo, hex } from './geo';
import { U, worldMat } from './mats';
import { COP, Human, SWAT } from './people';
import { T } from './tiles';
import { Traffic } from './traffic';
import { clamp, damp, rand, wrap } from './util';

const STEP = [0, 14, 48, 110, 200, 330];
export interface Heli { x: number; y: number; z: number; vx: number; vz: number; yaw: number; hp: number; dead: boolean; spin: number; cd: number; lx: number; lz: number }

/** wanted level, chase cars, foot cops, roadblocks and the helicopter */
export class Police {
  heat = 0;
  stars = 0;
  /** seconds since any officer last saw the player */
  unseen = 0;
  heli: Heli | null = null;
  arrest = 0;
  lastX = 0;
  lastZ = 0;
  private cd = 0;
  private block = 12;
  private hcd = 0;
  private mesh = new THREE.Group();
  private rotor: THREE.Mesh;
  private beam: THREE.Mesh;

  constructor(private g: Game) {
    const b = new Geo(), D = hex(0x10131c), W = hex(0xe8e8ee);
    b.box(-0.8, -0.8, -1.3, 0.8, 0.75, 1.3, { side: T.white, c: D });
    b.box(-0.68, -0.6, 1.3, 0.68, 0.55, 2.1, { side: T.darkglass });
    b.box(-0.82, -0.3, -0.9, 0.82, 0.1, 0.9, { side: T.white, c: W });
    b.beam([0, 0.3, -1.2], [0, 0.6, -5.2], 0.24, T.white, D, 0.12);
    b.box(-0.06, 0.4, -5.6, 0.06, 1.7, -5, { side: T.white, c: W });
    b.box(-0.9, 0.5, -4.9, 0.9, 0.58, -4.5, { side: T.white, c: D });
    for (const s of [-1, 1]) { b.beam([s * 0.9, -1.35, -1.4], [s * 0.9, -1.35, 1.6], 0.06, T.metal, D); for (const z of [-0.7, 0.8]) b.beam([s * 0.6, -0.7, z], [s * 0.9, -1.35, z], 0.05, T.metal, D); }
    b.cyl(0, 0, 0.75, 1.15, 0.12, 0.12, 6, T.metal, D);
    const body = new THREE.Mesh(b.build(), worldMat());
    body.castShadow = true;
    const r = new Geo();
    r.box(-5.2, 1.15, -0.14, 5.2, 1.19, 0.14, { side: T.white, c: D });
    r.box(-0.14, 1.15, -5.2, 0.14, 1.19, 5.2, { side: T.white, c: D });
    this.rotor = new THREE.Mesh(r.build(), worldMat());
    const cone = new THREE.ConeGeometry(1, 1, 20, 1, true).translate(0, -0.5, 0);
    this.beam = new THREE.Mesh(cone, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
      vertexShader: 'varying float h, d; void main(){ h = -position.y; vec4 p = modelViewMatrix * vec4(position, 1.0); d = -p.z; gl_Position = projectionMatrix * p; }',
      fragmentShader: 'varying float h, d; void main(){ gl_FragColor = vec4(vec3(0.75, 0.85, 1.0) * 0.045 * (1.0 - h * 0.7) * smoothstep(3.0, 14.0, d), 0.0); }',
    }));
    this.beam.frustumCulled = false;
    this.beam.renderOrder = 65;
    this.mesh.add(body, this.rotor);
    this.mesh.visible = this.beam.visible = false;
    g.pipe.scene.add(this.mesh, this.beam);
  }

  crime(n: number, needWitness = false): void {
    const g = this.g;
    if (g.missions.noHeat || g.player.dead) return;
    if (needWitness && !g.ppl.some((p) => p !== g.player && !p.dead && !p.hidden && Math.hypot(p.x - g.player.x, p.z - g.player.z) < 28)) return;
    this.heat = Math.min(420, this.heat + n);
    this.level();
  }
  assault(h: Human, dead: boolean): void {
    if (h.role === 'cop') this.crime(dead ? 42 : 14);
    else if (h.role === 'civ') this.crime(dead ? 20 : 7, !dead);
    else if (h.role === 'gang') this.crime(dead ? 4 : 0.5, true);
  }
  set(n: number): void { this.heat = Math.max(this.heat, STEP[n] + 1); this.level(); }
  private level(): void {
    let s = 0;
    while (s < 5 && this.heat >= STEP[s + 1]) s++;
    if (s > this.stars) { this.stars = s; this.unseen = 0; this.g.audio.star(); this.g.hud.starPulse = 1; this.lastX = this.g.player.x; this.lastZ = this.g.player.z; }
  }
  clear(): void {
    this.heat = this.stars = 0;
    this.unseen = 0;
    for (const p of this.g.ppl) if (p.role === 'cop' && !p.dead) { p.role = 'civ'; p.state = 'walk'; p.aim = false; p.gun = 'fist'; p.tx = p.x + 20; p.tz = p.z; }
    for (const c of this.g.cars) if (c.mode === 'police') { c.siren = false; c.mode = 'traffic'; c.ai.panic = 0; this.g.traffic.relane(c); }
  }
  /** seconds the player must stay hidden to lose the cops */
  get cool(): number { return 6 + this.stars * 4; }

  hitHeli(d: number): void {
    const h = this.heli;
    if (!h || h.dead) return;
    h.hp -= d;
    if (h.hp <= 0) { h.dead = true; h.cd = 0; this.crime(50); this.g.hud.toast('CHOPPER DOWN', '+$2500'); this.g.addCash(2500); }
  }

  private officer(x: number, z: number, swat: boolean): Human {
    const g = this.g, h = g.crowd.add(new Human(x, z, 0, swat ? SWAT : COP, 'cop', g.city));
    h.hp = swat ? 170 : 100;
    h.gun = swat ? (Math.random() < 0.5 ? 'rifle' : 'smg') : this.stars >= 3 && Math.random() < 0.35 ? 'shotgun' : 'pistol';
    h.cash = 0;
    return h;
  }
  private car(x: number, z: number, yaw: number): Car {
    const c = this.g.traffic.spawn('police', x, z, yaw, 'police');
    c.siren = true;
    c.tag = this.stars >= 4 && Math.random() < 0.6 ? 'swat' : 'cop';
    return c;
  }
  private bail(c: Car): void {
    const s = Math.sin(c.yaw), k = Math.cos(c.yaw), swat = c.tag === 'swat';
    c.mode = 'idle';
    c.occupied = false;
    c.throttle = 0;
    c.brake = 1;
    c.tag = '';
    for (const q of swat ? [-1, 1, -1.8] : [-1, 1]) { const w = c.s.w + 0.6; this.officer(c.x + k * w * Math.sign(q) - s * (Math.abs(q) - 1) * 2, c.z - s * w * Math.sign(q) - k * (Math.abs(q) - 1) * 2, swat).yaw = c.yaw; }
  }

  update(dt: number): void {
    const g = this.g, P = g.player, tx = P.x, tz = P.z, spd = g.car?.speed ?? P.gait;
    let seen = false;
    const sees = (x: number, y: number, z: number, r: number): boolean => Math.hypot(x - tx, z - tz) < r && g.city.col.clear(x, y, z, tx, P.y + 1.3, tz);
    let cars = 0, foot = 0;
    for (const c of g.cars) if (c.mode === 'police') { cars++; if (this.stars && !seen && sees(c.x, c.y + 1.3, c.z, 62)) seen = true; }
    for (const p of g.ppl) if (p.role === 'cop' && !p.dead) { foot++; if (this.stars && !seen && !p.ragdoll && sees(p.x, p.y + 1.6, p.z, 50)) seen = true; }
    if (this.heli && !this.heli.dead && !seen && sees(this.heli.x, this.heli.y, this.heli.z, 75)) seen = true;
    if (seen) { this.unseen = 0; this.lastX = tx; this.lastZ = tz; } else this.unseen += dt;
    if (this.stars && this.unseen > this.cool && !P.dead) { this.clear(); g.hud.toast('YOU LOST THEM', ''); }
    if (!this.stars) this.heat = Math.max(0, this.heat - dt * 1.2);

    // reinforcements
    this.cd -= dt;
    const want = [0, 1, 2, 4, 5, 6][this.stars];
    if (this.stars && this.cd < 0 && cars < want && foot < 12 && !P.dead) {
      this.cd = (cars ? rand(2, 4) : 1) - this.stars * 0.25;
      const s = g.traffic.roadSpot(55, 115, true, true);
      if (s) { const c = this.car(s.x, s.z, s.yaw); c.vx = Math.sin(s.yaw) * 14; c.vz = Math.cos(s.yaw) * 14; }
    }
    // roadblock across the street ahead of a fast car
    this.block -= dt;
    if (this.stars >= 3 && g.car && spd > 14 && this.block < 0) {
      const c = g.car, ax = Math.abs(c.vx) > Math.abs(c.vz), d = Math.sign(ax ? c.vx : c.vz), near = (a: number[], v: number): number => a.reduce((b, q) => (Math.abs(q - v) < Math.abs(b - v) ? q : b));
      const x = ax ? c.x + d * 95 : near(XS, c.x), z = ax ? near(ZS, c.z) : c.z + d * 95;
      if (g.city.onRoad(x, z) && Math.abs(ax ? c.z - z : c.x - x) < 9 && g.traffic.free(x, z, 9)) {
        this.block = 24;
        for (const o of [-3.6, 3.6]) {
          const q = this.car(ax ? x : x + o, ax ? z + o : z, ax ? rand(-0.2, 0.2) : Math.PI / 2 + rand(-0.2, 0.2));
          this.bail(q);
          q.siren = true;
        }
      } else this.block = 3;
    }

    let grab = false;
    for (const c of g.cars) {
      if (c.mode !== 'police') { if (c.type === 'police' && c.mode === 'idle' && !this.stars) c.siren = false; continue; }
      if (c.wreck) { c.mode = 'idle'; continue; }
      if (c.burn > 0) { this.bail(c); continue; }
      const dx = this.lastX - c.x, dz = this.lastZ - c.z, d = Math.hypot(dx, dz);
      if (d > 210) { c.gone = true; continue; }
      const los = d < 60 && g.city.col.clear(c.x, 1.2, c.z, this.lastX, 1.2, this.lastZ);
      if (los || d < 14) {
        g.traffic.relane(c);
        if (!g.car && d < 17) { if (c.speed < 5) this.bail(c); else { c.throttle = 0; c.brake = 1; c.steer = 0; } continue; }
        if (g.car && spd < 2.5 && d < 11) { c.ai.lz += dt; if (c.ai.lz > 0.7) { c.ai.lz = 0; this.bail(c); continue; } } else c.ai.lz = 0;
        // flank rather than queue up behind
        const lead = clamp(d / 22, 0, 1.1), side = (c.id % 2 ? 1 : -1) * clamp(d * 0.12, 0, 3);
        const gx = this.lastX + (g.car?.vx ?? 0) * lead + (dz / d) * side, gz = this.lastZ + (g.car?.vz ?? 0) * lead - (dx / d) * side;
        Traffic.driveTo(c, gx, gz, g.car ? Math.max(16, spd + 9) : 16, dt);
      } else g.traffic.follow(c, dt, 27, false, { x: this.lastX, z: this.lastZ });
    }
    for (const h of g.ppl) {
      if (h.role !== 'cop' || h.dead || h.ragdoll) continue;
      const d = Math.hypot(tx - h.x, tz - h.z);
      if (d > 120) { h.gone = true; continue; }
      if (P.dead || !this.stars) { h.aim = false; h.move(dt, 0, 0, g.city); h.pose(dt); continue; }
      // one star is an arrest; guns come out at two, or if you draw first
      const calm = this.stars === 1 && !(P.aim && P.gun !== 'fist');
      if (d < 1.9 && spd < 2.5 && this.stars <= 2) { grab = true; h.aim = true; h.face(Math.atan2(tx - h.x, tz - h.z), dt); h.move(dt, 0, 0, g.city); } else if (calm || (this.stars === 2 && d < 6 && spd < 1)) { h.aim = d < 10; g.crowd.walk(h, dt, tx, tz, 5.9); } else g.crowd.fight(h, P, dt, this.stars >= 4 ? 0.24 : 0.2);
      h.pose(dt);
    }
    this.arrest = grab ? this.arrest + dt : Math.max(0, this.arrest - dt * 2);
    if (this.arrest > 1.5 && !P.dead) { this.arrest = 0; g.busted(); }
    this.chopper(dt, seen);
  }

  private chopper(dt: number, seen: boolean): void {
    const g = this.g, P = g.player;
    this.hcd -= dt;
    if (!this.heli && this.stars >= 3 && this.hcd < 0) { const a = rand(0, 6.28); this.heli = { x: P.x + Math.cos(a) * 170, y: 55, z: P.z + Math.sin(a) * 170, vx: 0, vz: 0, yaw: 0, hp: 420, dead: false, spin: 0, cd: 2, lx: P.x, lz: P.z }; }
    const h = this.heli;
    this.mesh.visible = !!h;
    this.beam.visible = false;
    if (!h) return;
    if (h.dead) {
      h.spin += dt * 5;
      h.yaw += h.spin * dt;
      h.cd += dt;
      h.y -= (4 + h.cd * 9) * dt;
      h.x += h.vx * dt;
      h.z += h.vz * dt;
      g.fx.fire(h.x, h.y, h.z, 2);
      g.fx.smoke(h.x, h.y + 1, h.z, 2, 0.04);
      if (h.y < Math.max(0.5, g.city.groundY(h.x, h.z, h.y + 2))) { g.combat.boom(h.x, Math.max(0, h.y), h.z, 1.5, null); this.heli = null; this.hcd = 45; }
    } else {
      const away = this.stars < 3, t = U.uTime.value * 0.35, gx = away ? h.x + 80 : this.lastX + Math.cos(t) * 20, gz = away ? h.z + 80 : this.lastZ + Math.sin(t) * 20;
      const roof = g.city.col.top(h.x + h.vx * 0.8, h.z + h.vz * 0.8, 300), gy = Math.max(27, roof + 14, away ? 80 : 0);
      h.vx += clamp((gx - h.x) * 0.9 - h.vx * 1.3, -16, 16) * dt;
      h.vz += clamp((gz - h.z) * 0.9 - h.vz * 1.3, -16, 16) * dt;
      const v = Math.hypot(h.vx, h.vz), m = Math.min(1, 34 / (v || 1));
      h.x += h.vx * m * dt;
      h.z += h.vz * m * dt;
      h.y += clamp(gy - h.y, -9, 9) * dt * 1.4;
      h.yaw += wrap(Math.atan2(this.lastX - h.x, this.lastZ - h.z) - h.yaw) * damp(2.5, dt);
      if (away && Math.hypot(h.x - P.x, h.z - P.z) > 230) { this.heli = null; this.hcd = 15; return; }
      if (!away) {
        const k = damp(seen ? 4 : 1.2, dt), wob = seen ? 0 : 9;
        h.lx += (this.lastX + Math.sin(t * 5) * wob - h.lx) * k;
        h.lz += (this.lastZ + Math.cos(t * 4) * wob - h.lz) * k;
        const dx = h.lx - h.x, dy = -h.y, dz = h.lz - h.z, l = Math.hypot(dx, dy, dz);
        this.beam.visible = true;
        this.beam.position.set(h.x, h.y - 0.8, h.z);
        this.beam.scale.set(4, l, 4);
        this.beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), new THREE.Vector3(dx / l, dy / l, dz / l));
        g.fx.light(h.x, h.y - 1, h.z, l * 1.5, [0.85, 0.95, 1.1], 1.1 * (0.35 + U.uNight.value * 0.65), 0.985, dx / l, dy / l, dz / l);
        h.cd -= dt;
        if (this.stars >= 4 && seen && h.cd < 0 && !P.dead) {
          h.cd = Math.random() < 0.12 ? rand(1.5, 3) : 0.13;
          const e = 2.4, ax = P.x + rand(-e, e), az = P.z + rand(-e, e), bx = ax - h.x, by = P.y + 0.6 - h.y, bz = az - h.z, q = Math.hypot(bx, by, bz), c = g.combat.cast(h.x, h.y - 1.2, h.z, bx / q, by / q, bz / q, 90, null);
          const hx = h.x + (bx / q) * c.t, hy = h.y + (by / q) * c.t, hz = h.z + (bz / q) * c.t;
          g.fx.tracer(h.x, h.y - 1.2, h.z, hx, hy, hz);
          g.fx.sparks(hx, hy, hz, 0, 1, 0, 3);
          g.audio.shot('rifle', h.x, h.z);
          if (c.human) g.combat.hurt(c.human, 6, null, 0, 0, 0, false);
          if (c.car) { c.car.damage(14); if (c.car === g.car && Math.random() < 0.25) g.playerHurt(4, null); }
        }
      }
      if (Math.sin(U.uTime.value * 7) > 0.6) g.fx.corona(h.x, h.y - 1, h.z, 1.4, [1, 0.05, 0.05], 1.4);
    }
    this.mesh.position.set(h.x, h.y, h.z);
    this.mesh.rotation.set(clamp(Math.hypot(h.vx, h.vz) * 0.012, 0, 0.35), h.yaw, h.dead ? Math.sin(h.cd * 5) * 0.4 : 0, 'YXZ');
    this.rotor.rotation.y += dt * 31;
  }
  get heliNear(): number { const h = this.heli, p = this.g.player; return h ? clamp(1 - Math.hypot(h.x - p.x, h.z - p.z) / 130, 0, 1) : 0; }
}
