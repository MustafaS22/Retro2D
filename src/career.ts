import { Car, PAINTS, SPEC, type CarType } from './cars';
import type { Game } from './game';
import type { MenuItem } from './hud';
import type { Human, GunId } from './people';
import { clamp, pick, rand } from './util';

type Tune = [number, number, number, number];
export interface Owned { type: CarType; paint: number; t: Tune }
export interface Best { m: number; v: number }
export type Step = Generator<void, void, void>;
type Col3 = [number, number, number];

const CYAN = '#4fe6dc', RED = '#e8483a';
/** 0 none, 1 bronze, 2 silver, 3 gold */
export const MEDAL = ['#4d4566', '#c87a42', '#c8d0dc', '#ffd23e'];
const PLACE = ['1ST', '2ND', '3RD', '4TH'];
const PAINT_NAMES = ['PEARL', 'INK', 'STEEL', 'CHERRY', 'COBALT', 'TEAL', 'TANGERINE', 'CANARY', 'PALM', 'FLAMINGO', 'VIOLET', 'ICE', 'WINE'];
const UPGRADE = ['ENGINE', 'TYRES', 'ARMOR', 'NITRO'], TIER = [1500, 4000, 9000];
/** car, price, rep level that unlocks it */
const SHOWROOM: [CarType, number, number][] = [['hatch', 3000, 1], ['sedan', 5000, 1], ['suv', 9000, 2], ['muscle', 14000, 3], ['sports', 26000, 5], ['super', 60000, 8]];
export const GUN_LEVEL: Partial<Record<GunId, number>> = { shotgun: 2, rifle: 4, rpg: 6 };
/** par time in seconds for gold; silver allows half as long again */
const PAR = [75, 170, 190, 0, 150, 90, 180];

interface Goal { k: string; text: string; n: number; peak?: boolean; pay: number }
/** peak goals need one attempt that big; the rest add up */
const GOALS: Goal[] = [
  { k: 'near', text: 'PASS 5 CARS CLOSELY', n: 5, pay: 400 }, { k: 'near', text: 'PASS 12 CARS CLOSELY', n: 12, pay: 900 },
  { k: 'stunt', text: 'JUMP 30 METRES', n: 30, peak: true, pay: 600 }, { k: 'stunt', text: 'JUMP 50 METRES', n: 50, peak: true, pay: 1200 },
  { k: 'drift', text: 'DRIFT 40 METRES', n: 40, peak: true, pay: 400 }, { k: 'drift', text: 'DRIFT 80 METRES', n: 80, peak: true, pay: 900 },
  { k: 'speed', text: 'HIT 115 MPH', n: 115, peak: true, pay: 500 }, { k: 'speed', text: 'HIT 140 MPH', n: 140, peak: true, pay: 1000 },
  { k: 'head', text: 'LAND 6 HEADSHOTS', n: 6, pay: 600 }, { k: 'wreck', text: 'BLOW UP 4 CARS', n: 4, pay: 600 },
  { k: 'escape', text: 'ESCAPE A 2 STAR CHASE', n: 2, peak: true, pay: 700 }, { k: 'escape', text: 'ESCAPE A 4 STAR CHASE', n: 4, peak: true, pay: 2000 },
  { k: 'fare', text: 'DROP OFF 3 TAXI FARES', n: 3, pay: 700 }, { k: 'race', text: 'WIN A STREET RACE', n: 1, pay: 900 },
  { k: 'ramp', text: 'MEDAL IN A RAMPAGE', n: 1, pay: 700 }, { k: 'star', text: 'FIND 2 STARFISH', n: 2, pay: 500 },
];

