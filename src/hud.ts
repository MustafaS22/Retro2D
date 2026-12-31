import { PAINTS, SPEC, type CarType } from './cars';
import { PIER_Z } from './city';
import { MEDAL } from './career';
import { GUNS } from './combat';
import { OPT, type Game } from './game';
import type { Col } from './geo';
import { carIcon, gunIcon, portrait } from './icons';
import { BTNS } from './input';
import type { GunId } from './people';
import { logo, logoWidth, type Logo } from './logo';
import { C, Pen } from './pixel';
import { clamp } from './util';

export interface MenuItem {
  label: string; value?: string; act: (d: number) => void; off?: boolean;
  /** 0..1, drawn as a slider (adjustable) or a progress bar */
  bar?: number;
  /** left and right change the value */
  adj?: boolean;
  /** drawn as keyboard keys */
  keys?: string[];
  /** a line of help, a picture and facts for the side card */
  hint?: string; gun?: GunId; car?: { type: CarType; paint?: number }; facts?: [string, number | string][];
}
export interface Menu { title: string; items: MenuItem[]; sel: number; sub?: string; back?: () => void }
export interface Result { title: string; head: string; m: number; rows: [string, string][]; best: boolean }
export interface Blip { x: number; z: number; c: string; big?: boolean; label?: string; i?: string }

const gunFacts = (id: GunId): [string, number | string][] => { const g = GUNS[id]; return [['DAMAGE', (g.dmg * Math.max(1, g.pellets)) / 200], ['FIRE RATE', 0.08 / g.rate], ['RANGE', g.range / 150], ['MAGAZINE', g.clip ? String(g.clip) : '-']]; };
const carFacts = (t: CarType): [string, number | string][] => { const s = SPEC[t]; return [['TOP SPEED', s.top / 68], ['PICKUP', s.acc / 22], ['GRIP', s.grip / 13], ['TOUGHNESS', s.hp / 1500]]; };

/** everything 2D: drawn on a low-res canvas scaled with hard pixels, like the world behind it */
export class Hud extends Pen {
  private map: HTMLCanvasElement;
  private names: { n: string; x: number; z: number }[] = [];
  k = 4;
  starPulse = 0;
  private hitT = 0; private hitHead = false; private hitKill = false;
  private toasts: { a: string; b: string; t: number }[] = [];
  private sub = { who: '', text: '', t: 0 };
  private ban = { a: '', b: '', t: 0, age: 0, c: C.white as string };
  private area = ''; private areaT = 0;
  private radio = 0;
  private cash = 0;
  prompt = '';
  repT = 0;
  private card: Result | null = null;
  private cardT = 0;
  objective = '';
  private objKey = ''; private objT = 0;
  timer = -1;
  mapOpen = false;
  menu: Menu | null = null;
  private shown = ''; private menuT = 1;
  /** mission, race and pickup blips for radar and map */
  blips: Blip[] = [];

