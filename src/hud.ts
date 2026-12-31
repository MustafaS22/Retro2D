import { PIER_Z } from './city';
import { MEDAL } from './career';
import { GUNS } from './combat';
import type { Game } from './game';
import { BTNS } from './input';
import { clamp } from './util';

/** 5x7 column font, ASCII 32..90, least significant bit at the top */
const F = '0000000000 00005F0000 0007000700 147F147F14 242A7F2A12 2313086462 3649562050 0008070300 001C224100 0041221C00 2A1C7F1C2A 08083E0808 0080703000 0808080808 0000606000 2010080402 3E5149453E 00427F4000 7249494946 2141494D33 1814127F10 2745454539 3C4A494931 4121110907 3649494936 464949291E 0000140000 0040340000 0008142241 1414141414 0041221408 0201590906 3E415D594E 7C1211127C 7F49494936 3E41414122 7F4141413E 7F49494941 7F09090901 3E41415173 7F0808087F 00417F4100 2040413F01 7F08142241 7F40404040 7F021C027F 7F0408107F 3E4141413E 7F09090906 3E4151215E 7F09192946 2649494932 03017F0103 3F4040403F 1F2040201F 3F4038403F 6314081463 0304780403 6159494D43'
  .split(' ').map((g) => { const c = [0, 2, 4, 6, 8].map((i) => parseInt(g.slice(i, i + 2), 16)); while (c.length > 1 && c[c.length - 1] === 0) c.pop(); while (c.length > 1 && c[0] === 0) c.shift(); return c; });
F[0] = [0, 0, 0];
const INK = '#08060f', WHITE = '#ffffff', DIM = '#bdbacb', PINK = '#ff64ad', CYAN = '#4fe6dc', GOLD = '#ffe04a', RED = '#e8483a', GREEN = '#7cc650', PURPLE = '#34125c';

export interface MenuItem { label: string; value?: string; act: (d: number) => void; off?: boolean }
export interface Menu { title: string; items: MenuItem[]; sel: number; sub?: string; back?: () => void }

/** everything 2D: drawn on a low-res canvas scaled with hard pixels, like the world behind it */
export interface Result { title: string; head: string; m: number; rows: [string, string][]; best: boolean }

export class Hud {
  readonly el = document.createElement('canvas');
  private c = this.el.getContext('2d')!;
  private cache = new Map<string, HTMLCanvasElement>();
  private map: HTMLCanvasElement;
  W = 320;
  H = 180;
  k = 4;
  starPulse = 0;
  private hitT = 0; private hitHead = false; private hitKill = false;
  private toasts: { a: string; b: string; t: number }[] = [];
  private sub = { who: '', text: '', t: 0 };
  private ban = { a: '', b: '', t: 0, c: WHITE };
  private area = ''; private areaT = 0;
  private radio = 0;
  private cash = 0;
  prompt = '';
  repT = 0;
  private card: Result | null = null;
  private cardT = 0;
  objective = '';
  timer = -1;
  mapOpen = false;
  menu: Menu | null = null;
  /** mission, race and pickup blips for radar and map */
  blips: { x: number; z: number; c: string; big?: boolean; label?: string }[] = [];

