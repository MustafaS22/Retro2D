import type { Car, CarType } from './cars';
import type { Game } from './game';
import { Human, randomLook, type GunId, type Look } from './people';
import { clamp, pick, rand } from './util';

type Step = Generator<void, void, void>;
interface Job { name: string; at: string; who: string; pay: number; look?: number; run: () => Step }
const PINK = '#ff64ad', GOLD = '#ffe04a', CYAN = '#4fe6dc', GREEN = '#7cc650', RED = '#e8483a';
const v3 = (n: number): [number, number, number] => [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255].map((v) => v * v) as [number, number, number];
/** the three job givers always look the same */
const CONTACT: Record<string, Look> = {
  ROSA: { skin: v3(0xc08860), hair: v3(0x3a1420), shirt: v3(0xe8385a), pants: v3(0x20202a), shoes: v3(0xf0f0f0), sleeves: false, shorts: false, big: 0.97, hairStyle: 2 },
  WRENCH: { skin: v3(0x8a5a3a), hair: v3(0x1a1210), shirt: v3(0x3a5a9a), pants: v3(0x2a3a6a), shoes: v3(0x1c1c20), hat: v3(0xe8a020), sleeves: true, shorts: false, big: 1.1, hairStyle: 0 },
  MOJITO: { skin: v3(0xe0b088), hair: v3(0xd8d8d8), shirt: v3(0x40d890), pants: v3(0xf0ece0), shoes: v3(0xc03040), sleeves: false, shorts: true, big: 1.05, hairStyle: 1 },
};
const hex = (c: string): number => parseInt(c.slice(1), 16);

/** story jobs written as generators: each yield waits one tick */
export class Missions {
  done = 0;
  active = false;
  noHeat = false;
  hostile = true;
  private run: Step | null = null;
  private name = '';
  private lines: [string, string][] = [];
  private contact: Human | null = null;
  private goal: { x: number; z: number; r: number; label?: string } | null = null;
  private racers: { c: Car; cp: number; pace: number }[] = [];
  private cps: [number, number][] = [];
  private cp = 0;
  private promptText = '';
  private fares = 0;
  readonly jobs: Job[] = [
    { name: 'FRESH OFF THE PIER', at: 'start', who: 'ROSA', pay: 500, run: () => this.fresh() },
    { name: 'DINER TROUBLE', at: 'rosa', who: 'ROSA', pay: 900, run: () => this.diner() },
    { name: 'HOT WHEELS', at: 'chop', who: 'WRENCH', pay: 1800, run: () => this.wheels() },
    { name: 'NEON RUN', at: 'mojito', who: 'MOJITO', pay: 2500, run: () => this.race() },
    { name: 'DEAD CARGO', at: 'docks', who: 'WRENCH', pay: 3500, run: () => this.cargo() },
    { name: 'LAST CALL', at: 'mojito', who: 'MOJITO', pay: 5000, run: () => this.lastCall() },
    { name: 'THE BIG ONE', at: 'safe', who: 'ROSA', pay: 50000, run: () => this.bank() },
  ];
  constructor(private g: Game) {}