interface Race { name: string; at: [number, number]; way: [number, number][]; cars: CarType[]; pace: number; pay: number; laps?: number }
interface Ramp { name: string; at: [number, number]; gun: GunId; ammo: number; goal: number[]; arm: GunId[]; pay: number }
/** every gate is a junction of the street network */
const RACES: Race[] = [
  { name: 'BEACH SPRINT', at: [215, 118], way: [[212, 68], [210, 0], [207, -50], [204, -96], [185, -167], [96, -172], [112, -108], [113, 0], [212, 68]], cars: ['hatch', 'muscle', 'sedan'], pace: 24, pay: 1200 },
  { name: 'CIRCLE GP', at: [-146, 0], way: [[-84, 30], [-44, 74], [-54, 146], [47, 110], [-8, 60], [4, 28], [75, 10], [30, -65], [-38, -14], [-71, -1], [-130, 33]], cars: ['muscle', 'sports', 'hatch'], pace: 27, pay: 2000, laps: 2 },
  { name: 'SKYWAY DASH', at: [-120, -304], way: [[-52, -300], [-136, 236], [-66, 240], [-66, 312], [-200, 312], [-308, 224], [-308, 66]], cars: ['sports', 'sports', 'super'], pace: 33, pay: 3500 },
  { name: 'HARBOR LOOP', at: [-240, 312], way: [[-309, 224], [-240, 218], [-136, 236], [-66, 240], [140, 252], [140, 310], [-66, 312], [-200, 312]], cars: ['suv', 'muscle', 'sports'], pace: 28, pay: 2400, laps: 2 },
];
const RAMPS: Ramp[] = [
  { name: 'BATTER UP', at: [-250, 90], gun: 'bat', ammo: 0, goal: [5, 9, 14], arm: ['bat', 'fist'], pay: 900 },
  { name: 'BULLET HOSE', at: [60, -120], gun: 'smg', ammo: 400, goal: [10, 18, 26], arm: ['pistol', 'bat', 'smg'], pay: 1400 },
  { name: 'BOOM TOWN', at: [90, 250], gun: 'rpg', ammo: 40, goal: [10, 18, 28], arm: ['pistol', 'smg', 'shotgun'], pay: 2000 },
];

/** everything that lasts between jobs: rep, garage, goals, medals, and the challenges on the street */
export class Career {
  rep = 0;
  cars: Owned[] = [];
  best: Record<string, Best> = {};
  goals: { i: number; n: number }[] = [];
  goalsDone = 0;
  private drift = 0;
  private spots: { x: number; z: number; race?: Race; ramp?: Ramp }[] = [];

  constructor(private g: Game) {
    const at = (p: [number, number]): { x: number; z: number } => g.city.walkAt(p[0], p[1]);
    for (const race of RACES) this.spots.push({ ...at(race.at), race });
    for (const ramp of RAMPS) this.spots.push({ ...at(ramp.at), ramp });
    while (this.goals.length < 3) this.deal();
  }

  // saving ------------------------------------------------------------------
  dump(): object { return { rep: this.rep, cars: this.cars, best: this.best, goals: this.goals, goalsDone: this.goalsDone }; }
  read(s: Partial<Career> | undefined): void {
    if (!s) return;
    this.rep = s.rep ?? 0;
    this.cars = (s.cars ?? []).filter((c) => SPEC[c.type]);
    this.best = s.best ?? {};
    this.goalsDone = s.goalsDone ?? 0;
    this.goals = (s.goals ?? []).filter((q) => GOALS[q.i]);
    while (this.goals.length < 3) this.deal();
  }

  // rep -----------------------------------------------------------------------
  /** level, progress into it and the size of the step */
  get rank(): { level: number; at: number; need: number } {
    let level = 1, at = this.rep, need = 150;
    while (at >= need) { at -= need; level++; need = 90 + level * 60; }
    return { level, at, need };
  }
  gain(n: number): void {
    const was = this.rank.level;
    this.rep += Math.round(n);
    const now = this.rank.level;
    this.g.hud.repT = 3;
    if (now <= was) return;
    this.g.addCash(now * 250);
    const u = [...SHOWROOM.filter((c) => c[2] > was && c[2] <= now).map((c) => SPEC[c[0]].name.toUpperCase()), ...Object.entries(GUN_LEVEL).filter(([, l]) => l > was && l <= now).map(([k]) => k.toUpperCase())];
    this.g.hud.banner('REP LEVEL ' + now, u.length ? 'UNLOCKED ' + u.join(', ') : '+$' + now * 250, CYAN, 3.4);
    this.g.audio.good();
  }