  constructor(private g: Game) {
    super();
    this.el.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;image-rendering:pixelated';
    document.body.appendChild(this.el);
    this.map = this.buildMap();
    this.nameAreas();
  }
  resize(): void {
    const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, 3), small = h < 500 || w < 600;
    // finer than the world on a desktop, bigger on a phone
    this.k = Math.max(1, Math.floor(Math.min((w * d) / (small ? 300 : 420), (h * d) / (small ? 176 : 236))));
    this.W = this.el.width = Math.ceil((w * d) / this.k);
    this.H = this.el.height = Math.ceil((h * d) / this.k);
    this.el.style.width = (this.W * this.k) / d + 'px';
    this.el.style.height = (this.H * this.k) / d + 'px';
  }

  // events ----------------------------------------------------------------
  hit(head: boolean, kill: boolean): void { this.hitT = kill ? 0.3 : 0.16; this.hitHead = head; this.hitKill = kill; }
  toast(a: string, b: string): void { this.toasts.push({ a, b, t: 3.2 }); if (this.toasts.length > 3) this.toasts.shift(); }
  say(who: string, text: string, t = 1.6 + text.length * 0.052): void { this.sub = { who, text, t }; }
  get talking(): boolean { return this.sub.t > 0; }
  hush(): void { this.sub.t = 0; }
  banner(a: string, b = '', c: string = C.white, t = 4): void { this.ban = { a, b, t, age: 0, c }; }
  result(r: Result): void { this.card = r; this.cardT = 0; }
  station(): void { this.radio = 2.5; }

  // map -------------------------------------------------------------------
  private buildMap(): HTMLCanvasElement {
    const m = document.createElement('canvas');
    m.width = m.height = 400;
    const c = m.getContext('2d')!, r = (x0: number, z0: number, x1: number, z1: number, col: string): void => { c.fillStyle = col; c.fillRect((x0 + 400) / 2, (z0 + 400) / 2, (x1 - x0) / 2, (z1 - z0) / 2); };
    r(-400, -400, 400, 400, '#123a58');
    const { city } = this.g;
    for (let z = -398; z < 400; z += 2) for (let x = -398; x < 400; x += 2) {
      const s = city.surface(x, z);
      if (s !== 'water') r(x - 1, z - 1, x + 1, z + 1, s === 'grass' ? '#17462a' : s === 'sand' ? '#8a5630' : '#352d4a');
    }
    const at = (v: number): number => (v + 400) / 2;
    for (const f of city.footprints) {
      if (Math.max(f.hx, f.hz) < 1.5) continue;
      const S = Math.sin(f.yaw), C = Math.cos(f.yaw);
      c.fillStyle = f.h > 40 ? '#6d6685' : '#4d4566';
      c.beginPath();
      for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) c.lineTo(at(f.x + a * f.hx * C + b * f.hz * S), at(f.z - a * f.hx * S + b * f.hz * C));
      c.fill();
    }
    c.lineCap = c.lineJoin = 'round';
    const line = (pts: [number, number][], w: number, col: string): void => { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); for (const [x, z] of pts) c.lineTo(at(x), at(z)); c.stroke(); };
    for (const e of city.net.roads) if (!e.fast) line(e.pts, e.hw * 0.95, '#9590a8');
    for (const e of city.net.roads) if (e.fast) { line(e.pts, e.hw + 3, '#2a1f38'); line(e.pts, e.hw, '#e0a860'); }
    r(232, PIER_Z - 7, 335, PIER_Z + 7, '#b57c48');
    return m;
  }
  /** satnav: the way to the main objective, worked out twice a second while driving */
  private route: [number, number][] = [];
  private routeT = 0;
  private drawRoute(c: CanvasRenderingContext2D, at: (x: number, z: number) => [number, number], w: number): void {
    const g = this.g, b = this.blips.find((q) => q.big), now = performance.now();
    if (!b) { this.route = []; return; }
    if (now > this.routeT) { this.routeT = now + 450; this.route = Math.hypot(b.x - g.focus.x, b.z - g.focus.z) > 40 ? g.city.net.path(g.focus.x, g.focus.z, b.x, b.z, g.player.y) : []; }
    if (this.route.length < 2) return;
    c.lineCap = c.lineJoin = 'round';
    for (const [k, col] of [[2, C.ink], [1, b.c]] as const) { c.strokeStyle = col; c.lineWidth = w * k; c.beginPath(); for (const [x, z] of this.route) c.lineTo(...at(x, z)); c.stroke(); }
  }
  /** one name in the middle of each district */
  private nameAreas(): void {
    const m = new Map<string, [number, number, number]>(), { city } = this.g;
    for (let z = -390; z < 400; z += 20) for (let x = -390; x < 400; x += 20) { if (city.surface(x, z) === 'water') continue; const n = city.areaName(x, z), q = m.get(n) ?? [0, 0, 0]; q[0] += x; q[1] += z; q[2]++; m.set(n, q); }
    this.names = [...m].filter(([, q]) => q[2] > 3).map(([n, q]) => ({ n, x: q[0] / q[2], z: q[1] / q[2] - (n === 'Coral Beach' ? 190 : 0) }));
  }
  /** dial with health down the left side and armor down the right */
  private radar(): void {
    const g = this.g, c = this.c, R = 30, cx = R + 13, cy = this.H - R - 13, z = (g.car ? 0.5 - clamp(g.car.speed / 60, 0, 1) * 0.16 : 0.66), yaw = g.mapYaw, f = g.focus, now = performance.now(), hp = g.player.hp;
    this.disc(cx, cy, R + 6, C.ink);
    this.arc(cx, cy, R + 2, R + 5, 0.52, 0.98, hp / 100, hp < 30 && now % 400 > 200 ? C.white : hp < 30 ? C.red : C.green, '#352d4a');
    // armor runs up from the foot of the dial, mirrored
    c.save(); c.translate(cx * 2 + 1, 0); c.scale(-1, 1);
    this.arc(cx, cy, R + 2, R + 5, 0.52, 0.98, g.armor / 100, C.blue, '#352d4a');
    c.restore();
    if (g.police.stars) this.disc(cx, cy, R + 1, now % 360 > 180 ? C.red : '#2f55b5');
    c.save();
    c.beginPath();
    c.arc(cx, cy, R, 0, 7);
    c.clip();
    this.rect(cx - R, cy - R, R * 2, R * 2, '#123a58');
    c.imageSmoothingEnabled = false;
    c.translate(cx, cy);
    // screen up is camera forward
    c.rotate(yaw + Math.PI);
    c.scale(z * 2, z * 2);
    c.drawImage(this.map, -(f.x + 400) / 2, -(f.z + 400) / 2);
    this.drawRoute(c, (x, y) => [(x - f.x) / 2, (y - f.z) / 2], 1.6 / z);
    c.restore();
    const put = (x: number, zz: number, edge: boolean, m = R - 3): [number, number] | null => {
      const dx = (x - f.x) * z, dz = (zz - f.z) * z, a = yaw + Math.PI, px = dx * Math.cos(a) - dz * Math.sin(a), py = dx * Math.sin(a) + dz * Math.cos(a), d = Math.hypot(px, py);
      if (d > m && !edge) return null;
      const q = d > m ? m / d : 1;
      return [Math.round(cx + px * q), Math.round(cy + py * q)];
    };
    const dot = (x: number, zz: number, col: string, edge: boolean, s = 3): void => { const p = put(x, zz, edge); if (p) { this.rect(p[0] - (s >> 1) - 1, p[1] - (s >> 1) - 1, s + 2, s + 2, C.ink); this.rect(p[0] - (s >> 1), p[1] - (s >> 1), s, s, col); } };
    if (g.police.stars) { for (const q of g.cars) if (q.mode === 'police') dot(q.x, q.z, '#4a84dd', false, 3); for (const q of g.ppl) if (q.role === 'cop' && !q.dead) dot(q.x, q.z, C.blue, false, 1); }
    for (const q of g.ppl) if (q.role === 'gang' && !q.dead) dot(q.x, q.z, C.red, false, 2);
    for (const b of this.blips) if (b.i || b.big) { const p = put(b.x, b.z, !!b.big); if (p) this.icon(b.i ?? 'goal', p[0], p[1], b.c); } else dot(b.x, b.z, b.c, false);
    // the player
    const a = g.car ? g.car.yaw : g.player.yaw, h = a - yaw;
    for (const [s, col] of [[5.4, C.ink], [3.9, C.white]] as const) { c.fillStyle = col; c.beginPath(); for (const [q, l] of [[0, 1.2], [2.5, 1], [Math.PI, 0.3], [-2.5, 1]]) { const w = h + q; c.lineTo(cx + 0.5 - Math.sin(w) * s * l, cy + 0.5 - Math.cos(w) * s * l); } c.fill(); }
    const n = put(f.x, f.z - 1e4, true, R + 3);
    if (n) { this.disc(n[0], n[1], 4, C.ink); this.tiny('N', n[0] + 1, n[1] - 2, C.white, 0.5); }
    // beside the dial: rep when it moves, then the district
    const x = cx + R + 11;
    if (this.repT > 0) { const { level, at, need } = g.career.rank; this.tiny('REP LEVEL ' + level, x, this.H - 31, C.cyan, 0, true); this.bar(x + 1, this.H - 23, 50, 3, at / need, C.cyan); }
    if (this.areaT > 0 && this.sub.t <= 0) this.text(this.area, x, this.H - 15, C.white);
  }

  private fullMap(): void {
    const g = this.g, { W, H, c } = this, wide = W > H + 120, S = Math.min(H - 16, W - 16), x0 = wide ? Math.round((W - S) / 2 + 48) : (W - S) / 2, y0 = Math.round((H - S) / 2), span = 720, q = S / span;
    this.rect(0, 0, W, H, '#0a2038');
    this.panel(x0, y0, S, S, C.pink, '#123a58');
    c.imageSmoothingEnabled = false;
    c.drawImage(this.map, 20, 20, 360, 360, x0, y0 + 2, S, S - 2);
    const at = (x: number, z: number): [number, number] => [Math.round(x0 + (x + 360) * q), Math.round(y0 + (z + 360) * q)];
    // names that would sit on another name are left out
    const used: number[][] = [];
    for (const n of this.names) {
      const [a, b] = at(n.x, n.z), L = this.wrap(n.n, 36, 'tiny'), w = Math.max(...L.map((l) => this.width(l, 1, 'tiny'))) / 2 + 2, h = L.length * 3.5 + 1, cx = Math.min(a, x0 + S - w - 2);
      if (used.some((u) => Math.abs(u[0] - cx) < u[2] + w && Math.abs(u[1] - b) < u[3] + h)) continue;
      used.push([cx, b, w, h]);
      L.forEach((l, i) => this.tiny(l, cx, b + (i - L.length / 2) * 7, '#d6ccb8', 0.5, true));
    }
    this.drawRoute(c, at, 2);
    const P = g.city.places;
    for (const [k, i, col] of [['guns', 'gun', C.gold], ['guns2', 'gun', C.gold], ['spray', 'spray', C.cyan], ['safe', 'home', C.green], ['cars', 'car', '#d294f2']]) if (P[k]) this.icon(i, ...at(P[k].x, P[k].z), col);
    for (const b of this.blips) { const [x, y] = at(b.x, b.z); if (b.i || b.big) this.icon(b.i ?? 'goal', x, y, b.c); else { this.rect(x - 2, y - 2, 5, 5, C.ink); this.rect(x - 1, y - 1, 3, 3, b.c); } if (b.label) this.text(b.label, x + 7, y - 3, b.c); }
    const [px, py] = at(g.focus.x, g.focus.z), a = g.car ? g.car.yaw : g.player.yaw, t = (performance.now() / 900) % 1;
    this.ring(px, py, 4 + t * 9, t < 0.6 ? C.white : '#ffffff60');
    for (const [s, col] of [[6.5, C.ink], [4.6, C.white]] as const) { c.fillStyle = col; c.beginPath(); for (const [w, l] of [[0, 1.2], [2.5, 1], [Math.PI, 0.3], [-2.5, 1]]) c.lineTo(px + 0.5 + Math.sin(a + w) * s * l, py + 0.5 + Math.cos(a + w) * s * l); c.fill(); }
    if (!wide) return;
    this.big('CITY MAP', 14, 14, 2, '#ffb0d4', C.pink);
    this.tiny(this.area, 15, 34, C.cyan);
    [['goal', C.pink, 'YOUR JOB'], ['home', C.green, 'SAFEHOUSE'], ['gun', C.gold, 'GUN SHOP'], ['car', '#d294f2', 'CAR DEALER'], ['spray', C.cyan, 'RESPRAY'], ['flag', C.cyan, 'STREET RACE'], ['skull', C.red, 'RAMPAGE']].forEach(([i, col, n], j) => { this.icon(i, 19, 52 + j * 14, col, false); this.flat(n, 30, 49 + j * 14, C.dim); });
    this.hints(14, H - 18, [['M', 'CLOSE']]);
  }

  // in play ---------------------------------------------------------------
  draw(dt: number): void {
    const g = this.g, { c, W, H } = this;
    c.clearRect(0, 0, W, H);
    this.hitT -= dt; if (!this.card) { this.ban.t -= dt; this.ban.age += dt; } this.areaT -= dt; this.radio -= dt; this.repT -= dt; this.menuT += dt;
    if (!g.paused) this.sub.t -= dt;
    this.starPulse = Math.max(0, this.starPulse - dt);
    this.cash += (g.cash - this.cash) * Math.min(1, dt * 9);
    if (Math.abs(g.cash - this.cash) < 1) this.cash = g.cash;
    // news waits for a banner or result card to leave
    if (!this.card && this.ban.t <= 0) for (const t of this.toasts) t.t -= dt;
    this.toasts = this.toasts.filter((t) => t.t > 0);
    if (g.mode === 'title') { this.title(); this.drawMenu(); return; }
    const a = g.city.areaName(g.focus.x, g.focus.z);
    if (a !== this.area) { this.area = a; this.areaT = 3.5; }
    g.input.canJob = this.prompt.startsWith('T ');
    if (this.mapOpen) { this.fullMap(); return; }
    // a menu has the screen to itself
    if (this.menu) { this.drawMenu(); return; }

    if (g.hurtT > 0) { const q = g.hurtDir - g.camYaw, r = 40; for (let i = -6; i <= 6; i++) { const w = q + i * 0.055, t = 4 - Math.abs(i) * 0.4; this.rect(W / 2 - Math.sin(w) * r - t / 2, H / 2 - Math.cos(w) * r - t / 2, t, t, C.red); } }
    this.waypoint();
    if (!g.player.dead && !g.paused) this.crosshair();
    this.radar();
    this.corner();
    // on a phone the dialogue card needs that spot
    if (g.car && !(g.input.touch && this.sub.t > 0)) this.speedo();
    this.task(dt);
    if (this.sub.t > 0) this.speech(); else if (this.prompt) this.offer();
    if (g.input.touch && !g.paused) this.touch();
    if (this.ban.t > 0 && !this.card) this.headline();
    if (this.card) this.drawCard(dt);
  }
  /** top right: money, heat, weapon, then news */
  private corner(): void {
    const g = this.g, { W } = this, tc = g.input.touch, R = W - 9 - (tc ? Math.round((58 * W) / innerWidth) : 0), up = g.cash - this.cash > 1, down = this.cash - g.cash > 1, money = '$' + Math.round(this.cash).toLocaleString('en-US');
    this.big(money, R - 4, 8, 2, up ? '#fff3a0' : down ? '#ffa86a' : '#d8fff4', up ? C.gold : down ? C.red : C.cyan, 1);
    this.tiny(g.sky.clock(), R - this.width(money, 2, 'big') - 12, 16, C.white, 1, true);
    let y = 29;
    const st = g.police.stars, cool = st > 0 && g.police.unseen > 1;
    if (st) {
      for (let i = 0; i < 5; i++) { const on = i < st, dim = cool && performance.now() % 500 > 250; this.icon('star', R - 5 - (4 - i) * 12, y + 5 - (on && this.starPulse > 0 ? Math.round(Math.abs(Math.sin(this.starPulse * 18)) * 3) : 0), on && !dim ? C.gold : '#4d4566'); }
      y += 14;
    }
    const gun = GUNS[g.player.gun];
    if (!g.car || g.driveBy) {
      let x = R;
      if (gun.clip) {
        const re = g.reloadT > 0;
        if (re) { this.text('RELOADING', x, y + 4, C.gold, 1); x -= this.width('RELOADING') + 7; }
        else { const rest = String(g.ammo[gun.id]); this.tiny(rest, x, y + 9, C.dim, 1, true); x -= Math.max(9, this.width(rest, 1, 'tiny')) + 4; this.text(String(g.clip), x, y, g.clip === 0 ? C.red : g.clip <= gun.clip * 0.25 ? C.gold : C.white, 1, 2); x -= 28; }
      }
      const im = gunIcon(gun.id, 40, 16, true);
      if (im) this.c.drawImage(im, x - 40, y);
      if (im) y += 20;
    }
    if (this.card || this.ban.t > 0) return;
    this.toasts.forEach((t, i) => {
      const w = Math.max(this.width(t.a), this.width(t.b)) + 14, h = t.b ? 23 : 13, slide = clamp(t.t - 3, 0, 0.2) * 5 + clamp(0.2 - t.t, 0, 0.2) * 5, x = Math.round(R - w + slide * (w + 20)), ty = y + 5 + i * 27;
      this.rect(x - 1, ty - 1, w + 2, h + 2, C.ink); this.rect(x, ty, w, h, '#100c1ce0'); this.rect(x + w - 2, ty, 2, h, C.pink);
      this.flat(t.a, x + w - 7, ty + 3, C.white, 1); if (t.b) this.flat(t.b, x + w - 7, ty + 13, C.gold, 1);
    });
  }
  private speedo(): void {
    const g = this.g, c = g.car!, { W, H } = this, tc = g.input.touch, R = 28, x = tc ? 120 : W - R - 12, y = H - R - 9, v = c.speed * 2.237, f = clamp(v / (c.s.top * 2.237 * 1.05), 0, 1), hurt = c.hp / c.s.hp;
    this.disc(x, y, R + 2, '#08060fb8');
    this.arc(x, y, R - 4, R, 0.625, 1.375, f, f > 0.86 ? C.pink : C.cyan, '#352d4a');
    this.arc(x, y, R - 7, R - 6, 0.625, 1.375, g.nos, C.gold, '#241c38');
    for (let i = 0; i <= 6; i++) { const a = (0.625 + i * 0.125) * 6.28319; this.rect(x + Math.sin(a) * (R - 2), y - Math.cos(a) * (R - 2), 1, 1, C.ink); }
    this.text(String(Math.round(v)), x + 1, y - 9, C.white, 0.5, 2);
    this.tiny('MPH', x + 1, y + 9, C.dim, 0.5);
    this.bar(x - 11, y + 19, 23, 3, hurt, hurt < 0.3 ? C.red : hurt < 0.6 ? C.gold : C.green);
    if (this.radio > 0) this.text(g.audio.stationName, tc ? x : W - 10, y - R - 14, C.pink, tc ? 0.5 : 1);
  }
  /** top left: what to do now */
  private task(dt: number): void {
    const g = this.g, key = this.objective.replace(/\d+/g, '');
    if (key !== this.objKey) { this.objKey = key; this.objT = 0; }
    this.objT += dt;
    let y = 8;
    if (this.objective) {
      const head = g.missions.active ? g.missions.name : 'NEXT', L = this.wrap(this.objective, Math.min(160, this.W * 0.42)), w = Math.max(this.width(head, 1, 'tiny'), ...L.map((l) => this.width(l))) + 14, h = 13 + L.length * 10, e = 1 - clamp(this.objT * 5, 0, 1), x = Math.round(9 - e * e * (w + 12));
      this.rect(x - 1, y - 1, w + 2, h + 2, C.ink); this.rect(x, y, w, h, this.objT < 0.5 && this.objT > 0.2 ? '#6b1250e8' : '#100c1cd0'); this.rect(x, y, 2, h, C.pink);
      this.tiny(head, x + 7, y + 3, C.pink);
      L.forEach((l, i) => this.flat(l, x + 7, y + 11 + i * 10));
      y += h + 6;
    }
    if (this.timer >= 0) { const m = Math.floor(this.timer / 60), s = Math.floor(this.timer % 60), low = this.timer < 10; this.big(`${m}:${String(s).padStart(2, '0')}`, 10, y, 2, low ? '#ffa86a' : '#fff3a0', low ? C.red : C.gold); }
  }
  /** turn "F  GO INSIDE" into a key and a label */
  private offer(): void {
    const g = this.g, { W, H } = this, m = /^([A-Z]) {2}(.*)$/.exec(this.prompt), say = m ? m[2] : this.prompt, k = m ? (g.input.touch ? (m[1] === 'T' ? 'START' : 'CAR') : g.input.pad ? (m[1] === 'T' ? 'PAD >' : 'Y') : m[1]) : '', kw = k ? Math.max(9, this.width(k, 1, 'tiny') + 6) + 6 : 0, w = kw + this.width(say) + 14, x = Math.round((W - w) / 2), y = H - 34;
    this.rect(x - 1, y - 1, w + 2, 19, C.ink); this.rect(x, y, w, 17, '#100c1cd8'); this.rect(x, y + 15, w, 2, C.gold);
    if (k) this.key(k, x + 6, y + 3, C.gold);
    this.flat(say, x + 7 + kw, y + 4);
  }
  /** a phone-call card: face, name, line */
  private speech(): void {
    // thumbs own the bottom right on a phone: stay left of the buttons, or above them when upright
    const { W, H } = this, tc = this.g.input.touch, tall = H > W, R = tc && !tall ? W - Math.ceil((264 * W) / innerWidth) : W, room = tc && !tall ? R - 98 : clamp(W - 176, 130, 230), face = this.sub.who ? portrait(this.sub.who, 34) : null, fw = face ? 38 : 0, L = this.wrap(this.sub.text, room - fw - (tc ? 16 : 0)), tw = Math.max(this.width(this.sub.who || ' '), ...L.map((l) => this.width(l))), w = tw + fw + 16, h = Math.max(face ? 34 : 0, 8 + L.length * 10 + (this.sub.who ? 9 : 0)), x = tc && !tall ? 90 : clamp(Math.round((W - w) / 2), tall ? 4 : Math.min(86, W - w - 4), W), y = tc && tall ? Math.round(H * 0.6) - h : H - h - 10;
    this.rect(x - 1, y - 1, w + 2, h + 2, C.ink); this.rect(x, y, w, h, '#100c1ce0');
    if (face) { this.rect(x, y, 36, h, '#55208a'); for (let i = 0; i < h; i += 3) this.rect(x, y + i, 36, 1, '#7f35bb'); this.c.drawImage(face, x + 1, y + h - 34); this.rect(x + 36, y, 1, h, C.ink); }
    let ty = y + 5;
    if (this.sub.who) { this.tiny(this.sub.who, x + fw + 7, ty, C.pink); ty += 9; }
    L.forEach((l, i) => this.flat(l, x + fw + 7, ty + i * 10));
  }
  private headline(): void {
    // the opening banner carries the logo itself
    const { W, H, ban } = this, own = ban.a === 'ROISTO', lh = Math.round(Math.min(H * 0.17, W * 0.15)), sc = [4, 3, 2].find((q) => this.width(ban.a, q, 'big') < W - 30) ?? 1, th = own ? Math.round(lh * 1.13) + 3 : 7 * sc, h = th + (ban.b ? 27 : 14), y = Math.round(H * 0.3), inn = 1 - clamp(ban.age * 5, 0, 1), out = 1 - clamp(ban.t * 6, 0, 1), dx = Math.round((-inn * inn * inn + out * out) * W);
    this.slab(dx - 20, y - 8, W + 40, h, '#08060fc0', 0);
    this.rect(dx - 20, y - 8, W + 40, 1, ban.c); this.rect(-dx - 20, y - 9 + h, W + 40, 1, ban.c);
    if (own) this.wordmark(Math.round((W - logoWidth(lh)) / 2) + dx, y - 2, lh);
    else this.big(ban.a, W / 2 - 4 + dx, y, sc, C.white, ban.c, 0.5);
    if (ban.b) this.text(ban.b, W / 2 - dx, y + th + 6, C.gold, 0.5);
  }
  private medal(x: number, y: number, m: number, r = 11): void {
    if (!m) return;
    this.rect(x - 6, y - r - 9, 5, 12, '#ff64ad');
    this.rect(x + 2, y - r - 9, 5, 12, '#4fe6dc');
    this.disc(x, y, r + 1, C.ink);
    this.disc(x, y, r, MEDAL[m]);
    this.disc(x, y, r - 3, ['', '#a85e2e', '#98a2b4', '#e8a820'][m]);
    this.icon('star', x, y, C.white, false);
  }
  /** result card: slides in, counts up line by line, leaves by itself */
  private drawCard(dt: number): void {
    const k = this.card!, { W, H } = this, t = (this.cardT += dt), n = k.rows.length, w = 200, h = 50 + n * 12, out = clamp((t - 6.5) * 4, 0, 1), inn = clamp(t * 4, 0, 1), e = 1 - (1 - inn) * (1 - inn);
    if (out >= 1) { this.card = null; return; }
    const x = Math.round((W - w) / 2), y = Math.round(H * 0.2 - (1 - e) * (H * 0.2 + h) - out * out * (H * 0.2 + h)), col = k.m ? MEDAL[k.m] : C.pink, end = k.m ? 142 : w - 10;
    this.panel(x, y, w, h, col, '#100c1cf4');
    this.tiny(k.title, x + 10, y + 9, C.cyan);
    this.big(k.head, x + 9, y + 19, this.width(k.head, 2, 'big') < (k.m ? 132 : w - 20) ? 2 : 1, C.white, col);
    k.rows.forEach(([a, b], i) => { if (t < 0.35 + i * 0.16) return; const ry = y + 43 + i * 12; if (i % 2 === 0) this.rect(x + 6, ry - 2, end - 2, 11, '#ffffff0c'); this.flat(a, x + 10, ry, C.dim); this.flat(b, x + end, ry, a === 'PAID' || a === 'PRIZE' ? C.gold : C.white, 1); });
    if (k.m && t > 0.5) this.medal(x + w - 28, y + 40 - Math.round(Math.max(0, 0.8 - t) * 60), k.m, 13);
    if (k.best && t > 0.9 && Math.sin(t * 9) > -0.5) this.tiny('NEW BEST', x + w - 27, y + h - 11, C.pink, 0.5);
  }
  private crosshair(): void {
    const g = this.g, x = this.W >> 1, y = this.H >> 1;
    if (g.overhead) return;
    if (GUNS[g.player.gun].clip && (!g.car || g.driveBy)) {
      const r = Math.round(2 + g.bloom * 90), col = g.onTarget ? C.red : C.white;
      this.rect(x - 1, y - 1, 3, 3, C.ink);
      this.rect(x, y, 1, 1, col);
      if (g.player.aim || g.bloom > 0.005) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { this.rect(x + dx * (r + 2) - (dx ? 1 : 1), y + dy * (r + 2) - 1, 3, 3, C.ink); this.rect(x + dx * (r + 2), y + dy * (r + 2), 1, 1, col); }
    }
    if (this.hitT > 0) { const col = this.hitKill ? C.red : this.hitHead ? C.gold : C.white; for (let i = 3; i < (this.hitKill ? 8 : 6); i++) for (const [a, b] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) this.rect(x + a * i, y + b * i, 1, 1, col); if (this.hitHead && this.hitKill) this.big('HEADSHOT', x, y + 16, 1, C.gold, '#f0b01c', 0.5); }
  }
  /** big objective blips also get a marker in the world view */
  private waypoint(): void {
    const g = this.g, { W, H } = this;
    for (const b of this.blips) {
      if (!b.big) continue;
      const d = Math.hypot(b.x - g.focus.x, b.z - g.focus.z);
      if (d < 12) continue;
      const p = g.project(b.x, g.city.baseY(b.x, b.z) + 3.4, b.z), m = 18;
      let x = (p.x * 0.5 + 0.5) * W, y = (0.5 - p.y * 0.5) * H;
      if (p.behind) { x = p.x > 0 ? m : W - m; y = H * 0.55; }
      x = clamp(x, m, W - m);
      y = clamp(y, 74, H - 84);
      this.icon('goal', x, y + Math.round(Math.sin(performance.now() / 260)), b.c);
      this.tiny(Math.round(d) + 'M', x + 1, y - 13, C.white, 0.5, true);
    }
  }
  private touch(): void {
    const g = this.g, d = this.W / innerWidth, st = g.input.stick, on = new Set(g.input.held.values());
    if (st) { this.ring(st.x * d, st.y * d, 52 * d, C.dim); this.disc(Math.round((st.x + st.dx * 40) * d), Math.round((st.y + st.dy * 40) * d), Math.round(14 * d), C.white); }
    for (const b of BTNS) {
      if ((b.car && !g.car) || (b.foot && g.car) || (b.id === 'job' && !g.input.canJob)) continue;
      const x = (innerWidth - b.x) * d, y = (b.y < 0 ? -b.y : innerHeight - b.y) * d, held = on.has(b.id);
      this.disc(Math.round(x), Math.round(y), Math.round(b.r * d), held ? '#ff64ad90' : '#08060f70');
      this.ring(x, y, b.r * d, held ? C.pink : C.dim);
      this.text(b.label, x, y - 3, C.white, 0.5);
    }
  }

  private title(): void {
    const { W, H } = this, x = 12, y = Math.round(H * 0.06);
    // dark falls off toward the city so the menu always reads
    const cw = Math.ceil(W / 40);
    for (let i = 0; i < 24; i++) this.rect(i * cw, 0, cw, H, `rgba(8,6,15,${(0.72 * (1 - i / 24)).toFixed(2)})`);
    const l = this.wordmark(x, y, Math.round(Math.min(H * 0.24, W * 0.16))), ty = y + l.h + 3;
    this.slab(x + 2, ty, this.width('EVERYBODY WANTS A PIECE') + 16, 13, C.ink, 4);
    this.slab(x + 3, ty + 1, this.width('EVERYBODY WANTS A PIECE') + 14, 11, C.cyan, 3);
    this.flat('EVERYBODY WANTS A PIECE', x + 12, ty + 3, C.ink);
  }
  /** the logo, with a glint running over the letters now and then */
  private wordmark(x: number, y: number, h: number): Logo {
    const l = logo(h), { c } = this, g = (performance.now() / 1000) % 6;
    c.drawImage(l.art, x, y);
    if (g < 0.9 && OPT.flash) {
      const q = this.shine.getContext('2d')!, at = (g / 0.9) * (l.w + h) - h * 0.3;
      this.shine.width = l.w; this.shine.height = l.h;
      q.drawImage(l.face, 0, 0);
      q.globalCompositeOperation = 'source-in';
      q.fillStyle = '#ffffffb0';
      q.beginPath(); for (let j = 0; j < l.h; j++) { q.rect(Math.round(at - j * 0.5), j, 9, 1); q.rect(Math.round(at - j * 0.5) + 12, j, 3, 1); }
      q.fill();
      c.drawImage(this.shine, x, y);
    }
    return l;
  }
  private shine = document.createElement('canvas');

  // menus -----------------------------------------------------------------
  /** where the open menu sits; drawing and clicking share it */
  private frame(m: Menu): { w: number; iy: number; rh: number; bare: boolean; vr: number; side: number } {
    const { W, H } = this, bare = m.title === 'MAIN MENU', n = m.items.length;
    if (bare) { const rh = H < 200 ? 14 : 17; return { w: 150, iy: H - n * rh - (H < 200 ? 10 : 26), rh, bare, vr: 140, side: 0 }; }
    const roomy = W >= 380, w = roomy ? Math.round(Math.min(250, W * 0.56)) : W, iy = H < 200 ? 42 : 54;
    return { w, iy, rh: clamp(Math.floor((H - iy - 22) / n), 10, 18), bare, vr: w - 28, side: roomy ? w + 12 : 0 };
  }
  private hints(x: number, y: number, list: [string, string][]): void { for (const [k, l] of list) { x += this.key(k, x, y) + 5; this.tiny(l, x, y + 2, C.dim); x += this.width(l, 1, 'tiny') + 10; } }
  drawMenu(): void {
    const m = this.menu, g = this.g, { W, H } = this;
    if (!m) return;
    const { w, iy, rh, bare, vr, side } = this.frame(m), id = m.title;
    if (id !== this.shown) { this.shown = id; this.menuT = bare ? 1 : 0; }
    const e = 1 - clamp(this.menuT * 7, 0, 1), dx = -Math.round(e * e * 60), ty = Math.floor((rh - 7) / 2);
    if (!bare) {
      this.rect(0, 0, W, H, '#08060f8c');
      this.slab(dx - 60, 0, w + 34, H, C.pink, 26);
      this.slab(dx - 63, 0, w + 34, H, '#100c1cfa', 26);
      this.big(m.title, 16 + dx, H < 200 ? 9 : 15, 2, '#ffb0d4', C.pink);
      if (m.sub && !(side && m.title === 'PAUSED')) this.tiny(m.sub, 17 + dx, H < 200 ? 29 : 37, C.gold);
    }
    const f = W / innerWidth, px = g.input.px * f, py = g.input.py * f;
    m.items.forEach((it, i) => {
      const y = iy + i * rh;
      if (px >= 0 && px < w && py >= y && py < y + rh && this.moved) m.sel = i;
      const on = m.sel === i, col = it.off ? C.mute : on ? C.white : bare ? C.white : C.dim, x = 17 + dx + (on ? 4 : 0);
      if (on) { this.slab(dx - 12, y, (bare ? w : w - 6) + 6, rh - 1, it.off ? '#352d4a' : bare ? C.pink : '#a81c6c', Math.round(rh / 3)); this.rect(7 + dx, y + ty + 1, 2, 5, bare ? C.ink : C.gold); this.rect(9 + dx, y + ty + 2, 1, 3, bare ? C.ink : C.gold); }
      if (bare && !on) this.text(it.label, x, y + ty, col); else this.flat(it.label, x, y + ty, bare ? C.ink : col);
      const ry = y + ty, r = vr + dx;
      if (it.keys) { let kx = r; for (const k of [...it.keys].reverse()) { kx -= Math.max(9, this.width(k, 1, 'tiny') + 6); this.key(k, kx, ry - 2); kx -= 4; } return; }
      if (it.bar !== undefined) {
        const v = Math.round(it.bar * 10);
        if (it.adj) for (let q = 0; q < 10; q++) this.rect(r - 60 + q * 6, ry + 1, 5, 5, q < v ? (on ? C.gold : C.cyan) : '#4d4566');
        else { this.rect(r - 60, ry + 2, 32, 3, '#352d4a'); this.rect(r - 60, ry + 2, 32 * clamp(it.bar, 0, 1), 3, C.cyan); this.tiny(it.value ?? '', r, ry + 1, C.dim, 1); }
        return;
      }
      if (it.value === undefined) return;
      const vc = it.off ? C.mute : bare ? (on ? C.ink : C.gold) : on ? C.gold : C.dim;
      if (it.adj) { this.flat(it.value, r - 30, ry, vc, 0.5); if (on) { this.flat('<', r - 60, ry, C.gold); this.flat('>', r, ry, C.gold, 1); } }
      else if (bare && !on) this.text(it.value, r, ry, vc, 1); else this.flat(it.value, r, ry, vc, 1);
    });
    if (bare) return;
    const pad = g.input.pad;
    if (!g.input.touch && iy + m.items.length * rh < H - 16) this.hints(17 + dx, H - 15, m.items.some((q) => q.adj) ? [[pad ? 'DPAD' : '< >', 'CHANGE'], [pad ? 'START' : 'ESC', 'BACK']] : [[pad ? 'A' : 'ENTER', 'SELECT'], [pad ? 'START' : 'ESC', 'BACK']]);
    if (side) this.sideCard(m, side + Math.round(e * e * 40), W - side - 14);
  }
  /** the right half of a menu: the thing under the cursor, or how the player is doing */
  private sideCard(m: Menu, x: number, w: number): void {
    const g = this.g, { H } = this, it = m.items[m.sel], art = it?.gun ? gunIcon(it.gun, Math.min(w - 16, 130), 54) : it?.car ? carIcon(it.car.type, PAINTS[it.car.paint ?? 9] as Col, Math.min(w - 12, 140), 62) : null;
    const facts = it?.facts ?? (it?.gun ? gunFacts(it.gun) : it?.car ? carFacts(it.car.type) : []);
    if (art || facts.length) {
      const h = (art ? 74 : 12) + facts.length * 13 + 18, y = Math.round((H - h) / 2);
      this.panel(x, y, w, h);
      this.flat(it.gun ? GUNS[it.gun].name : it.car ? SPEC[it.car.type].name : it.label, x + 8, y + 8);
      if (art) { this.rect(x + 6, y + 19, w - 12, 60, '#34125c'); for (let i = 0; i < 60; i += 4) this.rect(x + 6, y + 19 + i, w - 12, 1, '#55208a'); this.c.drawImage(art, x + Math.round((w - art.width) / 2), y + 49 - (art.height >> 1)); }
      facts.forEach(([n, v], i) => { const ry = y + (art ? 86 : 24) + i * 13; this.tiny(n, x + 8, ry, C.dim); if (typeof v === 'number') { const bw = w - 68; this.rect(x + 58, ry, bw, 5, '#352d4a'); this.rect(x + 58, ry, bw * clamp(v, 0.03, 1), 5, C.cyan); } else this.tiny(v, x + w - 9, ry, C.white, 1); });
      return;
    }
    if (it?.hint) { const L = this.wrap(it.hint, w - 18), h = L.length * 11 + 14, y = 54; this.panel(x, y, w, h, C.cyan); L.forEach((l, i) => this.flat(l, x + 9, y + 8 + i * 11, C.dim)); return; }
    if (g.mode === 'title') return;
    const r = g.career.rank, h = 146, y = Math.max(8, Math.round((H - h) / 2)), face = portrait('YOU', 40)!;
    this.panel(x, y, w, h);
    this.rect(x + 8, y + 10, 42, 40, '#55208a'); for (let i = 0; i < 40; i += 3) this.rect(x + 8, y + 10 + i, 42, 1, '#7f35bb');
    this.c.drawImage(face, x + 9, y + 10);
    this.tiny('REP LEVEL', x + 58, y + 12, C.dim);
    this.big(String(r.level), x + 58, y + 20, 2, C.white, C.cyan);
    this.bar(x + 59, y + 43, w - 70, 4, r.at / r.need, C.cyan);
    const rows: [string, string, string][] = [['CASH', '$' + Math.round(g.cash).toLocaleString('en-US'), C.gold], ['JOBS', `${g.missions.done}/7`, C.white], ['STARFISH', `${g.stars.size}/20`, C.white], ['CARS OWNED', String(g.career.cars.length), C.white], ['GOALS DONE', String(g.career.goalsDone), C.white], ['CITY DONE', g.career.complete + '%', C.white]];
    rows.forEach(([a, b, col], i) => { const ry = y + 58 + i * 14; if (i % 2 === 0) this.rect(x + 5, ry - 3, w - 10, 13, '#ffffff0c'); this.tiny(a, x + 9, ry + 1, C.dim); this.flat(b, x + w - 10, ry, col, 1); });
  }
  private lx = 0;
  private ly = 0;
  private moved = false;
  /** keyboard, pad, mouse and touch for whatever menu is open */
  runMenu(): void {
    const m = this.menu, i = this.g.input, n = m?.items.length ?? 0;
    this.moved = i.px !== this.lx || i.py !== this.ly || i.click;
    this.lx = i.px;
    this.ly = i.py;
    if (!m || !n) return;
    if (i.hit('up')) { m.sel = (m.sel + n - 1) % n; this.g.audio.ui(); }
    if (i.hit('down')) { m.sel = (m.sel + 1) % n; this.g.audio.ui(); }
    const go = (d: number): void => { const it = m.items[m.sel]; if (it && !it.off) { this.g.audio.ui(); it.act(d); } else this.g.audio.click(); };
    if (i.hit('left')) { if (m.items[m.sel].value !== undefined) go(-1); } else if (i.hit('right')) { if (m.items[m.sel].value !== undefined) go(1); } else if (i.hit('ok') || i.hit('enter')) go(1);
    else if (i.click) {
      const { w, iy, rh, vr } = this.frame(m), f = this.W / innerWidth, x = i.px * f, r = Math.floor((i.py * f - iy) / rh);
      if (x < w && r >= 0 && r < n) {
        m.sel = r;
        const it = m.items[r], at = vr - 60;
        // click a slider where you want it; click either side of a choice to step it
        if (it.adj && it.bar !== undefined && x > at - 6) { const v = Math.round(it.bar * 10), to = clamp(Math.ceil((x - at) / 6), 0, 10); if (to !== v) go(to - v); }
        else go(it.adj && x > at - 6 && x < vr - 30 ? -1 : 1);
      }
    } else if (i.hit('pause')) m.back?.();
    i.click = false;
  }
}
