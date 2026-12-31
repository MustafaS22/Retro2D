import { Pickups } from './systems/pickups';
import * as THREE from 'three';
import { CAM_YAW, LOW_END, ZOOM_LEVELS, ZOOM_MAX, ZOOM_MIN } from './config';
import { Input, TouchControls } from './core/input';
import { Drv, type Vehicle } from './entities/vehicle';
import { BeamBatch, DecalBatch, GlowBatch, Particles, PK, ShadowBatch, TrafficLights } from './render/effects';
import { makeWaterMaterial, makeWorldMaterial } from './render/materials';
import { PixelRenderer } from './render/pixelRenderer';
import { SpriteAtlas, SpriteBatch, createSpriteMaterial } from './render/sprites';
import { Bullets } from './systems/bullets';
import { DayNight } from './systems/daynight';
import { Missions } from './systems/missions';
import { Nav } from './world/nav';
import { PS, PedManager, pushHuman } from './systems/peds';
import { PoliceManager } from './systems/police';
import { VehicleManager } from './systems/vehicles';
import { Hud } from './ui/hud';
import { Minimap } from './ui/minimap';
import { BigMap } from './ui/bigmap';
import { clamp, rand } from './util/math';
import { City, Probe } from './world/city';
import { WeaponWheel } from './ui/wheel';
import { GameAudio } from './core/audio';

interface Weapon {
  name: string;
  rate: number;
  dmg: number;
  speed: number;
  spread: number;
}
const WEAPONS: Weapon[] = [
  { name: 'FISTS', rate: 0.38, dmg: 30, speed: 0, spread: 0 },
  { name: 'PISTOL', rate: 0.26, dmg: 26, speed: 58, spread: 0.03 },
  { name: 'SMG', rate: 0.085, dmg: 13, speed: 62, spread: 0.1 },
  { name: 'ROCKET', rate: 1.1, dmg: 0, speed: 30, spread: 0 },
  { name: 'SHOTGUN', rate: 0.72, dmg: 15, speed: 52, spread: 0.2 },
];

export class Player {
  onFoot = true;
  dead = false;
  hp = 100;
  maxHp = 100;
  weapon = 1;
  ammo = [Infinity, Infinity, 300, 8, 24];
  dx = 0;
  dz = 1;
  vx = 0;
  vz = 0;
  anim = 0;
  moving = false;
  fireCd = 0;
  deadT = 0;
  hitT = 0;
  regenT = 0;
  weaponLabel(): string {
    const a = this.ammo[this.weapon];
    return WEAPONS[this.weapon].name + (this.weapon === 0 ? '' : ' ' + (a === Infinity ? '∞' : a));
  }
  refillAmmo(): void {
    this.ammo[2] = 300;
    this.ammo[3] = 8;
    this.ammo[4] = 24;
  }
}

/** Owns every system and runs the simulation + frame assembly. */
export class Game {
  readonly renderer: PixelRenderer;
  readonly city = new City();
  readonly input = new Input();
  readonly audio = new GameAudio();
  /** set by the vehicle system each frame the player's car is skidding (0..1) */
  skid = 0;
  readonly player = new Player();
  readonly dayNight = new DayNight();
  readonly atlas: SpriteAtlas;
  readonly sprites: SpriteBatch;
  readonly shadows = new ShadowBatch(620);
  readonly glow = new GlowBatch(1500);
  readonly skids = new DecalBatch(900);
  readonly beams = new BeamBatch(12);
  readonly particles = new Particles(480);
  readonly pickups = new Pickups(this);
  readonly tlights: TrafficLights;
  readonly hud: Hud;
  readonly minimap: Minimap;
  readonly bigmap: BigMap;
  readonly vehicles: VehicleManager;
  readonly peds: PedManager;
  readonly police: PoliceManager;
  readonly bullets: Bullets;
  readonly missions: Missions;
  readonly nav = new Nav();
  private navT = 0;

  time = 0;
  cash = 0;
  px = 0;
  py = 0;
  pz = 0;
  pvx = 0;
  pvz = 0;
  playerVeh: Vehicle | null = null;
  lightBudget = 0;
  /** entity-count multiplier (1 = desktop, ~0.7 on phones, lowered further by the frame-time governor) */
  density = LOW_END ? 0.7 : 1;