  // goals -----------------------------------------------------------------------
  private deal(): void {
    const free = GOALS.map((_, i) => i).filter((i) => !this.goals.some((q) => GOALS[q.i].k === GOALS[i].k) && !(GOALS[i].k === 'star' && this.g.stars.size > 18));
    // easier goals first; bigger ones join the pool with rep
    const fit = free.filter((i) => GOALS[i].pay <= 600 + this.rank.level * 150);
    this.goals.push({ i: pick(fit.length ? fit : free), n: 0 });
  }
  /** report something the player did */
  track(k: string, v = 1): void {
    for (const q of [...this.goals]) {
      const d = GOALS[q.i];
      if (d.k !== k) continue;
      q.n = d.peak ? Math.max(q.n, Math.round(v)) : q.n + v;
      if (q.n < d.n) continue;
      this.goals.splice(this.goals.indexOf(q), 1);
      this.goalsDone++;
      this.deal();
      this.g.addCash(d.pay);
      this.g.hud.toast('GOAL: ' + d.text, '+$' + d.pay);
      this.gain(60);
    }
  }
  goalLines(): { label: string; value: string; bar: number }[] { return this.goals.map((q) => { const d = GOALS[q.i]; return { label: d.text, value: `${Math.min(q.n, d.n)}/${d.n}`, bar: q.n / d.n }; }); }
  /** share of everything there is to do */
  get complete(): number {
    const g = this.g, medals = Object.values(this.best).reduce((a, b) => a + b.m, 0), most = (7 + RACES.length + RAMPS.length) * 3;
    return Math.min(100, Math.floor((g.missions.done / 7) * 40 + (medals / most) * 35 + (g.stars.size / 20) * 15 + (Math.min(this.cars.length, 6) / 6) * 10));
  }

  // garage -------------------------------------------------------------------------
  /** give a car its owner's paint and parts */
  private fit(c: Car, o: Owned): void {
    const S = SPEC[c.type], [e, y, a, n] = o.t, full = c.hp >= c.s.hp;
    c.s = { ...S, top: S.top * (1 + e * 0.05), acc: S.acc * (1 + e * 0.12), grip: S.grip * (1 + y * 0.08), hp: S.hp * (1 + a * 0.35) };
    if (full) c.hp = c.s.hp;
    c.nos = n;
    c.paint = PAINTS[o.paint] as Col3;
    c.own = o;
  }
  /** bring an owned car round to a kerb */
  fetch(o: Owned, at: string): void {
    const g = this.g, k = g.city.kerbAt(g.city.places[at].x, g.city.places[at].z);
    for (const c of g.cars) if (c !== g.car && (c.own === o || Math.hypot(c.x - k.x, c.z - k.z) < 6)) c.gone = true;
    this.fit(g.traffic.spawn(o.type, k.x, k.z, k.yaw, 'idle'), o);
    g.hud.toast(SPEC[o.type].name.toUpperCase(), 'WAITING AT THE KERB');
  }
  private close = (): void => { const g = this.g; g.paused = false; g.hud.menu = null; g.input.clear(); g.input.lock(); };
  private open(title: string, items: () => MenuItem[], sub: () => string, back = this.close, sel = 0): void {
    const g = this.g;
    g.paused = true;
    g.input.unlock();
    g.hud.menu = { title, sel, sub: sub(), back, items: items() };
  }
  private cash(): string { return `CASH $${Math.round(this.g.cash).toLocaleString('en-US')}`; }
  private buy(p: number, f: () => void): void { if (this.g.cash < p) { this.g.audio.click(); return; } this.g.cash -= p; f(); this.g.audio.cash(); this.g.save(); }