  // flow ------------------------------------------------------------------------
  start(i: number): void {
    const j = this.jobs[i];
    const t0 = this.g.traffic.time;
    this.begin(j.name, (function* (m: Missions): Step {
      yield* j.run();
      if (!m.active) return; // failed: no pay
      // replays pay a quarter
      m.g.career.jobDone(i, j.name, m.g.traffic.time - t0, m.done > i ? Math.round(j.pay / 4) : j.pay);
      m.done = Math.max(m.done, i + 1);
      m.g.audio.good();
    })(this));
    if (i > 0) this.g.hud.banner(j.name, '', PINK, 2.6);
  }
  begin(name: string, s: Step): void {
    this.name = name;
    this.active = true;
    this.run = s;
    this.lines = [];
    if (this.contact) this.contact.gone = true;
    this.contact = null;
  }
  fail(why: string): void {
    if (!this.active) return;
    if (why) { this.g.hud.banner(this.name + ' FAILED', why, RED, 3.5); this.g.audio.bad(); }
    this.end();
  }
  private end(): void {
    const g = this.g;
    this.active = this.noHeat = false;
    this.run = null;
    this.goal = null;
    this.racers = [];
    this.cps = [];
    this.lines = [];
    g.hud.objective = '';
    g.hud.hush();
    g.hud.timer = -1;
    for (const c of g.cars) { if (c.mode === 'mission' || c.mode === 'race') c.mode = 'idle'; if (c.tag === 'job') c.tag = ''; }
    for (const h of g.ppl) { if (h.role === 'ally') { h.role = 'civ'; h.hidden = false; h.aim = false; h.tx = h.x + 9; h.tz = h.z; } if (h.role === 'gang') h.state = 'guard'; }
    g.save();
  }
  private talk(...l: [string, string][]): void { this.lines.push(...l); }

  /** F on foot: talk, shop, sleep. returns true when it consumed the press */
  use(): boolean {
    const g = this.g, P = g.player, near = (k: string, r = 2.6): boolean => { const p = g.city.places[k]; return Math.hypot(p.x - P.x, p.z - P.z) < r; };
    if (!this.active && this.done < this.jobs.length && near(this.jobs[this.done].at, 3.4)) {
      if (g.police.stars) { g.hud.toast('LOSE THE COPS FIRST', ''); return true; }
      this.start(this.done);
      return true;
    }
    if (near('guns') || near('guns2')) { g.shopMenu(); return true; }
    if (near('cars')) { g.career.showroom(); return true; }
    if (near('safe') && !this.active) {
      if (g.police.stars) g.hud.toast('NOT WITH COPS OUTSIDE', ''); else g.career.home();
      return true;
    }
    return false;
  }

