import * as THREE from 'three';
import { Audio } from './audio';
import { Car, CarRenderer, collideCars } from './cars';
import { City, PIER_Z, type Breakable } from './city';
import { Career, GUN_LEVEL } from './career';
import { coast } from './roads';
import { Combat, GUNS, ORDER } from './combat';
import { Crowd } from './crowd';
import { FX } from './fx';
import { Geo, hex } from './geo';
import { Hud } from './hud';
import { Input } from './input';
import { U, initTiles, worldMat } from './mats';
import { Missions } from './missions';
import { HERO, Human, PeopleRenderer, gunGeo, type GunId } from './people';
import { Pipeline } from './pipeline';
import { Police } from './police';
import { PROPS } from './props';
import { Sky } from './sky';
import { T } from './tiles';
import { Traffic } from './traffic';
import { clamp, damp, lerp, rand, wrap } from './util';

export type DropKind = 'cash' | 'health' | 'armor' | 'gun' | 'star';
interface Drop { x: number; y: number; z: number; kind: DropKind; n: number; gun?: GunId; t: number; mesh: THREE.Mesh; id?: number }
export const OPT = { volume: 8, music: 6, sens: 5, pixels: 0, shake: 2, flash: 1, invert: 0 };
const PIXELS = [180, 240, 360];
/** kept from the game's first name so existing saves still load */
const SAVE = 'retro-city-3d';

export class Game {
  readonly pipe: Pipeline; readonly city: City; readonly sky: Sky; readonly fx: FX; readonly input: Input; readonly audio = new Audio(); readonly hud: Hud;
  readonly traffic: Traffic; readonly crowd: Crowd; readonly police: Police; readonly combat: Combat; readonly missions: Missions; readonly career: Career;
  cars: Car[] = [];
  ppl: Human[] = [];
  player: Human;
  car: Car | null = null;
  focus = { x: 0, z: 0 };
  /** true for the first tick after a teleport: spawners may fill the view */
  fresh = true;
  mode: 'title' | 'play' = 'title';
  paused = false;
  cash = 250; armor = 0; nos = 1;
  owned = new Set<GunId>(['fist', 'pistol']);
  ammo: Record<GunId, number> = { fist: 0, bat: 0, pistol: 45, smg: 0, shotgun: 0, rifle: 0, rpg: 0 };
  mags: Record<GunId, number> = { fist: 0, bat: 0, pistol: 15, smg: 0, shotgun: 0, rifle: 0, rpg: 0 };
  stars = new Set<number>();
  stats = { kills: 0, heads: 0, wrecks: 0, busted: 0, wasted: 0, jumps: 0 };
  // camera
  camYaw = Math.PI; camPitch = 0.12; overhead = false; mapYaw = Math.PI;
  private camDist = 4; private side = 0.5; private lookT = 9; private pos = new THREE.Vector3(); private look = new THREE.Vector3(); private fov = 62; private trauma = 0; private st = 0; private fwd = new THREE.Vector3(0, 0, -1);
  // combat
  bloom = 0; onTarget = false; reloadT = 0; hurtT = 0; hurtDir = 0; driveBy = false;
  private fireCd = 0; private aimT = 0; private lastHurt = 99; private stopT = 0; private semi = false;
  private skid = 0; private airT = 0; private airX = 0; private airZ = 0; private nearMiss = 0;
  private endT = 0; private endKind: 'WASTED' | 'BUSTED' | '' = '';
  private flash = 0; private titleT = 0; private last = 0;
  ft = 0.016;
  private cr: CarRenderer; private pr: PeopleRenderer;
  private drops: Drop[] = [];
  private dropGeo = new Map<string, THREE.BufferGeometry>();
  private mat = worldMat({});
  private rings: THREE.Mesh[] = [];
  /** glowing columns requested this frame */
  marks: { x: number; z: number; r: number; c: number }[] = [];