  private touch: TouchControls;
  private probe = new Probe();
  private hitStopT = 0;
  private flashT = 0;
  private flashX = 0;
  private flashZ = 0;
  private zoomIdx = 1;
  private zoomBase = ZOOM_LEVELS[1];
  private zoomCur = ZOOM_LEVELS[1];
  private camX = 0;
  private camZ = 0;
  private shakeMag = 0;
  private casterY: number[] = [];
  private shear = { x: 0, z: 0 };

  constructor(host: HTMLElement) {
    this.renderer = new PixelRenderer(host);
    const scene = this.renderer.scene;

    const geo = this.city.build();
    const world = new THREE.Mesh(geo, makeWorldMaterial(true));
    world.frustumCulled = false;
    scene.add(world);
    const water = new THREE.Mesh(this.city.waterGeo!, makeWaterMaterial());
    water.frustumCulled = false;
    scene.add(water);

    this.atlas = new SpriteAtlas();
    const smat = createSpriteMaterial();
    // static trees + bushes: one batch, written once
    const trees = new SpriteBatch(this.city.trees.length + this.city.bushes.length + 8, smat);
    trees.begin();
    for (const t of this.city.trees) {
      const f = this.atlas.frames[this.atlas.treeFrames[t.f]];
      trees.add(f, t.x, this.city.groundY(t.x, t.z), t.z, 1, (t.x * 7 + t.z * 3) % 2 > 1);
    }
    for (const b of this.city.bushes) trees.add(this.atlas.frames[this.atlas.bushFrame], b.x, this.city.groundY(b.x, b.z), b.z, 1, false);
    trees.end();
    scene.add(trees.mesh);
    this.sprites = new SpriteBatch(220, smat);
    scene.add(this.sprites.mesh);

    scene.add(this.skids.mesh);
    scene.add(this.shadows.mesh);
    scene.add(this.glow.mesh);
    scene.add(this.beams.mesh);
    scene.add(this.particles.mesh);
    this.tlights = new TrafficLights(this.city);
    scene.add(this.tlights.mesh);

    for (const l of this.city.lamps) this.glow.addStatic(l.gx, 0.1, l.gz, 10.5, 10.5, 0.8, 0.66, 0.36);
    for (const c of this.city.casters) this.casterY.push(this.city.groundY(c.x, c.z) + 0.03);

    this.px = this.city.spawn.x;
    this.pz = this.city.spawn.z;
    this.py = this.city.groundY(this.px, this.pz);
    this.camX = this.px;
    this.camZ = this.pz;

    this.police = new PoliceManager(this);
    this.vehicles = new VehicleManager(this);
    scene.add(this.vehicles.group);
    this.peds = new PedManager(this);
    this.bullets = new Bullets(this);
    scene.add(this.bullets.mesh);
    this.missions = new Missions(this);

    this.touch = new TouchControls(this.input);
    this.hud = new Hud();
    this.wheel = new WeaponWheel(
      () => WEAPONS.map((w, i) => ({ name: w.name, ammo: this.player.ammo[i] })),
      () => this.player.weapon,
      (i) => this.selectWeapon(i),
      () => this.input.triggerSwap(),
    );
    this.minimap = new Minimap(document.getElementById('minimap') as HTMLCanvasElement, this.city);
    this.bigmap = new BigMap(this, document.getElementById('minimap') as HTMLCanvasElement);

    const q = new URLSearchParams(location.search);
    const t = q.get('time');
    this.dayNight.hour = t ? parseFloat(t) : 8;
    this.dayNight.apply();

    this.vehicles.populate();
    this.peds.populate();
    void this.touch;
  }

  // ------------------------------------------------------------ utilities
  say(name: string, text: string): void {
    this.hud.say(name, text);
  }

  readonly wheel!: WeaponWheel;
  selectWeapon(i: number): void {
    if (this.player.ammo[i] <= 0) return;
    this.player.weapon = i;
    this.toast(WEAPONS[i].name);
  }