  showroom(sel = 0): void {
    const L = this.rank.level;
    this.open('SUNSET MOTORS', () => [
      ...SHOWROOM.map(([t, p, l], i) => ({ label: SPEC[t].name, car: { type: t }, value: L < l ? 'LEVEL ' + l : '$' + p.toLocaleString('en-US'), off: L < l || this.g.cash < p, act: () => this.buy(p, () => { const o: Owned = { type: t, paint: (Math.random() * PAINTS.length) | 0, t: [0, 0, 0, 0] }; this.cars.push(o); this.fetch(o, 'cars'); this.track('car'); this.gain(40); this.showroom(i); }) })),
      { label: 'LEAVE', act: this.close },
    ], () => this.cash(), undefined, sel);
  }
  workshop(sel = 0): void {
    const g = this.g, c = g.car;
    if (!c) return;
    const o = c.own, papers = Math.round((SPEC[c.type].value * 1.5) / 100) * 100;
    const items = o ? () => [
      { label: 'PAINT $100', adj: true, car: { type: c.type, paint: o.paint }, facts: [], value: PAINT_NAMES[o.paint], off: g.cash < 100, act: (d: number) => this.buy(100, () => { o.paint = (o.paint + d + PAINTS.length) % PAINTS.length; this.fit(c, o); this.workshop(0); }) },
      ...UPGRADE.map((n, i) => { const l = o.t[i], p = TIER[l]; return { label: `${n} ${'I'.repeat(l)}`, car: { type: c.type, paint: o.paint }, facts: UPGRADE.map((u, q): [string, number] => [u, o.t[q] / 3]), value: l > 2 ? 'MAXED' : '$' + p.toLocaleString('en-US'), off: l > 2 || g.cash < p, act: () => this.buy(p, () => { o.t[i]++; this.fit(c, o); this.workshop(i + 1); }) }; }),
      { label: 'LEAVE', act: this.close },
    ] : () => [
      { label: 'BUY THE PAPERS', value: '$' + papers.toLocaleString('en-US'), off: g.cash < papers || c.tag === 'job', act: () => this.buy(papers, () => { const q: Owned = { type: c.type, paint: 3, t: [0, 0, 0, 0] }; this.cars.push(q); this.fit(c, q); g.hud.toast(c.s.name.toUpperCase(), 'IS YOURS NOW'); this.workshop(); }) },
      { label: 'LEAVE', act: this.close },
    ];
    this.open('WORKSHOP', items, () => (o ? this.cash() : 'STOLEN. OWN IT TO TUNE IT.'), undefined, sel);
  }
  home(): void {
    const g = this.g, r = this.rank;
    this.open('SAFEHOUSE', () => [
      { label: 'SLEEP AND SAVE', act: () => { this.close(); g.pipe.fade = 1; g.sky.hour = (g.sky.hour + 6) % 24; g.player.hp = 100; g.save(); g.hud.toast('GAME SAVED', 'SLEPT 6 HOURS'); } },
      { label: 'GARAGE', value: String(this.cars.length), off: !this.cars.length, act: () => this.garage() },
      { label: 'REPLAY A JOB', value: `${g.missions.done}/7`, off: !g.missions.done, act: () => this.replays() },
      { label: 'LEAVE', act: this.close },
    ], () => `REP LEVEL ${r.level}   ${this.complete}% DONE`);
  }
  private garage(): void { this.open('GARAGE', () => [...this.cars.slice(-10).map((o) => ({ label: SPEC[o.type].name, car: { type: o.type, paint: o.paint }, value: PAINT_NAMES[o.paint], act: () => { this.close(); this.fetch(o, 'safe'); } })), { label: 'BACK', act: () => this.home() }], () => 'PICK A CAR', () => this.home()); }
  private replays(): void {
    const m = this.g.missions, N = ['-', 'BRONZE', 'SILVER', 'GOLD'];
    this.open('REPLAY A JOB', () => [...m.jobs.slice(0, m.done).map((j, i) => ({ label: j.name, value: N[this.best[j.name]?.m ?? 0], act: () => { this.close(); m.start(i); } })), { label: 'BACK', act: () => this.home() }], () => 'BEAT THE CLOCK FOR GOLD', () => this.home());
  }