  update(dt: number): void {
    const g = this.g, P = g.player, C = g.city.places, hud = g.hud;
    g.marks.length = 0;
    hud.blips = [];
    this.promptText = '';
    if (this.lines.length && !hud.talking) { const [w, t] = this.lines.shift()!; hud.say(w, t); }
    const at = (k: string): number => Math.hypot(C[k].x - P.x, C[k].z - P.z);
    for (const k of ['guns', 'guns2', 'spray', 'safe', 'cars'] as const) {
      const d = at(k), col = k === 'spray' ? CYAN : k === 'safe' ? GREEN : k === 'cars' ? '#b888ff' : GOLD;
      if (d < 220) hud.blips.push({ x: C[k].x, z: C[k].z, c: col });
      if (d < 60) g.marks.push({ x: C[k].x, z: C[k].z, r: k === 'spray' ? 2.4 : 1.1, c: hex(col) });
      if (!g.car && d < 2.6 && k !== 'spray') this.promptText = k === 'safe' ? 'F  GO INSIDE' : (k === 'cars' ? 'F  BUY A CAR' : 'F  BUY GUNS');
    }
    if (g.car && at('spray') < 7) {
      if (g.police.stars || g.car.hp < g.car.s.hp * 0.9) {
        if (g.cash < 200) this.promptText = 'RESPRAY COSTS $200';
        else if (g.car.speed > 3) this.promptText = 'STOP FOR A RESPRAY';
        else { g.addCash(-200); g.pipe.fade = 1; g.car.hp = g.car.s.hp; g.car.burn = -1; g.car.paint = pick([[0.9, 0.2, 0.5], [0.1, 0.6, 0.7], [0.9, 0.7, 0.1], [0.4, 0.2, 0.7]]); g.police.clear(); hud.toast('FRESH PAINT', 'COPS LOST YOU'); g.audio.reload(); }
      } else if (g.car.speed < 3) {
        this.promptText = g.car.own ? 'T  TUNE AND PAINT' : 'T  WORKSHOP';
        if (g.input.hit('job')) g.career.workshop();
      }
    }
    if (this.run) {
      const r = this.run;
      if (r.next().done && this.run === r) this.end();
    } else this.idle(dt);
    if (this.goal) {
      hud.blips.push({ x: this.goal.x, z: this.goal.z, c: PINK, big: true, label: this.goal.label });
      g.marks.push({ x: this.goal.x, z: this.goal.z, r: Math.min(3.2, this.goal.r * 0.6), c: hex(PINK) });
    }
    if (hud.timer > 0 && this.active) { hud.timer -= dt; if (hud.timer <= 0) this.fail('OUT OF TIME'); }
    this.drivers(dt);
    this.riders();
    if (!this.promptText && !g.car && !P.ragdoll && !P.dead && !this.active) { const c = g.nearestCar(); if (c) this.promptText = `F  ${c.mode === 'traffic' ? 'JACK' : 'TAKE'} ${c.s.name}`; }
    hud.prompt = this.promptText;
  }
  private idle(dt: number): void {
    const g = this.g, P = g.player;
    g.career.update(dt);
    const o = g.career.offer();
    if (this.active) return;
    if (o) { this.promptText = o; if (g.car?.type === 'taxi') return; }
    if (g.car?.type === 'taxi') { this.promptText = 'T  START TAXI SHIFT'; if (g.input.hit('job')) { this.fares = 0; this.begin('TAXI SHIFT', this.taxi(g.car)); return; } }
    g.input.hit('job');
    if (this.done >= this.jobs.length) return;
    const j = this.jobs[this.done], p = g.city.places[j.at], d = Math.hypot(p.x - P.x, p.z - P.z);
    g.hud.blips.push({ x: p.x, z: p.z, c: PINK, big: true, label: j.who });
    g.marks.push({ x: p.x, z: p.z, r: 1.2, c: hex(PINK) });
    if (d < 90 && !this.contact) { const q = g.city.beside(j.at, 2, -1); const h = new Human(q.x, q.z, 0, CONTACT[j.who], 'contact', g.city); h.tag = 'safe'; g.ppl.push(h); this.contact = h; } else if (d > 120 && this.contact) { this.contact.gone = true; this.contact = null; }
    if (d < 3.4 && !g.car) this.promptText = `F  ${j.name}`;
  }

  // building blocks -----------------------------------------------------------------
  private *reach(x: number, z: number, r: number, text: string, need?: Car | 'car' | 'foot'): Step {
    const g = this.g;
    for (;;) {
      const inIt = need === undefined || (need === 'car' ? !!g.car : need === 'foot' ? !g.car : g.car === need);
      if (typeof need === 'object') { if (need.wreck) return this.fail('YOU WRECKED THE CAR'); }
      if (inIt) { this.goal = { x, z, r }; g.hud.objective = text; if (Math.hypot(x - g.focus.x, z - g.focus.z) < r && (g.car?.speed ?? 0) < 7) break; } else { const c = typeof need === 'object' ? need : null; this.goal = c ? { x: c.x, z: c.z, r: 3 } : null; g.hud.objective = need === 'foot' ? 'GET OUT OF THE CAR' : c ? 'GET IN THE ' + c.s.name : 'FIND A CAR'; }
      yield;
    }
    this.goal = null;
  }
  private *wipe(list: Human[], text: string): Step {
    const g = this.g;
    for (;;) {
      const live = list.filter((h) => !h.dead && !h.gone);
      if (!live.length) return;
      g.hud.objective = `${text} (${live.length} LEFT)`;
      const n = live.sort((a, b) => Math.hypot(a.x - g.focus.x, a.z - g.focus.z) - Math.hypot(b.x - g.focus.x, b.z - g.focus.z))[0];
      this.goal = null;
      g.hud.blips.push({ x: n.x, z: n.z, c: RED, big: true });
      yield;
    }
  }
  private *shake(text = 'LOSE THE COPS'): Step { this.goal = null; while (this.g.police.stars) { this.g.hud.objective = text; yield; } }
  private *wait(t: number): Step { const end = this.g.traffic.time + t; while (this.g.traffic.time < end) yield; }
  private carAt(t: CarType, x: number, z: number, yaw: number): Car {
    for (const c of this.g.cars) if (Math.hypot(c.x - x, c.z - z) < 6 && c !== this.g.car) c.gone = true;
    const c = this.g.traffic.spawn(t, x, z, yaw, 'mission');
    c.tag = 'job';
    return c;
  }
  crew(x: number, z: number, r: number, color: number, guns: GunId[], fight = false): Human[] {
    return guns.map((w, i) => {
      const a = (i / guns.length) * 6.28 + rand(-0.3, 0.3), p = { x: x + Math.cos(a) * r * rand(0.6, 1), z: z + Math.sin(a) * r * rand(0.6, 1) };
      this.g.city.col.push(p, 0.6, 0.2, 1.7);
      const h = this.g.crowd.gang(p.x, p.z, color, w);
      if (fight) h.state = 'fight';
      return h;
    });
  }
  /** kerb lane beside a place, for parking mission cars */
  private kerb(k: string): { x: number; z: number; yaw: number } { const p = this.g.city.places[k]; return this.g.city.kerbAt(p.x, p.z); }