  constructor(private g: Game) {
    this.el.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;image-rendering:pixelated';
    document.body.appendChild(this.el);
    this.map = this.buildMap();
  }
  resize(): void {
    const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, 3);
    this.k = Math.max(1, Math.floor(Math.min((w * d) / 300, (h * d) / 176)));
    this.W = this.el.width = Math.ceil((w * d) / this.k);
    this.H = this.el.height = Math.ceil((h * d) / this.k);
    this.el.style.width = (this.W * this.k) / d + 'px';
    this.el.style.height = (this.H * this.k) / d + 'px';
  }

  // text ------------------------------------------------------------------
  private glyphs(s: string, col: string, sc: number): HTMLCanvasElement {
    const key = col + sc + s;
    let t = this.cache.get(key);
    if (t) return t;
    if (this.cache.size > 500) this.cache.clear();
    t = document.createElement('canvas');
    const w = this.width(s, sc);
    t.width = Math.max(1, w + 2);
    t.height = 8 * sc + 2;
    const c = t.getContext('2d')!;
    for (const [ox, oy, f] of [[0, 0, INK], [1, 0, INK], [2, 0, INK], [0, 1, INK], [2, 1, INK], [0, 2, INK], [1, 2, INK], [2, 2, INK], [1, 1, col]] as const) {
      c.fillStyle = f;
      let x = ox;
      for (const ch of s) {
        const g = F[ch.charCodeAt(0) - 32] ?? F[31];
        g.forEach((b, i) => { for (let y = 0; y < 8; y++) if ((b >> y) & 1) c.fillRect(x + i * sc, oy + y * sc, sc, sc); });
        x += (g.length + 1) * sc;
      }
    }
    this.cache.set(key, t);
    return t;
  }
  width(s: string, sc = 1): number { let w = 0; for (const ch of s) w += ((F[ch.charCodeAt(0) - 32] ?? F[31]).length + 1) * sc; return w - sc; }
  /** al: 0 left, 0.5 centre, 1 right */
  text(s: string, x: number, y: number, col = WHITE, al = 0, sc = 1): void {
    s = s.toUpperCase();
    this.c.drawImage(this.glyphs(s, col, sc), Math.round(x - this.width(s, sc) * al) - 1, Math.round(y) - 1);
  }
  private wrap(s: string, max: number): string[] {
    const out: string[] = [];
    let l = '';
    for (const w of s.toUpperCase().split(' ')) { const n = l ? l + ' ' + w : w; if (this.width(n) > max && l) { out.push(l); l = w; } else l = n; }
    out.push(l);
    return out;
  }
  private rect(x: number, y: number, w: number, h: number, col: string): void { this.c.fillStyle = col; this.c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  private bar(x: number, y: number, w: number, h: number, f: number, col: string): void { this.rect(x - 1, y - 1, w + 2, h + 2, INK); this.rect(x, y, w, h, '#352d4a'); this.rect(x, y, w * clamp(f, 0, 1), h, col); }

  // events ----------------------------------------------------------------
  hit(head: boolean, kill: boolean): void { this.hitT = kill ? 0.3 : 0.16; this.hitHead = head; this.hitKill = kill; }
  toast(a: string, b: string): void { this.toasts.push({ a, b, t: 3.2 }); if (this.toasts.length > 3) this.toasts.shift(); }
  say(who: string, text: string, t = 1.6 + text.length * 0.052): void { this.sub = { who, text, t }; }
  get talking(): boolean { return this.sub.t > 0; }
  hush(): void { this.sub.t = 0; }
  banner(a: string, b = '', c = WHITE, t = 4): void { this.ban = { a, b, t, c }; }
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
    for (const [k, col] of [[2, INK], [1, b.c]] as const) { c.strokeStyle = col; c.lineWidth = w * k; c.beginPath(); for (const [x, z] of this.route) c.lineTo(...at(x, z)); c.stroke(); }
  }
  private radar(): void {
    const g = this.g, c = this.c, R = 25, cx = R + 6, cy = this.H - R - 13, z = g.car ? 0.42 + clamp(g.car.speed / 60, 0, 1) * -0.14 : 0.55, yaw = g.mapYaw, f = g.focus;
    this.disc(cx, cy, R + 2, INK);
    this.disc(cx, cy, R + 1, g.police.stars && Math.sin(performance.now() / 90) > 0 ? (Math.sin(performance.now() / 180) > 0 ? RED : '#4a84dd') : '#e2e0e8');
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
    this.drawRoute(c, (x, y) => [(x - f.x) / 2, (y - f.z) / 2], 1.4 / z);
    c.restore();
    const put = (x: number, zz: number, edge: boolean): [number, number] | null => {
      const dx = (x - f.x) * z, dz = (zz - f.z) * z, a = yaw + Math.PI, px = dx * Math.cos(a) - dz * Math.sin(a), py = dx * Math.sin(a) + dz * Math.cos(a), d = Math.hypot(px, py), m = R - 2;
      if (d > m && !edge) return null;
      const q = d > m ? m / d : 1;
      return [Math.round(cx + px * q), Math.round(cy + py * q)];
    };
    const dot = (x: number, zz: number, col: string, edge: boolean, s = 3): void => { const p = put(x, zz, edge); if (p) { this.rect(p[0] - (s >> 1) - 1, p[1] - (s >> 1) - 1, s + 2, s + 2, INK); this.rect(p[0] - (s >> 1), p[1] - (s >> 1), s, s, col); } };
    if (g.police.stars) { for (const q of g.cars) if (q.mode === 'police') dot(q.x, q.z, '#4a84dd', false, 2); for (const q of g.ppl) if (q.role === 'cop' && !q.dead) dot(q.x, q.z, '#7ab4f0', false, 1); }
    for (const q of g.ppl) if (q.role === 'gang' && !q.dead) dot(q.x, q.z, RED, false, 2);
    for (const b of this.blips) dot(b.x, b.z, b.c, !!b.big, b.big ? 4 : 3);
    // the player
    const a = g.car ? g.car.yaw : g.player.yaw, h = a - yaw;
    c.fillStyle = INK;
    for (const [s, col] of [[4.6, INK], [3.2, WHITE]] as const) { c.fillStyle = col; c.beginPath(); for (const [q, l] of [[0, 1.2], [2.5, 1], [Math.PI, 0.3], [-2.5, 1]]) { const w = h + q; c.lineTo(cx + 0.5 - Math.sin(w) * s * l, cy + 0.5 - Math.cos(w) * s * l); } c.fill(); }
    const n = put(f.x, f.z - 1e4, true);
    if (n) this.text('N', n[0] + 1, n[1] - 3, WHITE, 0.5);
    this.bar(6, this.H - 8, 32, 3, g.player.hp / 100, g.player.hp < 30 && Math.sin(performance.now() / 80) > 0 ? WHITE : GREEN);
    this.bar(42, this.H - 8, 15, 3, g.armor / 100, '#7ab4f0');
  }
  private disc(x: number, y: number, r: number, col: string): void { for (let i = -r; i <= r; i++) { const w = Math.round(Math.sqrt(r * r - i * i)); this.rect(x - w, y + i, w * 2, 1, col); } }

  private fullMap(): void {
    const g = this.g, { W, H, c } = this, S = Math.min(W - 16, H - 26), x0 = (W - S) / 2, y0 = 16, q = S / 800;
    this.rect(0, 0, W, H, '#08060fd8');
    this.text('CITY MAP', W / 2, 5, PINK, 0.5);
    c.imageSmoothingEnabled = false;
    c.drawImage(this.map, x0, y0, S, S);
    const at = (x: number, z: number): [number, number] => [Math.round(x0 + (x + 400) * q), Math.round(y0 + (z + 400) * q)];
    this.drawRoute(c, at, 1.5);
    const P = g.city.places;
    const L: [number, number, string, string][] = [['guns', 'GUNS', GOLD], ['guns2', 'GUNS', GOLD], ['spray', 'SPRAY', CYAN], ['safe', 'HOME', GREEN], ['cars', 'CARS', '#b888ff']].filter(([k]) => P[k]).map(([k, n, col]) => [P[k].x, P[k].z, n, col]);
    for (const [x, z, n, col] of L) { const [a, b] = at(x, z); this.rect(a - 2, b - 2, 5, 5, INK); this.rect(a - 1, b - 1, 3, 3, col); this.text(n, n === 'HOME' ? a - 2 : a + 4, n === 'HOME' ? b + 5 : b - 3, col); }
    for (const b of this.blips) { const [x, y] = at(b.x, b.z); this.rect(x - 3, y - 3, 7, 7, INK); this.rect(x - 2, y - 2, 5, 5, b.c); if (b.label) this.text(b.label, x + 5, y - 3, b.c); }
    const [px, py] = at(g.focus.x, g.focus.z);
    if (Math.sin(performance.now() / 120) > -0.4) { this.rect(px - 3, py - 3, 7, 7, INK); this.rect(px - 2, py - 2, 5, 5, WHITE); }
  }

  star(x: number, y: number, col: string): void { ['..#..', '..#..', '#####', '.###.', '#...#'].forEach((r, j) => { for (let i = 0; i < 5; i++) if (r[i] === '#') this.rect(x + i, y + j, 1, 1, col); }); }

  // frame -----------------------------------------------------------------
  draw(dt: number): void {
    const g = this.g, { c, W, H } = this;
    c.clearRect(0, 0, W, H);
    this.hitT -= dt; if (!this.card) this.ban.t -= dt; this.areaT -= dt; this.radio -= dt;
    if (!g.paused) this.sub.t -= dt;
    this.starPulse = Math.max(0, this.starPulse - dt);
    this.cash += (g.cash - this.cash) * Math.min(1, dt * 9);
    if (Math.abs(g.cash - this.cash) < 1) this.cash = g.cash;
    if (!this.card) for (const t of this.toasts) t.t -= dt;
    this.toasts = this.toasts.filter((t) => t.t > 0);
    if (g.mode === 'title') { this.title(); this.drawMenu(); return; }
    const a = g.city.areaName(g.focus.x, g.focus.z);
    if (a !== this.area) { this.area = a; this.areaT = 3; }

    // damage direction
    if (g.hurtT > 0) { const q = g.hurtDir - g.camYaw, r = 34; for (let i = -4; i <= 4; i++) { const w = q + i * 0.07; this.rect(W / 2 - Math.sin(w) * r - 1, H / 2 - Math.cos(w) * r - 1, 3, 3, RED); } }
    if (!g.player.dead && !g.paused) this.crosshair();
    this.radar();

    // top right
    // touch: leave the corner to the pause button and the right thumb
    const tc = g.input.touch, R = W - 6 - (tc ? Math.round((58 * W) / innerWidth) : 0);
    this.text('$' + Math.round(this.cash).toLocaleString('en-US'), R, 6, this.cash === g.cash ? '#a8fbf0' : GOLD, 1);
    this.text(g.sky.clock(), R - 60, 6, DIM, 1);
    const st = g.police.stars, cool = st > 0 && g.police.unseen > 1;
    for (let i = 0; i < 5; i++) {
      const on = i < st, x = R - 5 - (4 - i) * 8, y = 17 - (on && this.starPulse > 0 ? Math.round(Math.sin(this.starPulse * 18) * 2) : 0);
      if (!st && !on) continue;
      this.rect(x - 1, y - 1, 7, 7, INK);
      this.star(x, y, on && !(cool && Math.sin(performance.now() / 120) > 0) ? GOLD : '#4d4566');
    }
    const y = st ? 27 : 17, gun = GUNS[g.player.gun];
    if (!g.car || g.driveBy) { this.text(gun.name, R, y, WHITE, 1); if (gun.clip) this.text(g.reloadT > 0 ? 'RELOADING' : g.clip + ' / ' + g.ammo[gun.id], R, y + 10, g.reloadT > 0 ? GOLD : g.clip === 0 ? RED : DIM, 1); }

    if (g.car) {
      const s = Math.round(g.car.speed * 2.237) + '', by = tc ? 48 : H - 22, R = tc ? 56 : W - 6;
      this.text(s, R - 18, by, WHITE, 1, 2);
      this.text('MPH', R, by + 8, DIM, 1);
      this.bar(R - 48, by + 17, 47, 2, g.car.hp / g.car.s.hp, g.car.hp < g.car.s.hp * 0.3 ? RED : CYAN);
      this.bar(R - 48, by - 5, 47, 1, g.nos, PINK);
      if (this.radio > 0) this.text(g.audio.stationName, R, by - 15, PINK, 1);
    }
    if (this.areaT > 0) this.text(a, 64, H - 12, GOLD);
    // objective block
    let oy = 6;
    if (this.objective) for (const l of this.wrap(this.objective, Math.min(150, W * 0.5))) { this.text(l, 6, oy, WHITE); oy += 10; }
    if (this.timer >= 0) { const m = Math.floor(this.timer / 60), s = Math.floor(this.timer % 60); this.text(`${m}:${String(s).padStart(2, '0')}`, 6, oy + 1, this.timer < 10 ? RED : GOLD, 0, 2); oy += 20; }
    this.waypoint();
    if (!this.card) this.toasts.forEach((t, i) => { const w = Math.max(this.width(t.a.toUpperCase()), this.width(t.b.toUpperCase())) + 10, x = W / 2 - w / 2, ty = 30 + i * 22 - clamp(t.t - 3, 0, 0.2) * 40; this.rect(x, ty, w, t.b ? 20 : 11, '#08060fc0'); this.rect(x, ty, 2, t.b ? 20 : 11, PINK); this.text(t.a, W / 2 + 1, ty + 2, WHITE, 0.5); if (t.b) this.text(t.b, W / 2 + 1, ty + 11, GOLD, 0.5); });
    if (this.sub.t > 0) {
      const L = this.wrap(this.sub.text, Math.min(200, W - 20)), y0 = H - 16 - L.length * 10;
      if (this.sub.who) this.text(this.sub.who, W / 2, y0 - 11, PINK, 0.5);
      L.forEach((l, i) => this.text(l, W / 2, y0 + i * 10, WHITE, 0.5));
    } else if (this.prompt) { const say = g.input.touch ? this.prompt.replace(/^T /, 'START ').replace(/^F /, 'CAR ') : this.prompt, w = this.width(say.toUpperCase()) + 10; this.rect(W / 2 - w / 2, H - 40, w, 12, '#08060fb0'); this.text(say, W / 2, H - 38, GOLD, 0.5); }
    g.input.canJob = this.prompt.startsWith('T ');
    if (g.input.touch && !g.paused) this.touch();
    if (this.ban.t > 0 && !this.card) {
      const y2 = H * 0.36;
      this.rect(0, y2 - 6, W, this.ban.b ? 36 : 26, '#08060fa8');
      this.text(this.ban.a, W / 2, y2, this.ban.c, 0.5, this.width(this.ban.a, 2) > W - 10 ? 1 : 2);
      if (this.ban.b) this.text(this.ban.b, W / 2, y2 + 20, GOLD, 0.5);
    }
    this.repBar(dt);
    if (this.card && !this.menu && !this.mapOpen) this.drawCard(dt);
    if (this.mapOpen) this.fullMap();
    this.drawMenu();
  }
  /** level and progress, shown for a moment whenever it moves */
  private repBar(dt: number): void {
    this.repT -= dt;
    const { level, at, need } = this.g.career.rank;
    if (this.repT <= 0 && !this.g.paused) return;
    const x = 64, y = this.H - 23;
    this.text('LV ' + level, x, y, CYAN);
    this.bar(x + 30, y + 2, 44, 3, at / need, CYAN);
  }
  private medal(x: number, y: number, m: number, r = 11): void {
    if (!m) return;
    this.rect(x - 6, y - r - 9, 5, 12, '#ff64ad');
    this.rect(x + 2, y - r - 9, 5, 12, '#4fe6dc');
    this.disc(x, y, r + 1, INK);
    this.disc(x, y, r, MEDAL[m]);
    this.disc(x, y, r - 3, ['', '#a85e2e', '#98a2b4', '#e8a820'][m]);
    this.star(x - 2, y - 2, WHITE);
  }
  /** result card: slides in, counts up line by line, leaves by itself */
  private drawCard(dt: number): void {
    const k = this.card!, { W, H } = this, t = (this.cardT += dt), n = k.rows.length, w = 166, h = 46 + n * 11, out = clamp((t - 6.5) * 4, 0, 1), inn = clamp(t * 4, 0, 1), e = 1 - (1 - inn) * (1 - inn);
    if (out >= 1) { this.card = null; return; }
    const x = Math.round((W - w) / 2), y = Math.round(H * 0.2 - (1 - e) * (H * 0.2 + h) - out * out * (H * 0.2 + h));
    this.rect(x - 1, y - 1, w + 2, h + 2, k.m ? MEDAL[k.m] : PINK);
    this.rect(x, y, w, h, '#141022');
    this.rect(x, y, w, 13, PURPLE);
    this.text(k.title, x + 6, y + 3, CYAN);
    this.text(k.head, x + 6, y + 19, WHITE, 0, this.width(k.head, 2) < w - (k.m ? 44 : 10) ? 2 : 1);
    k.rows.forEach(([a, b], i) => { if (t < 0.35 + i * 0.16) return; const ry = y + 40 + i * 11; this.text(a, x + 6, ry, DIM); this.text(b, x + (k.m ? 104 : w - 6), ry, a === 'PAID' || a === 'PRIZE' ? GOLD : WHITE, 1); });
    if (k.m && t > 0.5) this.medal(x + w - 29, y + 38 - Math.round(Math.max(0, 0.8 - t) * 60), k.m);
    if (k.best && t > 0.9 && Math.sin(t * 9) > -0.5) this.text('NEW BEST', x + w - 5, y + h - 12, PINK, 1);
  }
  private crosshair(): void {
    const g = this.g, x = this.W >> 1, y = this.H >> 1;
    if (g.overhead) return;
    if (GUNS[g.player.gun].clip && (!g.car || g.driveBy)) {
      const r = Math.round(2 + g.bloom * 90), col = g.onTarget ? RED : WHITE;
      this.rect(x - 1, y - 1, 3, 3, INK);
      this.rect(x, y, 1, 1, col);
      if (g.player.aim || g.bloom > 0.005) for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { this.rect(x + dx * (r + 2) - (dx ? 1 : 1), y + dy * (r + 2) - 1, 3, 3, INK); this.rect(x + dx * (r + 2), y + dy * (r + 2), 1, 1, col); }
    }
    if (this.hitT > 0) { const col = this.hitKill ? RED : this.hitHead ? GOLD : WHITE; for (let i = 3; i < (this.hitKill ? 8 : 6); i++) for (const [a, b] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) this.rect(x + a * i, y + b * i, 1, 1, col); if (this.hitHead && this.hitKill) this.text('HEADSHOT', x, y + 14, GOLD, 0.5); }
  }
  /** big objective blips also get a marker in the world view */
  private waypoint(): void {
    const g = this.g, { W, H } = this;
    for (const b of this.blips) {
      if (!b.big) continue;
      const d = Math.hypot(b.x - g.focus.x, b.z - g.focus.z);
      if (d < 12) continue;
      const p = g.project(b.x, g.city.baseY(b.x, b.z) + 3.4, b.z), m = 14;
      let x = (p.x * 0.5 + 0.5) * W, y = (0.5 - p.y * 0.5) * H;
      if (p.behind) { x = p.x > 0 ? m : W - m; y = H * 0.55; }
      x = clamp(x, m, W - m);
      y = clamp(y, 44, H - 58);
      for (let i = 0; i < 4; i++) { this.rect(x - 4 + i, y + i - 1, 9 - i * 2, 3, INK); }
      for (let i = 0; i < 3; i++) this.rect(x - 2 + i, y + i, 5 - i * 2, 1, b.c);
      this.text(Math.round(d) + 'M', x, y - 10, b.c, 0.5);
    }
  }
  private touch(): void {
    const g = this.g, d = this.W / innerWidth, st = g.input.stick, on = new Set(g.input.held.values());
    if (st) { this.ring(st.x * d, st.y * d, 52 * d, DIM); this.disc(Math.round((st.x + st.dx * 40) * d), Math.round((st.y + st.dy * 40) * d), Math.round(14 * d), WHITE); }
    for (const b of BTNS) {
      if ((b.car && !g.car) || (b.foot && g.car) || (b.id === 'job' && !g.input.canJob)) continue;
      const x = (innerWidth - b.x) * d, y = (b.y < 0 ? -b.y : innerHeight - b.y) * d;
      this.ring(x, y, b.r * d, on.has(b.id) ? PINK : DIM);
      this.text(b.label, x, y - 3, on.has(b.id) ? PINK : WHITE, 0.5);
    }
  }
  private ring(x: number, y: number, r: number, col: string): void { const n = Math.ceil(r * 5); for (let i = 0; i < n; i++) this.rect(x + Math.cos((i / n) * 6.283) * r, y + Math.sin((i / n) * 6.283) * r, 1, 1, col); }

  private title(): void {
    const { W, H } = this, x = 14, s = H < 200 ? 4 : 5, y = Math.round(H * 0.06), t = performance.now() / 1000;
    // dark falls off toward the city so the menu always reads
    const cw = Math.ceil(W / 40);
    for (let i = 0; i < 24; i++) this.rect(i * cw, 0, cw, H, `rgba(8,6,15,${(0.72 * (1 - i / 24)).toFixed(2)})`);
    // striped sun behind the name
    const r = 7 * s, cx = x + 25 * s, cy = y + 8 * s;
    for (let i = -r; i < r; i++) {
      const k = (i + r) / (2 * r);
      if (k > 0.45 && (i + r + Math.floor(t * 3)) % 6 < Math.round((k - 0.4) * 5)) continue;
      const w = Math.round(Math.sqrt(r * r - i * i));
      this.rect(cx - w, cy + i, w * 2, 1, k < 0.25 ? '#ffe04a' : k < 0.45 ? '#ffb13a' : k < 0.62 ? '#ff8246' : k < 0.8 ? '#f0508c' : '#b43aa0');
    }
    const word = (a: string, wx: number, wy: number, lo: string, hi: string, sh: string): void => {
      for (let o = s - 1; o > 0; o--) this.text(a, wx + o, wy + o, o === s - 1 ? INK : sh, 0, s);
      this.text(a, wx, wy, lo, 0, s);
      // light upper half gives the letters a chrome split
      const c = this.c;
      c.save();
      c.beginPath();
      c.rect(0, wy, W, Math.round(s * 3.5));
      c.clip();
      this.text(a, wx, wy, hi, 0, s);
      c.restore();
    };
    word('RETRO', x, y, PINK, '#ffb0d4', '#7a1452');
    word('CITY', x + 5 * s, y + 8 * s + 2, CYAN, '#c8fff8', '#0e5a66');
  }

  /** where the open menu sits; drawing and clicking share it */
  private frame(m: Menu): { x: number; y: number; w: number; h: number; iy: number; bare: boolean } {
    const { W, H } = this, bare = m.title === 'MAIN MENU', n = m.items.length;
    if (bare) { const h = n * 13, y = Math.round(H - h - H * 0.06); return { x: 8, y, w: 128, h, iy: y + 3, bare }; }
    const w = Math.min(190, W - 16), h = n * 13 + 19 + (m.sub ? 11 : 0), x = Math.round((W - w) / 2), y = Math.round((H - h) / 2);
    return { x, y, w, h, iy: y + 18 + (m.sub ? 11 : 0), bare };
  }
  drawMenu(): void {
    const m = this.menu, g = this.g, { W, H } = this;
    if (!m) return;
    const { x, y, w, h, iy, bare } = this.frame(m);
    if (!bare) {
      this.rect(0, 0, W, H, '#08060f90');
      this.rect(x - 1, y - 1, w + 2, h + 2, PINK);
      this.rect(x, y, w, h, '#141022');
      this.rect(x, y, w, 13, PURPLE);
      this.text(m.title, W / 2, y + 3, CYAN, 0.5);
      if (m.sub) this.text(m.sub, W / 2, y + 17, GOLD, 0.5);
    }
    const f = this.W / innerWidth, px = g.input.px * f, py = g.input.py * f;
    m.items.forEach((it, i) => {
      const r = iy + i * 13, over = px > x && px < x + w && py >= r - 3 && py < r + 10;
      if (over && this.moved) m.sel = i;
      const on = m.sel === i;
      if (on) this.rect(x + (bare ? 0 : 3), r - 3, w - (bare ? 0 : 6), 13, bare ? PINK : '#6b1250');
      this.text(it.label, x + (bare ? 6 : 9), r, it.off ? '#6d6685' : on ? WHITE : bare ? WHITE : DIM);
      if (it.value !== undefined) this.text(it.value, x + w - (bare ? 6 : 9), r, it.off ? '#6d6685' : on ? GOLD : DIM, 1);
    });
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
      const b = this.frame(m), f = this.W / innerWidth, r = Math.floor((i.py * f - b.iy + 3) / 13);
      if (i.px * f > b.x && i.px * f < b.x + b.w && r >= 0 && r < n) { m.sel = r; go(1); }
    } else if (i.hit('pause')) m.back?.();
    i.click = false;
  }
}