  toast(msg: string): void {
    this.hud.toast(msg);
  }
  addCash(n: number): void {
    this.cash = Math.max(0, this.cash + n);
    if (n > 0) this.audio.cash();
  }
  shake(m: number): void {
    this.shakeMag = Math.max(this.shakeMag, m);
    if (m >= 0.3) this.audio.thud(Math.min(1, m));
  }
  onVehicleLanded(v: Vehicle): void {
    this.missions.onLanded(v);
  }
  headingScreen(): number {
    let hx: number;
    let hz: number;
    if (this.playerVeh && !this.player.onFoot) {
      hx = Math.sin(this.playerVeh.yaw);
      hz = Math.cos(this.playerVeh.yaw);
    } else {
      hx = this.player.dx;
      hz = this.player.dz;
    }
    const sx = hx * Math.cos(CAM_YAW) - hz * Math.sin(CAM_YAW);
    const sy = -hx * Math.sin(CAM_YAW) - hz * Math.cos(CAM_YAW);
    return Math.atan2(sx, sy);
  }

  // ----------------------------------------------------------------- update
  /** freeze the sim for a few frames on a hard impact (it keeps ticking at ~8% speed) */
  private combo = 0;
  private comboT = 0;
  private hmEl: HTMLElement | null = null;
  /** crosshair-style feedback when the player's shot lands; kills pop a combo counter */
  hitMarker(kill: boolean): void {
    if (!this.hmEl) {
      this.hmEl = document.createElement('div');
      this.hmEl.id = 'hitmarker';
      document.getElementById('app')!.appendChild(this.hmEl);
    }
    const el = this.hmEl;
    el.className = '';
    void el.offsetWidth;
    el.className = kill ? 'kill' : 'hit';
    if (kill) {
      this.combo = this.comboT > 0 ? this.combo + 1 : 1;
      this.comboT = 4;
      this.hitStop(0.05);
      this.shake(0.18);
      if (this.combo > 1) this.toast(`${this.combo}x COMBO`);
    }
  }
  comboMul(): number {
    return this.comboT > 0 ? Math.min(5, 1 + Math.floor(this.combo / 2)) : 1;
  }

  hitStop(sec: number): void {
    this.hitStopT = Math.max(this.hitStopT, sec);
  }

  /** bright 1-frame muzzle burst + forward sparks; the ground glow lasts a few frames */
  muzzleFlash(x: number, y: number, z: number, dx: number, dz: number): void {
    const ps = this.particles;
    ps.spawn(PK.Fire, x, y, z, dx * 2, 0.2, dz * 2, 0.07, 0.95, 0.35, 0xfff4b0);
    ps.spawn(PK.Spark, x + dx * 0.3, y, z + dz * 0.3, dx * 9, rand(-0.5, 1), dz * 9, 0.09, 0.32, 0.05, 0xffffff);
    ps.spawn(PK.Spark, x, y, z, dx * 6 + dz * 2.5, rand(0, 1), dz * 6 - dx * 2.5, 0.08, 0.25, 0.04, 0xffe08a);
    ps.spawn(PK.Spark, x, y, z, dx * 6 - dz * 2.5, rand(0, 1), dz * 6 + dx * 2.5, 0.08, 0.25, 0.04, 0xffe08a);
    this.flashT = 0.07;
    this.flashX = x;
    this.flashZ = z;
  }