  // jobs ------------------------------------------------------------------------------
  private *fresh(): Step {
    const g = this.g, s = g.city.places.start, h = this.kerb('safe'), k = g.city.kerbAt(s.x, s.z - 8), c = this.carAt('sports', k.x, k.z, k.yaw);
    this.talk(['ROSA', 'You must be the new kid. Rosa. We spoke on the phone.'], ['ROSA', 'My car is parked by the pier. Bring it home, no scratches.'], ['', 'WASD to move, mouse to look, F to get in a car.']);
    yield* this.reach(h.x, h.z, 9, 'DRIVE THE CAR TO THE SAFEHOUSE', c);
    if (!this.active) return;
    this.talk(['ROSA', 'Not bad. The place is yours. Sleep here, save here.'], ['ROSA', 'Hungry for work? Come see me at the diner.']);
    yield* this.wait(1);
  }
  private *diner(): Step {
    const g = this.g, d = g.city.places.docks, r = g.city.places.rosa;
    this.talk(['ROSA', 'The Harbor Kings took my register and broke my cook.'], ['ROSA', 'They drink at the docks. Go ruin their night.'], ['', 'Right mouse aims, left mouse shoots. Headshots hurt.']);
    g.give('pistol', 60);
    yield* this.reach(d.x, d.z, 42, 'GO TO THE DOCKS');
    if (!this.active) return;
    const men = this.crew(d.x, d.z, 11, 0xd8342a, ['bat', 'pistol', 'bat', 'pistol', 'smg']);
    yield* this.wipe(men, 'TAKE OUT THE HARBOR KINGS');
    this.talk(['ROSA', 'I can hear the sirens from here. Lose them, then come eat.']);
    yield* this.shake();
    yield* this.reach(r.x, r.z, 8, 'GO BACK TO ROSA');
    if (!this.active) return;
    g.give('smg', 96);
    this.talk(['ROSA', 'Pie is on the house. So is this gun.']);
    yield* this.wait(1);
  }
  private *wheels(): Step {
    const g = this.g, k = this.kerb('hotel'), h = g.city.places.chop;
    this.talk(['WRENCH', 'There is a Venom GT outside the Ocean Drive hotel.'], ['WRENCH', 'It has two guards and a very loud alarm. I want it.']);
    const c = this.carAt('super', k.x, k.z, k.yaw);
    let guards: Human[] = [];
    while (g.car !== c) {
      if (c.wreck) return this.fail('THE VENOM IS SCRAP');
      const d = Math.hypot(c.x - g.focus.x, c.z - g.focus.z);
      if (!guards.length && d < 70) guards = this.crew(g.city.places.hotel.x, g.city.places.hotel.z, 3, 0x20222a, ['pistol', 'pistol']);
      this.goal = { x: c.x, z: c.z, r: 4 };
      g.hud.objective = 'STEAL THE VENOM GT';
      yield;
    }
    g.police.set(3);
    this.talk(['WRENCH', 'Yeah, that would be the alarm. Shift for nitro, space to drift.']);
    while (g.police.stars) { if (c.wreck) return this.fail('THE VENOM IS SCRAP'); this.goal = null; g.hud.objective = 'LOSE THE COPS'; yield; }
    yield* this.reach(h.x, h.z, 10, 'DELIVER IT TO THE CHOP SHOP', c);
    if (!this.active) return;
    this.talk(['WRENCH', 'Listen to that engine. Beautiful. Now forget you saw it.']);
    yield* this.wait(1);
  }
  private *race(): Step {
    const g = this.g, k = this.kerb('mojito');
    this.talk(['MOJITO', 'Three laps of ego, one lap of the city. Winner takes the pot.'], ['MOJITO', 'Take the purple one. It bites.']);
    const c = this.carAt('muscle', k.x, k.z, k.yaw);
    c.paint = [0.35, 0.1, 0.6];
    this.noHeat = true;
    while (g.car !== c) { if (c.wreck) return this.fail('NO CAR, NO RACE'); this.goal = { x: c.x, z: c.z, r: 3 }; g.hud.objective = 'GET IN THE STALLION'; yield; }
    // a lap of the city: out along the beach, over the top of downtown, round the circle and home
    const N = g.city.net, way: [number, number][] = [[117, 3], [210, 0], [203, -96], [187, -168], [22, -226], [0, -166], [-38, -14], [-44, 74], [-54, 146], [47, 110], [124, 72]];
    const cps = way.map(([x, z]): [number, number] => { const n = N.nodes[N.nearNode(x, z)]; return [n.x, n.z]; });
    const place = yield* this.lap(c, cps, ['sports', 'muscle', 'sports'], 29);
    if (!place) return;
    if (place > 1) return this.fail('SOMEBODY BEAT YOU');
    this.goal = null;
    this.talk(['MOJITO', 'They are crying in the parking lot. Drinks on me.']);
  }
  /** seconds the last lap took */
  lapT = 0;
  /** race a list of gates against three rivals; yields the finishing place, or 0 when it was lost some other way */
  *lap(c: Car, gates: [number, number][], rivals: CarType[], pace: number): Generator<void, number, void> {
    const g = this.g, N = g.city.net;
    this.noHeat = true;
    this.cps = gates;
    this.cp = 0;
    this.racers = [];
    rivals.forEach((t, i) => {
      const a = N.ahead(c.x, c.z, c.yaw, 7 + i * 7), o = this.carAt(t, a.x - Math.cos(a.yaw) * 5, a.z + Math.sin(a.yaw) * 5, a.yaw);
      o.mode = 'race';
      o.occupied = true;
      this.racers.push({ c: o, cp: 0, pace: pace + i * 2.5 });
    });
    for (let n = 3; n > 0; n--) { g.hud.banner(String(n), '', GOLD, 0.9); g.audio.star(); const end = g.traffic.time + 1; while (g.traffic.time < end) { c.vx = c.vz = 0; for (const r of this.racers) r.c.vx = r.c.vz = 0; yield; } }
    g.hud.banner('GO!', '', GREEN, 1);
    const t0 = g.traffic.time, name = c.s.name.toUpperCase();
    let place = 1;
    while (this.cp < this.cps.length) {
      if (c.wreck) { this.fail('YOU TOTALLED IT'); return 0; }
      const [x, z] = this.cps[this.cp], next = this.cps[this.cp + 1];
      this.goal = { x, z, r: 14 };
      if (next) g.hud.blips.push({ x: next[0], z: next[1], c: '#a8487c' });
      for (const r of this.racers) if (!r.c.wreck) g.hud.blips.push({ x: r.c.x, z: r.c.z, c: CYAN });
      const mine = this.cp - Math.hypot(x - g.focus.x, z - g.focus.z) / 600;
      place = 1 + this.racers.filter((r) => !r.c.wreck && r.cp - (r.cp < this.cps.length ? Math.hypot(this.cps[r.cp][0] - r.c.x, this.cps[r.cp][1] - r.c.z) / 600 : 0) > mine).length;
      g.hud.objective = g.car === c ? `POSITION ${place}/4   GATE ${this.cp + 1}/${this.cps.length}` : 'GET BACK IN THE ' + name;
      if (g.car === c && Math.hypot(x - c.x, z - c.z) < 15) { this.cp++; g.audio.cash(); g.nos = Math.min(1, g.nos + 0.2); }
      yield;
    }
    this.lapT = g.traffic.time - t0;
    this.goal = null;
    return place;
  }
  private *cargo(): Step {
    const g = this.g, P = g.city.places;
    this.talk(['WRENCH', 'The Kings are moving product in three vans tonight.'], ['WRENCH', 'I left you something with a trigger. Do not point it at walls.']);
    g.give('rpg', 8);
    g.equip('rpg');
    const V = (['park', 'hideout', 'tower'] as const).map((k) => { const p = this.kerb(k); return { c: this.carAt('van', p.x, p.z, p.yaw), men: false, k: P[k] }; });
    g.hud.timer = 300;
    for (;;) {
      const live = V.filter((v) => !v.c.wreck);
      if (!live.length) break;
      g.hud.objective = `BLOW UP THE VANS (${live.length} LEFT)`;
      this.goal = null;
      for (const v of live) {
        g.hud.blips.push({ x: v.c.x, z: v.c.z, c: RED, big: true });
        if (!v.men && Math.hypot(v.c.x - g.focus.x, v.c.z - g.focus.z) < 75) { v.men = true; this.crew(v.c.x, v.c.z, 6, 0xd8342a, ['smg', 'pistol', 'shotgun']); }
      }
      yield;
    }
    g.hud.timer = -1;
    yield* this.shake();
    this.talk(['WRENCH', 'I saw that from my roof. Money is in your account.']);
  }
  private *lastCall(): Step {
    const g = this.g, p = g.city.places.mojito;
    this.talk(['MOJITO', 'The Kings are coming for my bar. All of them.'], ['MOJITO', 'My two boys will stand with you. Hold the door.']);
    g.give('rifle', 150);
    g.player.hp = 100;
    this.noHeat = true;
    for (const s of [-2.5, 2.5]) { const q = g.city.beside('mojito', s, 0.5), h = new Human(q.x, q.z, 0, { ...randomLook(), vest: [0.02, 0.02, 0.03], shirt: [0.7, 0.05, 0.35] }, 'ally', g.city); h.gun = 'smg'; h.hp = 320; g.ppl.push(h); }
    const W: GunId[][] = [['bat', 'bat', 'pistol', 'pistol'], ['smg', 'pistol', 'shotgun', 'bat', 'pistol'], ['rifle', 'smg', 'shotgun', 'smg', 'rifle', 'bat']];
    for (let n = 0; n < W.length; n++) {
      g.hud.banner(`WAVE ${n + 1} OF ${W.length}`, '', RED, 2);
      const men: Human[] = [], half = W[n].length >> 1, k = this.kerb('mojito');
      [W[n].slice(0, half), W[n].slice(half)].forEach((gs, i) => { const a = g.city.net.ahead(k.x, k.z, k.yaw + (i ? Math.PI : 0), 46), b = g.city.net.ahead(k.x, k.z, k.yaw + (i ? Math.PI : 0), 40); this.carAt('suv', a.x, a.z, a.yaw + 0.5).paint = [0.6, 0.04, 0.03]; men.push(...this.crew(b.x, b.z, 3, 0xd8342a, gs, true)); });
      const t = g.traffic.time;
      while (men.some((h) => !h.dead && !h.gone)) {
        const live = men.filter((h) => !h.dead && !h.gone);
        for (const h of live) h.state = 'fight';
        g.hud.objective = `HOLD THE BAR (${live.length} LEFT)`;
        for (const h of live) g.hud.blips.push({ x: h.x, z: h.z, c: RED, big: g.traffic.time - t > 14 });
        if (Math.hypot(p.x - g.focus.x, p.z - g.focus.z) > 110) return this.fail('YOU LEFT THE BAR');
        yield;
      }
      if (n < W.length - 1) { const q = g.city.beside('mojito', 1), w = g.city.beside('mojito', -1); g.drop(q.x, q.z, 'health', 1); g.drop(w.x, w.z, 'gun', 1, 'rifle'); yield* this.wait(5); }
    }
    this.talk(['MOJITO', 'Nobody drinks for free in here again. Except you.']);
  }
  private *bank(): Step {
    const g = this.g, b = g.city.places.bank, e = g.city.places.pier;
    this.talk(['ROSA', 'First Bay Bank. One vault, one night, one shot.'], ['ROSA', 'My cousins ride with you. A boat waits at the end of the pier.']);
    const k = this.kerb('safe');
    this.carAt('suv', k.x, k.z, k.yaw).paint = [0.02, 0.02, 0.03];
    g.armor = 100;
    for (const s of [-1.5, 1.5]) { const h = new Human(g.player.x + s, g.player.z + 1, 0, { ...randomLook(), shirt: [0.03, 0.03, 0.04], pants: [0.03, 0.03, 0.04], vest: [0.3, 0.05, 0.1] }, 'ally', g.city); h.gun = 'smg'; h.hp = 400; g.ppl.push(h); }
    yield* this.reach(b.x, b.z, 9, 'DRIVE THE CREW TO THE BANK', undefined);
    if (!this.active) return;
    yield* this.reach(b.x, b.z, 4, 'GET OUT AND ROB THE BANK', 'foot');
    if (!this.active) return;
    g.hud.banner('NOBODY MOVE', '', RED, 2);
    g.police.set(4);
    let t = 0, last = g.traffic.time;
    while (t < 28) {
      const d = Math.hypot(b.x - g.focus.x, b.z - g.focus.z), now = g.traffic.time;
      if (d < 14) t += now - last;
      last = now;
      this.goal = { x: b.x, z: b.z, r: 5 };
      g.police.heat = Math.max(g.police.heat, 201);
      g.police.unseen = 0;
      g.hud.objective = d < 14 ? `HOLD OFF THE COPS  VAULT ${Math.round((t / 28) * 100)}%` : 'GET BACK TO THE BANK';
      yield;
    }
    this.goal = null;
    g.hud.toast('VAULT OPEN', 'GRAB IT AND GO');
    g.audio.good();
    this.talk(['ROSA', 'You have it? Then drive. The pier. Do not stop for anyone.']);
    yield* this.reach(e.x, e.z, 10, 'GET TO THE END OF THE PIER');
    if (!this.active) return;
    g.police.clear();
    g.police.heli = null;
    this.talk(['ROSA', 'Look at that skyline. Yesterday it did not know your name.'], ['', 'The city is yours. Thanks for playing.']);
    yield* this.wait(9);
  }