  // results ---------------------------------------------------------------------------
  /** file a result; true when it beats the old one. low = smaller is better */
  record(name: string, m: number, v: number, low: boolean): boolean {
    const b = this.best[name], up = !b || m > b.m || (m === b.m && (low ? v < b.v : v > b.v));
    if (up) this.best[name] = { m: Math.max(m, b?.m ?? 0), v };
    return up;
  }
  static clock(t: number): string { return `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`; }
  jobDone(i: number, name: string, t: number, pay: number): void {
    const par = PAR[i], m = i === 3 ? 3 : t <= par ? 3 : t <= par * 1.5 ? 2 : 1, up = this.record(name, m, t, true), first = this.g.missions.done === i;
    this.g.addCash(pay);
    this.g.hud.result({ title: name, head: 'JOB DONE', m, rows: [['TIME', Career.clock(t)], ['BEST', Career.clock(this.best[name].v)], ...(m < 3 ? [['GOLD', Career.clock(par)] as [string, string]] : []), ['PAID', '$' + pay.toLocaleString('en-US')]], best: up && !first });
    this.gain(first ? 150 : 40);
  }

  // on the street ----------------------------------------------------------------------
  update(dt: number): void {
    const g = this.g, c = g.car;
    if (c && !c.air && c.slip > 3.2 && c.speed > 9) this.drift += c.speed * dt;
    else if (this.drift > 0 && (!c || c.slip < 1.6 || c.speed < 6)) {
      const d = Math.round(this.drift);
      this.drift = 0;
      if (d >= 18) { const p = d * 3; g.addCash(p); g.hud.toast(`DRIFT ${d}M`, '+$' + p); this.track('drift', d); this.gain(d / 8); }
    }
    if (c) this.track('speed', c.speed * 2.237);
    for (const s of this.spots) {
      const col = s.race ? CYAN : RED, d = Math.hypot(s.x - g.focus.x, s.z - g.focus.z);
      if (g.missions.active) continue;
      if (d < 240 || g.hud.mapOpen) g.hud.blips.push({ x: s.x, z: s.z, c: col, i: s.race ? 'flag' : 'skull' });
      if (d < 90) g.marks.push({ x: s.x, z: s.z, r: 1.4, c: s.race ? 0x4fe6dc : 0xe8483a });
    }
  }
  /** prompt and start for a challenge marker; true while one is in reach */
  offer(): string {
    const g = this.g, P = g.player, s = this.spots.find((q) => Math.hypot(q.x - P.x, q.z - P.z) < (q.race ? 9 : 3.4));
    if (!s) return '';
    const name = (s.race ?? s.ramp)!.name, b = this.best[name], tail = b?.m ? '  ' + ['', 'BRONZE', 'SILVER', 'GOLD'][b.m] : '';
    if (s.race && !g.car) return 'STREET RACE: BRING A CAR';
    if (s.ramp && g.car) return '';
    if (g.police.stars) return 'LOSE THE COPS FIRST';
    if (g.input.hit('job')) { if (s.race) g.missions.begin(name, this.race(s.race)); else g.missions.begin(name, this.rampage(s.ramp!)); return ''; }
    return `T  ${s.race ? 'RACE' : 'RAMPAGE'}: ${name}${tail}`;
  }