  update(dtReal: number): void {
    this.wheel.update();
    {
      const pv = this.playerVeh && !this.player.onFoot ? this.playerVeh : null;
      this.audio.update(!!pv && !this.player.dead, pv ? pv.vF : 0, pv ? Math.max(0, pv.throttle ?? 0) : 0, this.skid, this.police.stars, this.time);
      this.skid = 0;
    }
    let dt = this.bigmap.open || this.missions.talk ? 0 : this.wheel.open ? dtReal * 0.18 : dtReal;
    if (this.hitStopT > 0) {
      this.hitStopT -= dt;
      dt *= 0.08;
    }
    this.time += dt;
    if (this.comboT > 0) this.comboT -= dt;
    const inp = this.input;
    inp.poll();
    const pl = this.player;

    if (inp.takeZoom()) {
      this.zoomIdx = (this.zoomIdx + 1) % ZOOM_LEVELS.length;
      this.zoomBase = ZOOM_LEVELS[this.zoomIdx];
    }
    const pinch = inp.takePinch();
    if (pinch !== 1) this.zoomBase = clamp(this.zoomBase * pinch, ZOOM_MIN, ZOOM_MAX);
    if (inp.takeSkip()) this.dayNight.skip(3);

    if (pl.dead) {
      pl.deadT -= dt;
      if (pl.deadT <= 0) this.respawn();
    } else {
      this.updatePlayer(dt);
    }

    this.dayNight.update(dt);
    this.tlights.update(this.time);
    this.vehicles.update(dt);
    // player position follows the vehicle when driving
    if (this.playerVeh && !pl.onFoot) {
      const v = this.playerVeh;
      this.px = v.x;
      this.pz = v.z;
      this.py = v.y;
      this.pvx = v.vx;
      this.pvz = v.vz;
    } else {
      this.pvx = pl.vx;
      this.pvz = pl.vz;
    }
    this.peds.update(dt);
    this.police.update(dt);
    this.bullets.update(dt);
    this.particles.update(dt);
    this.pickups.update(dt);
    this.missions.update(dt);
    {
      const ms = this.missions;
      const c = ms.near >= 0 ? ms.contacts[ms.near] : null;
      this.hud.setPrompt(ms.talk || !c ? null : document.body.classList.contains('touch') ? `ENTER: talk to ${c.name}` : `E  Talk to ${c.name}`);
      this.navT -= dtReal;
      if (this.navT <= 0) {
        this.navT = 0.25;
        const dest = ms.waypoint ?? ms.objective;
        if (dest && !this.player.dead) this.nav.update(this.px, this.pz, dest.x, dest.z);
        else this.nav.clear();
      }
    }
    if (pl.hitT > 0) pl.hitT -= dt;
    if (!pl.dead) {
      pl.regenT += dt;
      if (pl.regenT > 6 && pl.hp < pl.maxHp) pl.hp = Math.min(pl.maxHp, pl.hp + 3 * dt);
    }
    this.hud.update(this, dt);
    this.shakeMag *= Math.exp(-5 * dt);
    this.updateCamera(dt);
  }

  private updatePlayer(dt: number): void {
    const inp = this.input;
    const pl = this.player;
    pl.fireCd -= dt;
    if (inp.takeSwap()) {
      let w = pl.weapon;
      for (let k = 0; k < WEAPONS.length; k++) {
        w = (w + 1) % WEAPONS.length;
        if (pl.ammo[w] > 0) break;
      }
      pl.weapon = w;
      this.toast(WEAPONS[w].name);
    }
    if (inp.takeEnter()) {
      if (this.missions.talk) this.missions.advanceTalk();
      else if (pl.onFoot && this.missions.near >= 0 && this.missions.startTalk()) {
        /* conversation opened */
      } else if (pl.onFoot) this.tryEnter();
      else this.exitVehicle();
    }

    if (pl.onFoot) {
      // screen-space stick -> world direction using the fixed camera yaw
      const sx = inp.moveX;
      const sy = inp.moveY;
      const wx = sx * Math.cos(CAM_YAW) + sy * -Math.sin(CAM_YAW);
      const wz = sx * -Math.sin(CAM_YAW) + sy * -Math.cos(CAM_YAW);
      const mag = Math.min(1, Math.hypot(sx, sy));
      const sp = 4.6 * (mag > 0.85 ? 1.15 : 0.6 + mag * 0.5);
      const tvx = mag > 0.01 ? (wx / Math.hypot(wx, wz)) * sp * (mag > 0.01 ? 1 : 0) : 0;
      const tvz = mag > 0.01 ? (wz / Math.hypot(wx, wz)) * sp : 0;
      const k = Math.min(1, dt * 14);
      pl.vx += (tvx - pl.vx) * k;
      pl.vz += (tvz - pl.vz) * k;
      pl.moving = Math.hypot(pl.vx, pl.vz) > 0.6;
      if (mag > 0.12) {
        pl.dx = wx / Math.hypot(wx, wz);
        pl.dz = wz / Math.hypot(wx, wz);
      }
      this.px += pl.vx * dt;
      this.pz += pl.vz * dt;
      if (pl.moving) pl.anim += dt * (Math.hypot(pl.vx, pl.vz) > 4 ? 9 : 6);
      // statics
      const p = this.probe;
      p.x = this.px;
      p.z = this.pz;
      p.r = 0.45;
      p.y = this.py + 0.3;
      this.city.collide(p);
      this.px = p.x;
      this.pz = p.z;
      this.py = this.city.groundY(this.px, this.pz);
      this.pushOutOfVehicles(dt);
    } else if (this.playerVeh) {
      const v = this.playerVeh;
      // steering eases toward the input (fast in, faster out) so it feels responsive but never twitchy
      const tgt = -inp.moveX;
      const rate = Math.abs(tgt) > Math.abs(v.steer) || tgt * v.steer < 0 ? 11 : 16;
      v.steer += (tgt - v.steer) * Math.min(1, dt * rate);
      const fwd = clamp(Math.max(inp.moveY, 0) + inp.gas, 0, 1);
      const back = clamp(Math.max(-inp.moveY, 0) + inp.brakeBtn, 0, 1);
      if (back > 0 && v.vF < 0.7 && fwd === 0) {
        v.throttle = -back;
        v.brake = 0;
      } else {
        v.throttle = fwd;
        v.brake = back;
      }
      v.handbrake = inp.handbrake;
      pl.dx = Math.sin(v.yaw);
      pl.dz = Math.cos(v.yaw);
      pl.moving = false;
    }

    if (inp.fire) this.fire();
  }