  private *taxi(cab: Car): Step {
    const g = this.g;
    const spot = (min: number, max: number): { x: number; z: number } => {
      for (let n = 0; n < 60; n++) { const e = pick(g.city.net.edges), q = g.city.net.at(e, rand(e.ta + 4, e.len - e.tb - 4)), o = pick([-1, 1]) * (e.hw + 1.6), p = { x: q.x - q.tz * o, z: q.z + q.tx * o }, d = Math.hypot(p.x - cab.x, p.z - cab.z); if (!e.fast && d > min && d < max) return p; }
      return g.city.walkAt(0, 60);
    };
    g.hud.toast('TAXI SHIFT', 'T TO CLOCK OFF');
    for (;;) {
      const a = spot(40, 130), h = new Human(a.x, a.z, 0, randomLook(), 'contact', g.city);
      h.tag = 'safe';
      h.handsUp = 0;
      g.ppl.push(h);
      g.hud.timer = -1;
      const quit = (): boolean => g.input.hit('job') || g.car !== cab || cab.wreck;
      const drive = function* (m: Missions, x: number, z: number, text: string): Generator<void, boolean, void> {
        for (;;) {
          if (quit()) { h.gone = true; g.hud.toast('SHIFT OVER', m.fares + ' FARES'); return false; }
          m.goal = { x, z, r: 6 };
          g.hud.objective = text;
          if (Math.hypot(x - cab.x, z - cab.z) < 8 && cab.speed < 2) { m.goal = null; return true; }
          yield;
        }
      };
      if (!(yield* drive(this, a.x, a.z, 'PICK UP THE FARE'))) return;
      if (h.dead) { g.hud.toast('YOU KILLED YOUR FARE', ''); continue; }
      h.hidden = true;
      g.audio.thud();
      const b = spot(150, 420), d = Math.hypot(b.x - a.x, b.z - a.z), T = d / 9 + 14;
      this.talk(['FARE', pick(['Step on it, I am late for my own party.', 'Beach side. And turn that song up.', 'Avoid the cops. No reason.', 'Is this thing safe? Never mind, go.', 'My ex lives there. Drive past slowly.'])]);
      g.hud.timer = T;
      if (!(yield* drive(this, b.x, b.z, 'DROP OFF THE FARE'))) return;
      const pay = Math.round(d * 0.9 + clamp(g.hud.timer / T, 0, 1) * 160 + this.fares * 25);
      g.hud.timer = -1;
      this.fares++;
      g.career.track('fare');
      g.career.gain(20);
      h.hidden = false;
      h.x = b.x;
      h.z = b.z;
      h.role = 'civ';
      h.tag = '';
      h.tx = b.x;
      h.tz = b.z + 12;
      g.addCash(pay);
      g.hud.toast('FARE PAID', '+$' + pay);
    }
  }