  private *race(r: Race): Step {
    const g = this.g, m = g.missions, c = g.car!, N = g.city.net, k = g.city.kerbAt(r.at[0], r.at[1]);
    g.pipe.fade = 1;
    c.x = k.x; c.z = k.z; c.yaw = k.yaw; c.vx = c.vz = c.yr = 0; c.y = g.city.groundY(k.x, k.z, 2);
    g.camYaw = k.yaw;
    // off the line in whichever direction the grid faces
    const q = N.near(k.x, k.z), t = N.at(q.e, q.s), f = N.nodes[t.tx * Math.sin(k.yaw) + t.tz * Math.cos(k.yaw) > 0 ? q.e.b : q.e.a];
    const way = Array.from({ length: r.laps ?? 1 }, () => r.way).flat().map(([x, z]): [number, number] => { const n = N.nodes[N.nearNode(x, z)]; return [n.x, n.z]; });
    if (Math.hypot(way[0][0] - f.x, way[0][1] - f.z) > 5) way.unshift([f.x, f.z]);
    const lv = clamp(this.rank.level, 1, 10) * 0.35, place = yield* m.lap(c, way, r.cars, r.pace + lv);
    if (!place) return;
    const med = Math.max(0, 4 - place), pay = Math.round(r.pay * [1, 0.45, 0.2, 0][place - 1]), up = this.record(r.name, med, m.lapT, true);
    g.addCash(pay);
    g.hud.result({ title: r.name, head: PLACE[place - 1] + ' PLACE', m: med, rows: [['TIME', Career.clock(m.lapT)], ['BEST', Career.clock(this.best[r.name].v)], ['PRIZE', '$' + pay.toLocaleString('en-US')]], best: up && med > 0 });
    if (place === 1) { this.track('race'); g.audio.good(); } else g.audio.bad();
    this.gain([90, 50, 25, 5][place - 1]);
  }
  private *rampage(r: Ramp): Step {
    const g = this.g, m = g.missions, P = g.player, was = P.gun;
    m.noHeat = true;
    const had = g.owned.has(r.gun), a0 = g.ammo[r.gun], m0 = g.mags[r.gun];
    g.give(r.gun, r.ammo);
    g.equip(r.gun);
    P.hp = 100;
    g.hud.banner(r.name, 'DROP AS MANY AS YOU CAN', RED, 2.2);
    g.hud.timer = 60;
    const men: Human[] = [], dead = new Set<Human>(), end = g.traffic.time + 60;
    let cd = 0;
    while (g.traffic.time < end) {
      if (P.dead) return;
      for (const h of men) if (h.dead) dead.add(h); else h.state = 'fight';
      const live = men.filter((h) => !h.dead && !h.gone), next = r.goal.find((v) => v > dead.size);
      g.hud.objective = `${dead.size} DOWN${next ? `   ${['BRONZE', 'SILVER', 'GOLD'][r.goal.indexOf(next)]} AT ${next}` : '   GOLD'}`;
      for (const h of live) g.hud.blips.push({ x: h.x, z: h.z, c: RED });
      if (live.length < 8 && g.traffic.time > cd) {
        cd = g.traffic.time + 0.7;
        const a = rand(0, 6.28), d = rand(16, 30), s = g.city.walkAt(P.x + Math.sin(a) * d, P.z + Math.cos(a) * d);
        if (Math.hypot(s.x - P.x, s.z - P.z) > 9) men.push(...m.crew(s.x, s.z, 1.5, 0x7a2fd0, [pick(r.arm)], true));
      }
      yield;
    }
    g.hud.timer = -1;
    for (const h of men) if (!h.dead) h.gone = true;
    // the borrowed gun goes back
    g.ammo[r.gun] = a0;
    g.mags[r.gun] = m0;
    if (!had) { g.owned.delete(r.gun); g.equip(was); }
    const n = dead.size, med = r.goal.filter((v) => n >= v).length, pay = Math.round((r.pay * med) / 3), up = this.record(r.name, med, n, false);
    g.addCash(pay);
    g.hud.result({ title: r.name, head: med ? 'RAMPAGE OVER' : 'NOT ENOUGH', m: med, rows: [['DOWN', String(n)], ['BEST', String(this.best[r.name].v)], ...(med < 3 ? [[['BRONZE', 'SILVER', 'GOLD'][med], String(r.goal[med])] as [string, string]] : []), ['PAID', '$' + pay.toLocaleString('en-US')]], best: up && med > 0 });
    if (med) { this.track('ramp'); g.audio.good(); } else g.audio.bad();
    this.gain(10 + med * 25);
  }
}