  private pushOutOfVehicles(dt: number): void {
    const pl = this.player;
    const vs = this.vehicles.list;
    for (let i = 0; i < vs.length; i++) {
      const v = vs[i];
      if (!v.active) continue;
      const rx = this.px - v.x;
      const rz = this.pz - v.z;
      const far = v.t.len * 0.5 + 2;
      if (rx * rx + rz * rz > far * far) continue;
      if (Math.abs(v.y - this.py) > 1.8) continue;
      const sy = Math.sin(v.yaw);
      const cy = Math.cos(v.yaw);
      for (let s = -1; s <= 1; s += 2) {
        const cx = v.x + sy * v.t.len * 0.27 * s;
        const cz = v.z + cy * v.t.len * 0.27 * s;
        const dx = this.px - cx;
        const dz = this.pz - cz;
        const rr = v.t.wid * 0.5 + 0.55;
        const d2 = dx * dx + dz * dz;
        if (d2 >= rr * rr) continue;
        const d = Math.sqrt(d2) || 0.001;
        this.px += (dx / d) * (rr - d);
        this.pz += (dz / d) * (rr - d);
        const sp = Math.hypot(v.vx, v.vz);
        if (sp > 5 && !v.wreck) {
          const closing = -(dx * v.vx + dz * v.vz) / d;
          if (closing > 3 && pl.hitT <= 0) {
            this.hurtPlayer(Math.min(60, sp * 2.4));
            pl.vx += (dx / d) * 6;
            pl.vz += (dz / d) * 6;
          }
        }
      }
    }
    void dt;
  }

  private tryEnter(): void {
    const v = this.vehicles.nearest(this.px, this.pz, 3.6);
    if (!v || v.wreck) {
      this.toast('NO VEHICLE NEARBY');
      return;
    }
    const wasPolice = v.drv === Drv.Police;
    if (v.drv === Drv.Ai || v.drv === Drv.Police) {
      // carjack: the driver bails out
      const sy = Math.sin(v.yaw);
      const cy = Math.cos(v.yaw);
      this.peds.spawnFleeing(v.x + cy * 1.8, v.z - sy * 1.8, cy, -sy);
      this.police.crime(wasPolice ? 0.9 : 0.35, v.x, v.z);
      this.peds.scare(v.x, v.z, 14);
    }
    v.drv = Drv.Player;
    v.parked = false;
    v.deployed = false;
    v.panic = 0;
    this.playerVeh = v;
    this.player.onFoot = false;
    this.player.vx = 0;
    this.player.vz = 0;
    this.px = v.x;
    this.pz = v.z;
  }