  // helpers that run every tick ----------------------------------------------------------
  private drivers(dt: number): void {
    const g = this.g;
    if (!this.cps.length) return;
    for (const r of this.racers) {
      if (r.c.wreck || r.cp >= this.cps.length) { r.c.throttle = 0; continue; }
      const [x, z] = this.cps[r.cp];
      if (Math.hypot(x - r.c.x, z - r.c.z) < 20) { r.cp++; continue; }
      // stay in the fight: leaders ease off, stragglers push
      const lead = r.cp - this.cp, n = this.cps[r.cp + 1], near = n && Math.hypot(x - r.c.x, z - r.c.z) < 48;
      // look past a gate that is already lined up, so the exit is chosen before the junction
      g.traffic.follow(r.c, dt, r.pace + clamp(-lead * 5, -9, 9), false, near ? { x: n[0], z: n[1] } : { x, z });
    }
  }
  /** crew members hop in and out with the player */
  private riders(): void {
    const g = this.g;
    let s = 1;
    for (const h of g.ppl) {
      if (h.role !== 'ally' || h.dead) continue;
      if (g.car && !h.hidden && Math.hypot(h.x - g.car.x, h.z - g.car.z) < 12) h.hidden = true;
      if (!h.hidden) continue;
      if (g.car) { h.x = g.car.x; h.z = g.car.z; continue; }
      h.hidden = false;
      const p = { x: g.player.x + s * 1.3, z: g.player.z + 1.2 };
      g.city.col.push(p, 0.4, g.player.y, 1.7);
      h.x = p.x;
      h.z = p.z;
      h.y = g.city.groundY(p.x, p.z, g.player.y + 0.5);
      s = -s;
    }
  }
}