  constructor() {
    this.load();
    this.pipe = new Pipeline(document.body);
    initTiles(this.pipe.renderer);
    this.city = new City();
    this.pipe.scene.add(this.city.group);
    this.sky = new Sky(this.pipe.scene, this.pipe.renderer);
    this.fx = new FX(this.pipe.scene, this.city);
    this.cr = new CarRenderer(this.pipe.scene);
    this.pr = new PeopleRenderer(this.pipe.scene);
    this.input = new Input(this.pipe.renderer.domElement);
    this.input.onGesture = () => this.audio.start();
    this.input.capture = () => this.mode === 'play' && !this.hud.menu;
    const s = this.city.places.start;
    this.player = new Human(s.x, s.z, Math.PI, HERO, 'player', this.city);
    this.player.gun = 'pistol';
    this.ppl.push(this.player);
    this.focus = { x: s.x, z: s.z };
    this.combat = new Combat(this);
    this.traffic = new Traffic(this);
    this.crowd = new Crowd(this);
    this.police = new Police(this);
    this.hud = new Hud(this);
    this.missions = new Missions(this);
    this.career = new Career(this);
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 20, 1, true).translate(0, 0.5, 0), new THREE.ShaderMaterial({
        uniforms: { c: { value: new THREE.Color() }, t: U.uTime }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
        vertexShader: 'varying float h, d; void main(){ h = position.y; vec4 p = modelViewMatrix * vec4(position, 1.0); d = -p.z; gl_Position = projectionMatrix * p; }',
        fragmentShader: 'uniform vec3 c; uniform float t; varying float h, d; void main(){ float b = step(0.5, fract(h * 4.0 - t * 0.7)); gl_FragColor = vec4(c * pow(1.0 - h, 1.5) * (0.25 + b * 0.45) * smoothstep(1.5, 5.0, d), 0.0); }',
      }));
      m.renderOrder = 60;
      m.visible = false;
      this.pipe.scene.add(m);
      this.rings.push(m);
    }
    this.placeStars();
    this.applyOptions();
    addEventListener('resize', () => this.resize());
    this.resize();
    document.addEventListener('visibilitychange', () => { if (document.hidden && this.mode === 'play') this.pause(); });
    this.titleMenu();
    this.pipe.renderer.setAnimationLoop((t) => this.frame(t));
  }

  // options and saving ----------------------------------------------------
  private resize(): void { this.pipe.resize(); this.hud.resize(); }
  applyOptions(): void {
    this.audio.master = OPT.volume / 10;
    this.audio.music = OPT.music / 10;
    this.pipe.pixelH = PIXELS[OPT.pixels];
    this.resize();
    try { localStorage.setItem(SAVE + '-opt', JSON.stringify(OPT)); } catch { /* private mode */ }
  }
  hasSave = false;
  /** what the saved game looks like, for the title screen */
  private peek = '';
  private load(): void {
    try {
      Object.assign(OPT, JSON.parse(localStorage.getItem(SAVE + '-opt') ?? '{}'));
      this.hasSave = !!localStorage.getItem(SAVE);
      const s = JSON.parse(localStorage.getItem(SAVE) ?? 'null');
      if (s?.v === 1) this.peek = `JOB ${Math.min(7, s.done + 1)}/7`;
    } catch { /* corrupt or blocked storage: start fresh */ }
  }
  save(): void {
    const s = { v: 1, cash: this.cash, armor: this.armor, owned: [...this.owned], ammo: this.ammo, mags: this.mags, stars: [...this.stars], stats: this.stats, done: this.missions.done, hour: this.sky.hour, career: this.career.dump() };
    try { localStorage.setItem(SAVE, JSON.stringify(s)); this.hasSave = true; } catch { /* ignore */ }
  }
  private restore(): void {
    try {
      const s = JSON.parse(localStorage.getItem(SAVE) ?? 'null');
      if (s?.v !== 1) return;
      this.cash = s.cash; this.armor = s.armor; this.owned = new Set(s.owned); this.stars = new Set(s.stars);
      Object.assign(this.ammo, s.ammo); Object.assign(this.mags, s.mags); Object.assign(this.stats, s.stats);
      this.missions.done = s.done; this.sky.hour = s.hour; this.career.read(s.career);
      for (const d of this.drops) if (d.id !== undefined && this.stars.has(d.id)) this.remove(d);
      this.drops = this.drops.filter((d) => d.id === undefined || !this.stars.has(d.id));
      const h = this.city.places.safe;
      this.teleport(h.x, h.z, -Math.PI / 2);
    } catch { /* corrupt save */ }
  }

  // menus -------------------------------------------------------------------
  titleMenu(): void {
    this.mode = 'title';
    this.paused = false;
    const go = (cont: boolean) => () => { if (cont) this.restore(); this.start(cont); };
    this.hud.menu = { title: 'MAIN MENU', sel: 0, items: [
      ...(this.hasSave ? [{ label: 'CONTINUE', value: this.peek, act: go(true) }] : []),
      { label: 'NEW GAME', act: this.hasSave ? () => { this.hud.menu = { title: 'START OVER?', sub: 'YOUR SAVED GAME WILL BE REPLACED', sel: 0, back: () => this.titleMenu(), items: [{ label: 'KEEP MY SAVE', act: () => this.titleMenu() }, { label: 'START OVER', act: go(false) }] }; } : go(false) },
      { label: 'OPTIONS', act: () => this.optionsMenu(() => this.titleMenu()) },
      { label: 'CONTROLS', act: () => this.controlsMenu(() => this.titleMenu()) },
      { label: 'PLAY OLD VERSION', act: () => { location.href = './classic/'; } },
    ] };
  }
  private start(cont: boolean): void {
    this.mode = 'play';
    this.hud.menu = null;
    this.input.clear();
    this.input.lock();
    this.camYaw = this.player.yaw;
    this.fresh = true;
    this.snapCam();
    this.pipe.fade = 1;
    if (!cont) { this.hud.banner('ROISTO', 'EVERYBODY WANTS A PIECE', '#ff64ad', 4); this.missions.start(0); }
  }
  pause(): void {
    if (this.hud.menu || this.mode !== 'play') return;
    this.paused = true;
    this.input.unlock();
    const back = (): void => { this.paused = false; this.hud.menu = null; this.input.clear(); this.input.lock(); };
    const show = (): void => { this.hud.menu = { title: 'PAUSED', sel: 0, back, sub: `LEVEL ${this.career.rank.level}   ${this.career.complete}% DONE   STARS ${this.stars.size}/20`, items: [
      { label: 'RESUME', act: back },
      { label: 'GOALS', act: () => { this.hud.menu = { title: 'GOALS', sel: 3, sub: `${this.career.goalsDone} DONE SO FAR`, back: show, items: [...this.career.goalLines().map((q) => ({ ...q, act: () => {} })), { label: 'BACK', act: show }] }; } },
      ...(this.missions.active ? [{ label: 'ABANDON JOB', act: () => { back(); this.missions.fail('JOB ABANDONED'); } }] : []),
      { label: 'OPTIONS', act: () => this.optionsMenu(show) },
      { label: 'CONTROLS', act: () => this.controlsMenu(show) },
      { label: 'SAVE AND QUIT', act: () => { this.save(); location.reload(); } },
    ] }; };
    show();
  }
  private optionsMenu(back: () => void): void {
    const num = (k: 'volume' | 'music' | 'sens', label: string, hint: string) => ({ label, hint, adj: true, bar: OPT[k] / 10, value: String(OPT[k]), act: (d: number) => { OPT[k] = clamp(OPT[k] + d, k === 'sens' ? 1 : 0, 10); re(); } });
    const cyc = (k: 'pixels' | 'shake' | 'flash' | 'invert', label: string, v: string[], hint: string) => ({ label, hint, adj: true, value: v[OPT[k]], act: (d: number) => { OPT[k] = (OPT[k] + d + v.length) % v.length; re(); } });
    const re = (): void => { this.applyOptions(); show(this.hud.menu?.sel ?? 0); };
    const show = (sel: number): void => { this.hud.menu = { title: 'OPTIONS', sel, back, items: [num('volume', 'VOLUME', 'Everything you hear. N mutes it at any time.'), num('music', 'RADIO', 'Music level. X changes station while driving.'), num('sens', 'LOOK SPEED', 'How fast the camera turns with the mouse.'), cyc('pixels', 'PIXELS', ['CHUNKY', 'MEDIUM', 'FINE'], 'Size of the pixels the city is drawn with.'), cyc('shake', 'SCREEN SHAKE', ['OFF', 'HALF', 'FULL'], 'Camera kick from crashes and blasts.'), cyc('flash', 'FLASHES', ['OFF', 'ON'], 'Bright full-screen flashes. Turn off if they bother you.'), cyc('invert', 'INVERT LOOK', ['OFF', 'ON'], 'Mouse up looks down.'), { label: 'BACK', act: back }] }; };
    show(0);
  }
  private controlsMenu(back: () => void): void {
    const r = (label: string, ...keys: string[]) => ({ label, keys, act: () => {} });
    this.hud.menu = { title: 'CONTROLS', sel: 11, back, items: [r('MOVE, DRIVE', 'W', 'A', 'S', 'D'), r('LOOK', 'MOUSE'), r('SHOOT, AIM', 'LEFT', 'RIGHT'), r('SPRINT, NITRO', 'SHIFT'), r('JUMP, DRIFT', 'SPACE'), r('CAR, USE', 'F'), r('WEAPONS', '1-7', 'WHEEL'), r('RELOAD', 'R'), r('RADIO, HORN', 'X', 'H'), r('MAP, VIEW', 'M', 'V'), r('START RACE, TAXI', 'T'), { label: 'BACK', act: back }] };
  }
  shopMenu(): void {
    this.paused = true;
    this.input.unlock();
    const back = (): void => { this.paused = false; this.hud.menu = null; this.input.clear(); this.input.lock(); };
    const buy = (p: number, f: () => void): void => { if (this.cash < p) { this.audio.click(); return; } this.cash -= p; f(); this.audio.cash(); show(this.hud.menu!.sel); };
    const show = (sel: number): void => { this.hud.menu = { title: 'GUN SHOP', sub: `CASH $${Math.round(this.cash).toLocaleString('en-US')}`, sel, back, items: [
      ...ORDER.slice(1).map((id) => { const g = GUNS[id], own = this.owned.has(id), p = own ? Math.round(g.price * 0.2) : g.price, lv = own ? 0 : GUN_LEVEL[id] ?? 0, no = lv > this.career.rank.level; return { label: own && g.clip ? g.name + ' AMMO' : g.name, gun: id, value: no ? 'LEVEL ' + lv : own && !g.clip ? 'OWNED' : '$' + p, off: no || (own && !g.clip) || this.cash < p, act: () => buy(p, () => this.give(id, g.ammo)) }; }),
      { label: 'BODY ARMOR', value: '$400', off: this.armor >= 100 || this.cash < 400, act: () => buy(400, () => { this.armor = 100; }) },
      { label: 'LEAVE', act: back },
    ] }; };
    show(0);
  }

  // shared helpers ------------------------------------------------------------
  inView(x: number, y: number, z: number, r: number): boolean {
    const d = Math.hypot(x - this.pos.x, y - this.pos.y, z - this.pos.z);
    if (d < r) return true;
    const p = this.project(x, y, z), m = 1 + r / d;
    if (p.behind || Math.abs(p.x) > m || Math.abs(p.y) > m) return false;
    return this.city.col.clear(this.pos.x, this.pos.y, this.pos.z, x, y + 1.2, z);
  }
  private pv = new THREE.Vector3();
  project(x: number, y: number, z: number): { x: number; y: number; behind: boolean } { const v = this.pv.set(x, y, z).applyMatrix4(this.pipe.camera.matrixWorldInverse), b = v.z > 0; v.applyMatrix4(this.pipe.camera.projectionMatrix); return { x: v.x, y: v.y, behind: b }; }
  shake(t: number): void { this.trauma = clamp(this.trauma + t, 0, 1); }
  flashScreen(k: number): void { this.flash = Math.max(this.flash, OPT.flash ? k : k * 0.15); }
  hitStop(t: number): void { if (this.stopT <= 0) this.stopT = Math.min(t, 0.12); }
  addCash(n: number): void { this.cash = Math.max(0, this.cash + Math.round(n)); if (n > 0) this.audio.cash(); }
  smash(q: Breakable, vx: number, vz: number): void {
    this.city.breakProp(q);
    this.fx.chunk(q.x, q.y + 0.5, q.z, hex(PROPS[q.name].debris ?? 0x888888), 7, 4, 0.3, vx, vz);
    if (q.name === 'hydrant') this.fx.jet(q.x, q.y, q.z);
    this.audio.crash(7, q.x, q.z);
  }
  give(id: GunId, n: number): void {
    const g = GUNS[id], had = this.owned.has(id);
    this.owned.add(id);
    this.ammo[id] = Math.min(999, this.ammo[id] + n);
    if (g.clip && !this.mags[id]) { const k = Math.min(g.clip, this.ammo[id]); this.mags[id] = k; this.ammo[id] -= k; }
    if (!had) this.equip(id);
  }
  equip(id: GunId): void { if (!this.owned.has(id) || this.player.gun === id) return; this.player.gun = id; this.reloadT = 0; this.fireCd = 0.18; this.audio.click(); }
  get clip(): number { return this.mags[this.player.gun]; }
  private cycle(d: number): void { let i = ORDER.indexOf(this.player.gun); do i = (i + d + ORDER.length) % ORDER.length; while (!this.owned.has(ORDER[i])); this.equip(ORDER[i]); }

  drop(x: number, z: number, kind: DropKind, n: number, gun?: GunId, id?: number): void {
    const k = kind + (gun ?? '');
    let geo = this.dropGeo.get(k);
    if (!geo) {
      let g = new Geo();
      if (kind === 'gun') g = gunGeo(gun!);
      else if (kind === 'cash') { g.box(-0.2, -0.06, -0.1, 0.2, 0.06, 0.1, { side: T.neon, c: hex(0x3fae50) }); g.box(-0.05, -0.07, -0.11, 0.05, 0.07, 0.11, { side: T.neon, c: hex(0xf5f0c8) }); }
      else if (kind === 'health') { g.box(-0.2, -0.2, -0.1, 0.2, 0.2, 0.1, { side: T.white }); g.box(-0.05, -0.14, -0.12, 0.05, 0.14, 0.12, { side: T.neon, c: hex(0xff2030) }); g.box(-0.14, -0.05, -0.12, 0.14, 0.05, 0.12, { side: T.neon, c: hex(0xff2030) }); }
      else if (kind === 'armor') { g.box(-0.2, -0.22, -0.1, 0.2, 0.18, 0.1, { side: T.neon, c: hex(0x2f6fe0) }); g.box(-0.2, 0.18, -0.08, -0.09, 0.28, 0.08, { side: T.neon, c: hex(0x2f6fe0) }); g.box(0.09, 0.18, -0.08, 0.2, 0.28, 0.08, { side: T.neon, c: hex(0x2f6fe0) }); }
      else for (let i = 0; i < 5; i++) { const a = (i / 5) * 6.283; g.beam([0, 0, 0], [Math.sin(a) * 0.34, Math.cos(a) * 0.34, 0], 0.1, T.neon, hex(0xff9a3a), 0.03); }
      this.dropGeo.set(k, (geo = g.build()));
    }
    const mesh = new THREE.Mesh(geo, this.mat);
    if (kind === 'gun') mesh.scale.setScalar(1.7);
    this.pipe.scene.add(mesh);
    this.drops.push({ x, y: this.city.groundY(x, z, 2) + 0.7, z, kind, n, gun, t: 0, mesh, id });
  }
  private remove(d: Drop): void { this.pipe.scene.remove(d.mesh); }
  private placeStars(): void {
    const P = this.city.places, spots: [number, number][] = [[P.pier.x, P.pier.z + 3], [246, PIER_Z + 20], [250 + coast(-200), -200], [252 + coast(250), 250]];
    for (const k of ['tower', 'bank', 'spray', 'rosa', 'hotel', 'mojito', 'mansion', 'hideout', 'chop', 'docks', 'park'] as const) { const q = this.city.beside(k, 5, 0.5); spots.push([q.x, q.z]); }
    for (const [x, z] of [[-240, -172], [20, 256], [-195, 85], [140, -98], [-55, -238]]) { const q = this.city.walkAt(x, z); spots.push([q.x, q.z]); }
    spots.slice(0, 20).forEach(([x, z], i) => { const p = { x, z }; this.city.col.push(p, 0.8, 0.2, 1.5); this.drop(p.x, p.z, 'star', 1, undefined, i); });
    for (const k of ['park', 'docks', 'hotel', 'mansion', 'rosa'] as const) this.drop(this.city.beside(k, -4).x, this.city.beside(k, -4).z, 'health', 100, undefined, -1);
    for (const k of ['docks', 'chop', 'pier'] as const) this.drop(this.city.beside(k, -3).x, this.city.beside(k, -3).z, 'armor', 100, undefined, -1);
  }
  private pickups(dt: number): void {
    const P = this.player;
    for (const d of this.drops) {
      d.t += dt;
      const far = Math.hypot(d.x - this.focus.x, d.z - this.focus.z), hide = d.id === -1 && d.t < 0;
      d.mesh.visible = far < 130 && !hide;
      d.mesh.position.set(d.x, d.y + Math.sin(d.t * 3) * 0.08, d.z);
      d.mesh.rotation.y += dt * 2.6;
      if (d.id === undefined && d.t > 60) { d.t = 1e9; continue; }
      if (far < 60 && !hide) this.fx.light(d.x, d.y, d.z, 3.5, d.kind === 'cash' ? [0.3, 1.2, 0.4] : d.kind === 'health' ? [1.4, 0.3, 0.3] : d.kind === 'star' ? [1.6, 0.8, 0.2] : [0.4, 0.7, 1.5], 0.6);
      const r = this.car && d.kind !== 'star' ? 0 : this.car ? 2.6 : 1.3;
      if (hide || P.dead || Math.hypot(d.x - P.x, d.z - P.z) > r || Math.abs(d.y - P.y) > 2) continue;
      if (d.kind === 'health' && P.hp >= 100) continue;
      if (d.kind === 'armor' && this.armor >= 100) continue;
      if (d.kind === 'cash') { this.addCash(d.n); this.hud.toast('+$' + d.n, ''); }
      if (d.kind === 'health') P.hp = 100;
      if (d.kind === 'armor') this.armor = 100;
      if (d.kind === 'gun') { const g = GUNS[d.gun!], had = this.owned.has(d.gun!); this.give(d.gun!, Math.ceil(g.clip * 0.8)); this.hud.toast(g.name, had ? 'AMMO' : 'PICKED UP'); }
      if (d.kind === 'star') { this.stars.add(d.id!); this.career.track('star'); this.career.gain(25); const n = this.stars.size; this.addCash(n === 20 ? 20000 : 250); this.hud.toast(`STARFISH ${n}/20`, n === 20 ? '+$20000' : '+$250'); if (n === 20) this.audio.good(); this.save(); }
      this.audio.pickup();
      d.t = d.id === -1 ? -90 : 1e9;
    }
    for (const d of this.drops) if (d.t >= 1e9) this.remove(d);
    this.drops = this.drops.filter((d) => d.t < 1e9);
  }

  teleport(x: number, z: number, yaw: number): void {
    const P = this.player;
    if (this.car) { this.car.mode = 'idle'; this.car.occupied = false; this.car = null; }
    P.revive();
    P.hidden = false;
    P.x = x; P.z = z; P.vx = P.vz = P.vy = 0; P.air = false;
    P.y = this.city.groundY(x, z, 2);
    P.yaw = this.camYaw = yaw;
    this.focus = { x, z };
    this.fresh = true;
    this.snapCam();
  }
  private snapCam(): void { this.camPitch = 0.12; this.lookT = 9; this.pos.set(1e9, 0, 0); }

  // damage, death ---------------------------------------------------------------
  playerHurt(d: number, by: Human | null): void {
    const P = this.player;
    if (P.dead || this.endKind) return;
    const a = Math.min(this.armor, d * 0.7);
    this.armor -= a;
    P.hp -= d - a;
    P.flinch = 0.6;
    this.lastHurt = 0;
    this.pipe.hurt = Math.min(1, this.pipe.hurt + 0.15 + d / 60);
    this.shake(clamp(d / 60, 0.05, 0.4));
    if (by) { this.hurtT = 0.9; this.hurtDir = Math.atan2(by.x - this.focus.x, by.z - this.focus.z); }
    if (P.hp <= 0) {
      P.hp = 0;
      P.dead = true;
      if (this.car) { const c = this.car; this.leave(true); P.dead = true; c.throttle = 0; }
      this.stats.wasted++;
      this.end('WASTED');
    }
  }
  busted(): void { if (this.endKind) return; this.stats.busted++; this.player.handsUp = 1; if (this.car) this.leave(false); this.end('BUSTED'); }
  private end(k: 'WASTED' | 'BUSTED'): void {
    this.endKind = k;
    this.endT = 0;
    this.audio.bad();
    this.hud.banner(k, '', k === 'WASTED' ? '#e8483a' : '#7ab4f0', 3.6);
    if (this.missions.active) this.missions.fail('');
  }
  private ending(rdt: number): void {
    this.endT += rdt;
    this.pipe.gray = clamp(this.endT * 1.2, 0, 1);
    if (this.endT > 3) this.pipe.fade = clamp((this.endT - 3) * 2, 0, 1);
    if (this.endT < 3.7) return;
    const w = this.endKind === 'WASTED', p = this.city.places[w ? 'park' : 'tower'], bill = Math.min(this.cash, Math.round(100 + this.cash * 0.08));
    this.endKind = '';
    this.player.handsUp = 0;
    this.police.clear();
    this.police.heli = null;
    for (const h of this.ppl) if (h !== this.player && (h.role === 'cop' || h.role === 'gang')) h.gone = true;
    this.teleport(p.x, p.z, 0);
    this.cash -= bill;
    this.pipe.gray = 0;
    this.hud.toast(w ? 'PATCHED UP' : 'BAILED OUT', `-$${bill}`);
    this.save();
  }
  onKill(h: Human, head: boolean): void {
    this.stats.kills++;
    if (head) { this.stats.heads++; this.career.track('head'); }
    if (h.role === 'gang' || h.role === 'cop') this.career.gain(head ? 5 : 3);
    this.hitStop(head ? 0.07 : 0.035);
  }

  // vehicles -------------------------------------------------------------------
  nearestCar(): Car | null {
    const P = this.player;
    let b: Car | null = null, m = 1e9;
    for (const c of this.cars) {
      if (c.wreck || c.burn > 0 || Math.abs(c.y - P.y) > 1.6) continue;
      const dx = P.x - c.x, dz = P.z - c.z, s = Math.sin(c.yaw), k = Math.cos(c.yaw), lx = Math.max(0, Math.abs(dx * k - dz * s) - c.s.w), lz = Math.max(0, Math.abs(dx * s + dz * k) - c.len / 2), d = Math.hypot(lx, lz);
      if (d < 1.7 && d < m && c.speed < 14) { m = d; b = c; }
    }
    return b;
  }
  enter(c: Car): void {
    const P = this.player, was = c.mode;
    if (was === 'traffic') { this.crowd.driverOut(c, true); this.police.crime(9, true); }
    else if (was === 'police' || c.type === 'police') { this.police.crime(20); }
    else if (was === 'parked') this.police.crime(4, true);
    this.traffic.relane(c);
    c.mode = 'player';
    c.occupied = true;
    c.siren = false;
    c.brake = 0;
    this.car = c;
    P.hidden = true;
    P.aim = false;
    this.audio.thud();
    this.hud.toast(c.s.name.toUpperCase(), '');
    this.hud.station();
    if (this.audio.station === 0) this.audio.station = 1;
    this.lookT = 9;
  }
  leave(bail: boolean): void {
    const c = this.car!, P = this.player, s = Math.sin(c.yaw), k = Math.cos(c.yaw), w = c.s.w + 0.55;
    let done = false;
    for (const [a, b] of [[w, 0.2], [-w, 0.2], [0, c.s.z0 - 0.7], [0, c.s.z1 + 0.7]]) {
      const p = { x: c.x + k * a + s * b, z: c.z - s * a + k * b }, q = { ...p };
      if (this.city.col.push(q, 0.34, c.y, 1.7) && Math.hypot(q.x - p.x, q.z - p.z) > 0.3) continue;
      P.x = q.x; P.z = q.z; done = true;
      break;
    }
    if (!done) { P.x = c.x; P.z = c.z; P.y = c.y + c.s.roof; } else P.y = Math.max(c.y, this.city.groundY(P.x, P.z, c.y + 0.5));
    P.hidden = false;
    P.yaw = c.yaw;
    P.vx = c.vx * 0.4; P.vz = c.vz * 0.4;
    P.pose(0);
    c.mode = 'idle';
    c.occupied = false;
    c.throttle = 0; c.steer = 0; c.brake = 0.5; c.hand = false; c.boost = 0; c.horn = 0;
    this.car = null;
    this.driveBy = false;
    this.audio.thud();
    if (bail || c.speed > 9) { P.ragdollStart(c.vx * 0.8 + k * 2, 2.5, c.vz * 0.8 - s * 2); if (!bail) this.playerHurt(c.speed * 0.7, null); }
  }
  private drive(dt: number): void {
    const c = this.car!, i = this.input, P = this.player, f = c.fwd;
    // keys ramp in and out so a tap is a nudge
    c.steer += clamp(i.mx - c.steer, -dt * (i.mx ? 4.5 : 9), dt * (i.mx ? 4.5 : 9));
    c.throttle = 0;
    c.brake = 0;
    if (i.my > 0) { if (f < -1) c.brake = i.my; else c.throttle = i.my; } else if (i.my < 0) { if (f > 1) c.brake = -i.my; else c.throttle = i.my; }
    c.hand = i.hand;
    const nos = i.nitro && this.nos > 0 && c.throttle > 0;
    c.boost = nos ? 1 : 0;
    this.nos = clamp(this.nos + (nos ? (-dt * 0.32) / (1 + c.nos * 0.45) : dt * (c.slip > 3 ? 0.16 : 0.05)), 0, 1);
    if (nos) { const b = c.s.z0; this.fx.part({ x: c.x + Math.sin(c.yaw) * b, y: c.y + 0.35, z: c.z + Math.cos(c.yaw) * b, vx: c.vx * 0.7, vz: c.vz * 0.7, s0: 0.4, s1: 0.05, life: 0.16, r: 0.8, g: 2.6, b: 6, shape: 1, add: true }); }
    P.x = c.x; P.z = c.z; P.y = c.y; P.vx = c.vx; P.vz = c.vz; P.yaw = c.yaw; P.gait = 0;
    if (i.hit('radio')) { this.audio.station = (this.audio.station + 1) % 4; this.hud.station(); }
    c.horn = i.key('KeyH') || i.hit('horn') ? 1 : 0;
    i.hit('jump');
    if (i.hit('enter')) { this.leave(false); return; }
    // stunt jumps: airtime after real distance
    if (c.air) { if (!this.airT) { this.airX = c.x; this.airZ = c.z; } this.airT += dt; } else { if (this.airT > 0.95) { const m = Math.round(Math.hypot(c.x - this.airX, c.z - this.airZ)); if (m > 12) { this.stats.jumps++; this.addCash(m * 10); this.career.track('stunt', m); this.career.gain(m / 3); this.hud.toast(`STUNT ${m}M`, '+$' + m * 10); this.nos = 1; } } this.airT = 0; }
    // near misses feed the nitro
    this.nearMiss -= dt;
    if (c.speed > 20 && this.nearMiss < 0) for (const o of this.cars) if (o !== c && o.mode === 'traffic') { const d = Math.hypot(o.x - c.x, o.z - c.z); if (d < 3.1 && d > 2) { this.nearMiss = 1.5; this.nos = Math.min(1, this.nos + 0.12); this.addCash(20); this.career.track('near'); this.career.gain(2); this.hud.toast('NEAR MISS', '+$20'); break; } }
    if (c.wreck) {
      this.leave(true);
      if (this.city.baseY(P.x, P.z) < -1.4) { const b = this.city.walkAt(P.x, P.z); this.teleport(b.x, b.z, this.camYaw); this.pipe.fade = 1; this.hud.toast('WASHED ASHORE', ''); }
    }
  }

  // on foot -----------------------------------------------------------------------
  private walk(dt: number): void {
    const P = this.player, i = this.input;
    if (P.ragdoll) { P.ragdollStep(dt, this.city); if (!P.dead && (P.rest > 0.25 || P.ragT > 2.6)) P.stand(); i.hit('enter'); i.hit('jump'); return; }
    if (this.endKind) { P.move(dt, 0, 0, this.city); P.pose(dt); return; }
    const y = this.overhead ? Math.PI : this.camYaw, m = Math.min(1, Math.hypot(i.mx, i.my)), a = y + Math.atan2(-i.mx, i.my), aiming = P.aim;
    const v = m < 0.1 ? 0 : (aiming ? 2.7 : i.sprint ? 7.4 : 4.4) * m;
    P.move(dt, Math.sin(a) * v, Math.cos(a) * v, this.city, i.sprint ? 9 : 13);
    if (aiming || this.aimT > 0) P.face(this.aimYaw, dt, 22); else if (v > 0.2) P.face(a, dt, 12);
    if (i.hit('jump') && !P.air) { P.vy = 6.6; P.air = true; P.y += 0.05; }
    P.pose(dt);
    if (i.hit('enter')) { if (this.missions.use()) return; const c = this.nearestCar(); if (c) this.enter(c); }
  }
  private aimYaw = 0;
  private dir = new THREE.Vector3();

  private target(): Human | null {
    // soft lock used by touch, pad and the overhead view
    const P = this.player, y = this.overhead ? P.yaw : this.camYaw;
    let b: Human | null = null, m = 1e9;
    for (const h of this.ppl) {
      if (h === P || h.dead || h.hidden || h.role === 'ally' || h.role === 'contact') continue;
      const dx = h.x - P.x, dz = h.z - P.z, d = Math.hypot(dx, dz), e = Math.abs(wrap(Math.atan2(dx, dz) - y));
      if (d > 38 || e > (this.overhead ? 1.6 : 0.7)) continue;
      const w = d * 0.4 + e * 18 + (h.role === 'civ' && h.state !== 'brawl' ? 25 : 0);
      if (w < m && this.city.col.clear(P.x, P.y + 1.5, P.z, h.x, h.y + 1.2, h.z)) { m = w; b = h; }
    }
    return b;
  }
  private shoot(dt: number): void {
    const P = this.player, i = this.input;
    if (i.slot >= 0) this.equip(ORDER[i.slot]);
    if (i.wheel) this.cycle(Math.sign(i.wheel));
    if (i.hit('next')) this.cycle(1);
    if (i.hit('prev')) this.cycle(-1);
    const gun = GUNS[P.gun], c = this.car, id = P.gun;
    this.driveBy = !!c && (id === 'pistol' || id === 'smg');
    this.fireCd -= dt;
    this.aimT -= dt;
    this.bloom = Math.max(0, this.bloom - dt * 0.13);
    const can = !P.ragdoll && !P.dead && !this.endKind, assist = i.touch || i.pad || this.overhead;
    P.aim = can && !c && i.aim && id !== 'fist' && id !== 'bat';
    const trig = can && i.fire && !this.hud.menu;
    // crosshair ray from the camera
    const cam = this.pipe.camera.position, d = this.dir.copy(this.fwd), skip = Math.max(0, (P.x - cam.x) * d.x + (P.y + 1.4 - cam.y) * d.y + (P.z - cam.z) * d.z);
    let tx: number, ty: number, tz: number;
    const T0 = assist && (P.aim || trig) ? this.target() : null;
    if (T0) {
      const q = T0.chest();
      [tx, ty, tz] = q;
      this.onTarget = true;
      if (!this.overhead) { const k = damp(9, dt), hd = Math.hypot(tx - P.x, tz - P.z); this.camYaw += wrap(Math.atan2(tx - P.x, tz - P.z) - this.camYaw) * k; this.camPitch += (Math.atan2(P.y + 1.55 - ty, hd) - this.camPitch) * k; }
    } else if (this.overhead) { tx = P.x + Math.sin(P.yaw) * 30; ty = P.y + 1.3; tz = P.z + Math.cos(P.yaw) * 30; this.onTarget = false; } else {
      const h = this.combat.cast(cam.x + d.x * skip, cam.y + d.y * skip, cam.z + d.z * skip, d.x, d.y, d.z, gun.range || 30, P, c);
      const l = skip + Math.max(h.t, 2.5);
      tx = cam.x + d.x * l; ty = cam.y + d.y * l; tz = cam.z + d.z * l;
      this.onTarget = !!h.human && !h.human.dead;
      // light magnetism: slow the look while crossing a target
      this.sticky = this.onTarget && P.aim ? 0.62 : 1;
    }
    this.aimYaw = Math.atan2(tx - P.x, tz - P.z);
    P.aimPitch = Math.atan2(ty - P.y - 1.42, Math.hypot(tx - P.x, tz - P.z));
    if (this.reloadT > 0) { this.reloadT -= dt; if (this.reloadT <= 0) { const n = Math.min(gun.clip - this.mags[id], this.ammo[id]); this.mags[id] += n; this.ammo[id] -= n; } } else if (gun.clip && can && (i.hit('reload') || this.mags[id] === 0) && this.mags[id] < gun.clip && this.ammo[id] > 0) { this.reloadT = id === 'rpg' ? 1.6 : 0.95; this.audio.reload(); }
    i.hit('reload');
    if (!trig) { this.semi = false; return; }
    if (c && !this.driveBy) return;
    this.aimT = 0.7;
    if (this.fireCd > 0) return;
    if (!gun.pellets) {
      this.fireCd = gun.rate;
      // step into the swing
      const t = this.target();
      if (t && Math.hypot(t.x - P.x, t.z - P.z) < 3.4) this.aimYaw = Math.atan2(t.x - P.x, t.z - P.z);
      P.yaw = this.aimYaw;
      P.vx += Math.sin(P.yaw) * 3.4; P.vz += Math.cos(P.yaw) * 3.4;
      this.combat.melee(P, gun);
      return;
    }
    if (id === 'pistol' && this.semi && this.fireCd > -0.08) return;
    if (this.mags[id] <= 0) { if (!this.semi && this.reloadT <= 0) this.audio.click(); this.semi = true; return; }
    if (this.reloadT > 0) return;
    this.semi = true;
    this.mags[id]--;
    this.fireCd = gun.rate;
    if (!c) P.yaw = this.aimYaw;
    let ox = P.x, oy = P.y + 1.42, oz = P.z;
    if (c) { const s = Math.sign(wrap(this.aimYaw - c.yaw)) || 1; ox += Math.cos(c.yaw) * s * (c.s.w + 0.15); oz -= Math.sin(c.yaw) * s * (c.s.w + 0.15); oy = c.y + c.s.belt + 0.2; } else { ox += Math.sin(this.aimYaw) * 0.6 - Math.cos(this.aimYaw) * 0.16; oz += Math.cos(this.aimYaw) * 0.6 + Math.sin(this.aimYaw) * 0.16; oy += Math.sin(P.aimPitch) * 0.5; }
    const vx = tx - ox, vy = ty - oy, vz = tz - oz, l = Math.hypot(vx, vy, vz) || 1;
    this.combat.fire(P, gun, ox, oy, oz, vx / l, vy / l, vz / l, (P.aim ? 0.55 : 1.5) + this.bloom * 16 + (P.gait > 5 ? 0.8 : 0));
    this.bloom = Math.min(0.09, this.bloom + 0.006 + gun.kick * 0.55);
    this.camPitch -= gun.kick * rand(0.8, 1.2);
    this.camYaw += gun.kick * rand(-0.45, 0.45);
    this.shake(id === 'shotgun' ? 0.3 : id === 'rpg' ? 0.4 : id === 'pistol' ? 0.17 : 0.1);
    this.fov -= id === 'shotgun' ? 2.5 : 0.7;
  }
  private sticky = 1;

  // camera -------------------------------------------------------------------------
  private camera(dt: number, rdt: number): void {
    const P = this.player, c = this.car, i = this.input, cam = this.pipe.camera, K = 0.0021 * (OPT.sens / 5) * (P.aim ? 0.62 : 1) * this.sticky;
    if (i.lookX || i.lookY) { this.lookT = 0; this.camYaw -= i.lookX * K; this.camPitch += i.lookY * K * 0.85 * (OPT.invert ? -1 : 1); }
    i.lookX = i.lookY = 0;
    this.lookT += dt;
    this.camYaw = wrap(this.camYaw);
    this.camPitch = clamp(this.camPitch, -0.75, 1.15);
    if (i.hit('cam')) { this.overhead = !this.overhead; this.hud.toast(this.overhead ? 'OVERHEAD VIEW' : 'STREET VIEW', ''); this.pos.set(1e9, 0, 0); }
    const [hx, hy, hz] = P.ragdoll ? P.chest() : [P.x, P.y + 1.55, P.z];
    const snap = this.pos.x > 1e8;
    let fov = 62;
    if (this.overhead) {
      const v = c ? c.speed : P.gait, h = 21 + v * 0.42, lx = clamp((c?.vx ?? P.vx) * 0.45, -14, 14), lz = clamp((c?.vz ?? P.vz) * 0.45, -14, 14), k = snap ? 1 : damp(5, dt);
      this.look.x = lerp(this.look.x, P.x + lx, k); this.look.y = P.y; this.look.z = lerp(this.look.z, P.z + lz, k);
      this.pos.set(this.look.x, lerp(snap ? h : this.pos.y, P.y + h, k), this.look.z + h * 0.55);
      this.mapYaw = Math.PI;
      fov = 52;
    } else {
      let dist = 3.5, side = 0.62, up = 0.12;
      if (c) {
        dist = 4.4 + c.len * 0.62 + c.speed * 0.035; side = 0; up = c.s.roof + 0.55 - 1.55;
        // settle behind the direction of travel once the mouse goes quiet
        if (this.lookT > 1.1 && c.speed > 2.5) { const back = c.fwd < -2, ty = back ? c.yaw : Math.atan2(c.vx + Math.sin(c.yaw) * 6, c.vz + Math.cos(c.yaw) * 6); this.camYaw += wrap(ty - this.camYaw) * damp(back ? 1.2 : 3.4, dt); this.camPitch += (0.16 - this.camPitch) * damp(2.2, dt); }
        fov = 62 + clamp(c.speed / 60, 0, 1) * 17 + c.boost * 5;
      } else if (P.aim) { dist = 2; side = 0.62; up = 0.1; fov = 50; } else if (this.aimT > 0) { dist = 2.9; fov = 58; } else if (P.gait > 6) fov = 66;
      this.camDist += (dist - this.camDist) * (snap ? 1 : damp(7, dt));
      this.side += (side - this.side) * (snap ? 1 : damp(8, dt));
      const s = Math.sin(this.camYaw), k = Math.cos(this.camYaw), cp = Math.cos(this.camPitch), dx = s * cp, dy = -Math.sin(this.camPitch), dz = k * cp, col = this.city.col;
      const sd = col.ray(hx, hy + up, hz, -k, 0, s, this.side + 0.25) - 0.25, px = hx - k * Math.min(this.side, sd), py = hy + up, pz = hz + s * Math.min(this.side, sd);
      const l = Math.max(0.5, col.ray(px, py, pz, -dx, -dy, -dz, this.camDist + 0.3) - 0.3);
      this.boom = snap || l < this.boom ? l : this.boom + (l - this.boom) * damp(6, dt);
      // follow with a touch of lag so motion reads
      const e = snap ? 1 : damp(c ? 22 : 26, dt), ty = Math.max(this.city.floorY(px - dx * this.boom, pz - dz * this.boom, py) + 0.25, py - dy * this.boom);
      this.look.set(px, lerp(snap ? py : this.look.y, py, e), pz);
      this.pos.set(px - dx * this.boom, lerp(snap ? ty : this.pos.y, ty, e), pz - dz * this.boom);
      this.look.set(this.pos.x + dx, this.pos.y + dy, this.pos.z + dz);
      this.mapYaw = this.camYaw;
    }
    this.fov += (fov - this.fov) * damp(6, dt);
    // trauma shake on top, decayed in real time
    this.trauma = Math.max(0, this.trauma - rdt * 1.5);
    this.st += rdt * 30;
    const q = this.trauma * this.trauma * [0, 0.45, 1][OPT.shake];
    cam.position.set(this.pos.x + Math.sin(this.st * 1.7) * q * 0.16, this.pos.y + Math.sin(this.st * 2.3) * q * 0.16, this.pos.z);
    cam.up.set(0, 1, 0);
    cam.lookAt(this.look.x, this.look.y, this.look.z);
    cam.rotateZ(Math.sin(this.st * 1.1) * q * 0.05);
    cam.rotateX(Math.sin(this.st * 1.9) * q * 0.018);
    cam.fov = this.fov * (cam.aspect < 1 ? 1.15 : 1);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    cam.getWorldDirection(this.fwd);
  }
  private boom = 4;
  private titleCam(dt: number): void {
    this.titleT += dt;
    // slow glides past the best corners of town
    const S: [number, number, number, number, number, number, number, number][] = [[-20, 30, 122, -44, 4, 30, -34, 0], [240, 6, 118, 206, 7, 20, -8, -34], [-164, 13, -104, -190, 8, -20, -20, 38], [262, 9, 44, 330, 12, 2, 0, -22], [-150, 40, 212, -60, 22, 40, 34, 0]];
    const L = 9, n = Math.floor(this.titleT / L) % S.length, t = (this.titleT % L) / L, [x, y, z, a, b, c, vx, vz] = S[n], cam = this.pipe.camera;
    cam.position.set(x + vx * t, y + t * 1.2, z + vz * t);
    cam.fov = 52;
    cam.up.set(0, 1, 0);
    cam.lookAt(a, b, c);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    cam.getWorldDirection(this.fwd);
    this.pos.copy(cam.position);
    this.pipe.fade = clamp(Math.max(1 - t * 12, (t - 0.93) * 14), 0, 1);
    const nx = cam.position.x + this.fwd.x * 40, nz = cam.position.z + this.fwd.z * 40;
    if (Math.hypot(nx - this.focus.x, nz - this.focus.z) > 40) this.fresh = true;
    this.focus = { x: nx, z: nz };
  }

  // world tick ---------------------------------------------------------------------
  private sim(dt: number): void {
    const P = this.player, f = this.focus;
    if (this.mode === 'play') {
      if (this.car && !P.dead) this.drive(dt); else this.walk(dt);
      this.shoot(dt);
      if (P.ragdoll) { const c = P.chest(); f.x = c[0]; f.z = c[2]; if (P.dead) { P.x = c[0]; P.z = c[2]; } } else { f.x = P.x; f.z = P.z; }
      this.lastHurt += dt;
      if (this.lastHurt > 7 && P.hp < 60 && !P.dead) P.hp = Math.min(60, P.hp + dt * 6);
    }
    this.traffic.update(dt);
    this.crowd.update(dt);
    if (this.mode === 'play') { this.police.update(dt); this.missions.update(dt); }
    this.combat.update(dt);
    const near = (c: Car): boolean => Math.hypot(c.x - f.x, c.z - f.z) < 90;
    for (const c of this.cars) {
      if (c.mode === 'parked' && c.burn < 0 && !c.air && c.speed < 0.05) { c.vx = c.vz = 0; continue; }
      const im = c.step(dt, this.city, this.fx, near(c));
      if (c.burn <= 0 && c.burn > -1 && c.hp <= 0 && !c.wreck) this.blow(c);
      if (im > 2.5) { this.audio.crash(im, c.x, c.z); if (c === this.car) { this.shake(clamp(im / 26, 0.08, 0.7)); if (im > 15) this.playerHurt((im - 13) * 1.6, null); } }
    }
    for (let i = 0; i < this.cars.length; i++) {
      const a = this.cars[i];
      for (let j = i + 1; j < this.cars.length; j++) {
        const b = this.cars[j];
        if (Math.abs(a.x - b.x) > 8 || Math.abs(a.z - b.z) > 8 || (a.speed < 0.05 && b.speed < 0.05)) continue;
        const v = collideCars(a, b, this.fx);
        if (v < 1.2) continue;
        for (const [q, o] of [[a, b], [b, a]]) {
          if (q.mode === 'parked') q.mode = 'idle';
          if (o === this.car) { q.lastHitBy = 'player'; if (q.mode === 'traffic' && v > 5) { q.ai.panic = 5; this.police.crime(v > 9 ? 4 : 1, true); } if (q.mode === 'police') this.police.crime(v * 0.6); }
        }
        this.audio.crash(v, a.x, a.z);
        if (a === this.car || b === this.car) { this.shake(clamp(v / 24, 0.06, 0.7)); if (v > 9) this.hitStop(0.04); if (v > 17) this.playerHurt((v - 15) * 1.3, null); }
      }
    }
    this.runOver();
    this.pickups(dt);
    for (const c of this.cars) if (c.gone && c === this.car) c.gone = false;
    this.cars = this.cars.filter((c) => !c.gone);
    this.ppl = this.ppl.filter((h) => !h.gone);
    this.fresh = false;
  }
  private blow(c: Car): void {
    c.wreck = true;
    c.burn = -1;
    const by = c.lastHitBy === 'player' ? this.player : null;
    if (c === this.car) this.combat.hurt(this.player, 500, null, 0, 4, 0, false);
    c.vy = 7; c.air = true; c.y += 0.2; c.yr = rand(-3, 3);
    if (by) { this.stats.wrecks++; this.career.track('wreck'); this.career.gain(5); }
    c.tag = '';
    this.combat.boom(c.x, c.y + 0.3, c.z, 1, by, c);
  }
  private runOver(): void {
    for (const c of this.cars) {
      const sp = c.speed;
      if (sp < 0.5) continue;
      const s = Math.sin(c.yaw), k = Math.cos(c.yaw);
      for (const h of this.ppl) {
        if (h.hidden || Math.abs(h.y - c.y) > 1.3) continue;
        const [hx, , hz] = h.ragdoll ? h.chest() : [h.x, 0, h.z], dx = hx - c.x, dz = hz - c.z;
        if (dx * dx + dz * dz > 16) continue;
        const lx = dx * k - dz * s, lz = dx * s + dz * k;
        if (Math.abs(lx) > c.s.w + 0.28 || lz < c.s.z0 - 0.3 || lz > c.s.z1 + 0.35) continue;
        const v = (c.vx * dx + c.vz * dz) / (Math.hypot(dx, dz) || 1);
        if (h.ragdoll) { if (sp > 4 && h.rest > 0.1) { h.shove(c.vx * 0.25, 1.4, c.vz * 0.25); if (c === this.car) this.audio.thud(hx, hz); } continue; }
        if (sp < 3.6 || v < 1.5) { const q = Math.sign(lx) || 1; h.x += k * q * 0.06; h.z -= s * q * 0.06; continue; }
        const mine = c === this.car;
        this.audio.thud(hx, hz, true);
        this.fx.blood(hx, 1, hz, c.vx / sp, c.vz / sp, 12);
        if (mine) { this.shake(clamp(sp / 50, 0.1, 0.4)); c.vx *= 0.96; c.vz *= 0.96; }
        const fx = c.vx * 0.85 + k * lx * 2, fz = c.vz * 0.85 - s * lx * 2;
        this.combat.hurt(h, sp * sp * 0.42, mine ? this.player : null, fx, 2 + sp * 0.24, fz, false);
        if (!h.ragdoll) h.ragdollStart(fx, 2 + sp * 0.24, fz);
      }
    }
  }

  private frame(t: number): void {
    const rdt = Math.min(0.1, (t - this.last) / 1000 || 0.016), i = this.input;
    this.last = t;
    this.ft = lerp(this.ft, rdt, 0.05);
    i.inCar = !!this.car;
    i.poll(rdt);
    if (this.mode === 'play' && !this.hud.menu) {
      if (i.hit('pause')) this.pause();
      if (i.hit('map')) { this.hud.mapOpen = !this.hud.mapOpen; }
      i.click = false;
    } else { this.hud.runMenu(); }
    if (i.hit('mute')) { OPT.volume = OPT.volume ? 0 : 8; this.applyOptions(); }
    const frozen = this.paused || this.hud.mapOpen;
    // time bends only for hit-stop and dying
    this.stopT -= rdt;
    let dt = frozen ? 0 : rdt * (this.stopT > 0 ? 0.06 : 1) * (this.endKind === 'WASTED' ? 0.4 : 1);
    dt = Math.min(dt, 0.066);
    this.pipe.fade = Math.max(0, this.pipe.fade - rdt * 1.6);
    if (this.mode === 'title') this.titleCam(rdt);
    U.uTime.value += dt;
    if (dt > 0) {
      const n = Math.ceil(dt / 0.0225);
      for (let s = 0; s < n; s++) this.sim(dt / n);
      i.slot = -1;
      i.wheel = 0;
    }
    if (this.endKind) this.ending(rdt);
    if (this.mode === 'play' && !frozen) this.camera(dt, rdt);
    const cam = this.pipe.camera, c = this.car, f = this.focus;
    U.uCam.value.copy(cam.position);
    this.city.update(dt);
    this.fx.focus.set(f.x, 1, f.z);
    this.sky.update(dt, cam.position, this.fwd, this.overhead ? 45 : 60);
    this.fx.update(dt, cam.position, this.sky.rain);
    this.pr.draw(this.ppl);
    this.cr.draw(this.cars, this.fx, cam.position);
    this.fx.cityCoronas(cam.position, this.fwd);
    this.fx.flush();
    this.rings.forEach((m, n) => { const k = this.marks[n]; m.visible = !!k; if (k) { m.visible = Math.hypot(k.x - f.x, k.z - f.z) > k.r + 0.4; m.position.set(k.x, this.city.groundY(k.x, k.z, 2), k.z); m.scale.set(k.r, 2.2, k.r); (m.material as THREE.ShaderMaterial).uniforms.c.value.setHex(k.c); } });
    this.pipe.exposure = this.sky.exposure;
    this.pipe.hurt = Math.max(this.player.hp < 25 && !this.player.dead && this.mode === 'play' ? 0.35 : 0, this.pipe.hurt - rdt * 1.4);
    this.hurtT -= rdt;
    this.flash = Math.max(0, this.flash - rdt * 3);
    this.pipe.flash = this.flash;
    this.pipe.speed = OPT.shake ? clamp(((c?.speed ?? 0) - 26) / 34, 0, 1) * 0.7 + (c?.boost ?? 0) * 0.5 : 0;
    this.pipe.render();
    this.hud.draw(rdt);
    this.mixAudio(dt, frozen);
  }
  private mixAudio(dt: number, frozen: boolean): void {
    const c = this.car, f = this.focus, a = this.audio;
    if (!a.ac) return;
    a.lx = f.x; a.lz = f.z; a.lyaw = this.mapYaw;
    this.skid = lerp(this.skid, c && !c.air && (c.slip > 3.2 || (c.hand && c.speed > 5)) ? clamp(c.slip / 9, 0.3, 1) : 0, damp(12, dt));
    let sd = 1e9, sx = 0, sz = 0, fire = 0, horn = !!c?.horn;
    for (const q of this.cars) {
      const d = Math.hypot(q.x - f.x, q.z - f.z);
      if (q.siren && !q.wreck && d < sd) { sd = d; sx = q.x; sz = q.z; }
      if (q.burn > 0) fire = Math.max(fire, clamp(1 - d / 25, 0, 1));
      if (q !== c && q.horn && d < 30) horn = true;
    }
    const v = c?.speed ?? 0, g = v / (c?.s.top ?? 40), gear = Math.min(4, Math.floor(g * 5)), rpm = c ? clamp((g * 5 - gear) * 0.7 + 0.25 + gear * 0.04, 0.12, 1) : 0;
    a.update({ car: !!c && !frozen, rpm: v < 1 ? 0.08 + (c?.throttle ?? 0) * 0.3 : rpm, load: Math.abs(c?.throttle ?? 0), skid: this.skid, siren: sd < 110 ? 1 : 0, sx, sz, rain: this.sky.rain, sea: clamp((f.x - 190) / 60, 0, 1), speed: v, heli: this.police.heliNear, fire, horn: horn && !frozen, paused: frozen || this.mode === 'title', acc: c?.s.acc ?? 10 });
  }
}