  exitVehicle(): void {
    const v = this.playerVeh;
    if (!v) return;
    const sy = Math.sin(v.yaw);
    const cy = Math.cos(v.yaw);
    const p = this.probe;
    const side = v.t.wid * 0.5 + 1.0;
    // try left door, right door, then behind / ahead of the car
    const tries: [number, number][] = [
      [cy * side, -sy * side],
      [-cy * side, sy * side],
      [-sy * (v.t.len * 0.5 + 1), -cy * (v.t.len * 0.5 + 1)],
      [sy * (v.t.len * 0.5 + 1), cy * (v.t.len * 0.5 + 1)],
    ];
    let ox = v.x + tries[0][0];
    let oz = v.z + tries[0][1];
    for (const [ddx, ddz] of tries) {
      p.x = v.x + ddx;
      p.z = v.z + ddz;
      p.r = 0.5;
      p.y = v.y + 0.3;
      this.city.collide(p);
      if (!p.hit) {
        ox = p.x;
        oz = p.z;
        break;
      }
    }
    v.drv = Drv.None;
    v.throttle = 0;
    v.brake = 0.4;
    v.steer = 0;
    this.playerVeh = null;
    const pl = this.player;
    pl.onFoot = true;
    this.px = ox;
    this.pz = oz;
    this.py = this.city.groundY(ox, oz);
    pl.vx = 0;
    pl.vz = 0;
  }

  ejectPlayer(v: Vehicle, dmg: number): void {
    if (this.playerVeh !== v) return;
    this.playerVeh = null;
    const pl = this.player;
    pl.onFoot = true;
    this.px = v.x + 2.2;
    this.pz = v.z + 1.2;
    pl.vx = 3;
    pl.vz = 2;
    this.hurtPlayer(dmg);
  }

  hurtPlayer(d: number): void {
    const pl = this.player;
    if (pl.dead) return;
    const dmg = pl.onFoot ? d : d * 0.45;
    this.audio.hurt();
    pl.hp -= dmg;
    pl.hitT = 0.3;
    pl.regenT = 0;
    this.shake(Math.min(0.7, dmg / 30));
    if (pl.onFoot) this.particles.burst(PK.Blood, 3, this.px, this.py + 1.2, this.pz, 2, 3, 0.5, 0.2, 0.1, 0xb01030);
    if (pl.hp <= 0) this.die();
  }

  private die(): void {
    const pl = this.player;
    pl.dead = true;
    pl.deadT = 3.4;
    pl.hp = 0;
    this.hud.setWasted(true);
    if (this.playerVeh) {
      this.playerVeh.drv = Drv.None;
      this.playerVeh = null;
    }
    pl.onFoot = true;
    this.addCash(-Math.floor(this.cash * 0.1));
    this.missions.reset();
  }

  private respawn(): void {
    const pl = this.player;
    pl.dead = false;
    pl.hp = pl.maxHp;
    pl.vx = 0;
    pl.vz = 0;
    this.px = this.city.spawn.x + rand(-1, 1);
    this.pz = this.city.spawn.z;
    this.py = this.city.groundY(this.px, this.pz);
    this.police.reset();
    pl.refillAmmo();
    this.hud.setWasted(false);
    this.toast('PATCHED UP AT THE CLINIC');
  }

  // ----------------------------------------------------------------- combat
  private fire(): void {
    const pl = this.player;
    if (pl.fireCd > 0 || pl.dead) return;
    const w = WEAPONS[pl.weapon];
    if (pl.ammo[pl.weapon] <= 0) {
      pl.weapon = 1;
      return;
    }
    pl.fireCd = w.rate;
    let dx = pl.dx;
    let dz = pl.dz;
    const ox = this.px;
    const oz = this.pz;
    // soft aim assist toward the nearest living target in front
    if (pl.weapon !== 0 && pl.onFoot) {
      let best = 0.55;
      let bd = 26;
      const ps = this.peds.list;
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        if (!p.active || p.state === PS.Dead) continue;
        const tx = p.x - ox;
        const tz = p.z - oz;
        const d = Math.hypot(tx, tz);
        if (d > bd || d < 0.5) continue;
        const dot = (tx * dx + tz * dz) / d;
        const ang = Math.acos(clamp(dot, -1, 1));
        if (ang < best) {
          best = ang;
          bd = d;
          const l = d;
          dx = tx / l;
          dz = tz / l;
        }
      }
      if (best < 0.55) {
        pl.dx = dx;
        pl.dz = dz;
      }
    }
    if (pl.weapon === 0) {
      if (!pl.onFoot) return;
      // melee cone
      const ps = this.peds.list;
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        if (!p.active || p.state === PS.Dead) continue;
        const tx = p.x - ox;
        const tz = p.z - oz;
        const d = Math.hypot(tx, tz);
        if (d < 1.9 && (tx * dx + tz * dz) / (d || 1) > 0.3) {
          this.peds.hurt(p, w.dmg, true, ox, oz);
          this.particles.burst(PK.Spark, 3, p.x, p.y + 1.2, p.z, 2, 2, 0.2, 0.2, 0.04, 0xffffff);
        }
      }
      return;
    }
    pl.ammo[pl.weapon] -= pl.ammo[pl.weapon] === Infinity ? 0 : 1;
    const a = Math.atan2(dx, dz) + rand(-w.spread, w.spread);
    const bx = Math.sin(a);
    const bz = Math.cos(a);
    const mx = ox + bx * (pl.onFoot ? 0.9 : 2.4);
    const mz = oz + bz * (pl.onFoot ? 0.9 : 2.4);
    const by = this.py + (pl.onFoot ? 1.1 : 1.3);
    if (pl.weapon === 4) {
      for (let k = 0; k < 7; k++) {
        const pa = a + rand(-w.spread, w.spread);
        this.bullets.fire(0, mx, by, mz, Math.sin(pa), Math.cos(pa), w.speed * rand(0.85, 1.05), w.dmg, false);
      }
    } else this.bullets.fire(0, mx, by, mz, bx, bz, w.speed, w.dmg, pl.weapon === 3);
    if (pl.weapon !== 3) {
      // ejected casing, flung to the right of the barrel
      this.particles.spawn(PK.Debris, ox, by + 0.1, oz, bz * rand(1.5, 3) - bx, rand(2, 4), -bx * rand(1.5, 3) - bz, 0.55, 0.14, 0.12, 0xe8c050);
    }
    if (pl.onFoot) {
      // recoil: nudge the shooter backwards, kick the camera the same way
      pl.vx -= bx * (pl.weapon === 4 ? 2.6 : pl.weapon === 3 ? 3 : 0.5);
      pl.vz -= bz * (pl.weapon === 4 ? 2.6 : pl.weapon === 3 ? 3 : 0.5);
      this.camX -= bx * (pl.weapon === 4 ? 0.35 : 0.1);
      this.camZ -= bz * (pl.weapon === 4 ? 0.35 : 0.1);
    }
    this.muzzleFlash(mx, this.py + (pl.onFoot ? 1.2 : 1.35), mz, bx, bz);
    this.audio.shot(pl.weapon);
    this.shake(pl.weapon === 3 ? 0.4 : pl.weapon === 4 ? 0.3 : pl.weapon === 2 ? 0.05 : 0.09);
    this.peds.scare(ox, oz, 16);
    if (this.police.stars === 0) this.police.crime(0.0, ox, oz);
    if (pl.weapon === 3) this.police.crime(0.25, ox, oz);
  }

  explosion(x: number, z: number, r: number, byPlayer: boolean): void {
    this.audio.explosion();
    const ps = this.particles;
    const y = this.city.groundY(x, z) + 0.8;
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = rand(1, r * 1.3);
      ps.spawn(PK.Fire, x, y, z, Math.cos(a) * sp, rand(1, 6), Math.sin(a) * sp, rand(0.4, 0.9), rand(0.8, 1.6), 2.6, 0xffc040);
    }
    ps.burst(PK.Smoke, 16, x, y + 0.5, z, r * 0.7, 3, 1.8, 1.0, 3.4, 0x34323f);
    ps.burst(PK.Debris, 16, x, y, z, r * 1.3, 10, 1.2, 0.34, 0.2, 0x3a3844);
    ps.burst(PK.Spark, 12, x, y, z, r * 1.6, 8, 0.6, 0.3, 0.06, 0xffe08a);
    const near = Math.max(0, 1 - Math.hypot(x - this.px, z - this.pz) / 55);
    this.shake(Math.max(0.2, near));
    if (near > 0.4) this.hitStop(0.09 * near);
    // damage
    const vs = this.vehicles.list;
    for (let i = 0; i < vs.length; i++) {
      const v = vs[i];
      if (!v.active || v.wreck) continue;
      const d = Math.hypot(v.x - x, v.z - z);
      if (d > r + 2) continue;
      const k = 1 - d / (r + 2);
      v.vx += ((v.x - x) / (d + 0.1)) * 9 * k;
      v.vz += ((v.z - z) / (d + 0.1)) * 9 * k;
      if (v.grounded && k > 0.4) {
        v.vy = 5 * k;
        v.grounded = false;
      }
      this.vehicles.damage(v, 90 * k, byPlayer);
    }
    const peds = this.peds.list;
    for (let i = 0; i < peds.length; i++) {
      const p = peds[i];
      if (!p.active || p.state === PS.Dead) continue;
      if (Math.hypot(p.x - x, p.z - z) < r) {
        p.hp = 0;
        this.peds.kill(p, byPlayer);
      }
    }
    const dp = Math.hypot(this.px - x, this.pz - z);
    if (!this.player.dead && dp < r) this.hurtPlayer(70 * (1 - dp / r));
    this.peds.scare(x, z, 30);
    if (byPlayer && dp < 60) this.police.crime(0.3, x, z);
  }

  // ----------------------------------------------------------------- camera
  private updateCamera(dt: number): void {
    const target = this.playerVeh && !this.player.onFoot ? this.playerVeh : null;
    const tx = this.px + (target ? target.vx * 0.38 : this.player.vx * 0.2);
    const tz = this.pz + (target ? target.vz * 0.38 : this.player.vz * 0.2);
    const k = 1 - Math.exp(-6.5 * dt);
    this.camX += (tx - this.camX) * k;
    this.camZ += (tz - this.camZ) * k;
    const speedZoom = target ? clamp(Math.abs(target.vF) / 40, 0, 1) * 0.22 : 0;
    const want = this.zoomBase * (1 + speedZoom);
    this.zoomCur += (want - this.zoomCur) * (1 - Math.exp(-4 * dt));
  }

  // ----------------------------------------------------------------- render
  render(): void {
    const r = this.renderer;
    r.setZoom(this.zoomCur);
    const sm = this.shakeMag * 7;
    r.updateCamera(this.camX, 0, this.camZ, (Math.random() - 0.5) * sm, (Math.random() - 0.5) * sm);
    U_player(this.px, this.py + 1, this.pz);
    this.dayNight.shear(this.shear);
    this.shadows.shx = this.shear.x;
    this.shadows.shz = this.shear.z;
    this.lightBudget = 42;

    this.shadows.begin();
    this.glow.begin();
    this.beams.begin();
    this.sprites.begin();

    // static casters near the camera
    const cs = this.city.casters;
    const range = 46 * this.zoomCur + 24;
    for (let i = 0; i < cs.length; i++) {
      const c = cs[i];
      if (Math.abs(c.x - this.camX) > range + c.w || Math.abs(c.z - this.camZ) > range + c.d) continue;
      this.shadows.add(c.x, this.casterY[i], c.z, c.w, c.d, c.h, 0);
    }
    this.vehicles.render();
    this.peds.render(this.sprites, this.atlas);
    const pl = this.player;
    if (pl.onFoot && !pl.dead) {
      pushHuman(this.sprites, this.atlas, this.atlas.humanBase(0), this.px, this.py, this.pz, pl.dx, pl.dz, pl.moving, Math.floor(pl.anim), pl.hitT > 0 ? 0.6 : 0);
      this.shadows.add(this.px, this.py + 0.04, this.pz, 0.8, 0.8, 1.9, 0);
    }
    if (this.flashT > 0) {
      this.flashT -= 1 / 60;
      this.glow.add(this.flashX, this.py + 0.5, this.flashZ, 6, 6, 0, 1.1, 0.9, 0.5);
    }
    if (this.player.onFoot && !this.player.dead && this.player.weapon > 0) {
      const p = this.player;
      this.glow.add(this.px + p.dx * 7, this.py + 0.08, this.pz + p.dz * 7, 0.9, 0.9, 0, 0.7, 0.15, 0.15);
    }
    this.missions.fillBeams(this.time);
    this.pickups.fill(this.time);
    this.shadows.end();
    this.glow.end();
    this.beams.end();
    this.sprites.end();

    this.minimap.draw(this);
    this.bigmap.tick();
    r.render();
  }
}

import { U } from './render/materials';
function U_player(x: number, y: number, z: number): void {
  U.uPlayer.value.set(x, y, z);
  U.uTime.value = performance.now() / 1000;
}
