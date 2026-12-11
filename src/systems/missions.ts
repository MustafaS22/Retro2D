import { VT } from '../entities/vehicleModels';
import type { Vehicle } from '../entities/vehicle';
import type { Game } from '../game';
import { NODES, P } from '../config';
import { carSpot, nearestNode } from '../world/nav';

export interface Loc {
  x: number;
  z: number;
}

type Kind = 'enter' | 'goto' | 'wreck' | 'stars' | 'evade' | 'jump' | 'survive';

interface Step {
  k: Kind;
  text: string;
  loc?: Loc;
  r?: number;
  /** enter: vehicle type to get into (-1 any) and whether to spawn one at the hub (or `at`) */
  veh?: number;
  spawn?: boolean;
  at?: Loc;
  /** goto: must be driving the mission car */
  car?: boolean;
  /** goto: time limit in seconds, 0 none, -1 auto from distance */
  t?: number;
  targets?: { type: number; color: number }[];
  n?: number;
  air?: number;
}

interface Contact {
  name: string;
  color: number;
  /** where the contact stands (sidewalk in front of their building) */
  hub: Loc;
  tag: string;
  title: string;
  faceZ: number;
  variant: number;
  greet: string;
  idle: string;
}

export interface MissionDef {
  id: number;
  who: number;
  title: string;
  blurb: string;
  req: number[];
  reward: number;
  intro: string;
  outro: string;
  steps: Step[];
  /** fail if the mission car drops under this fraction of health */
  keepHp?: number;
}

export interface Blip {
  x: number;
  z: number;
  color: number;
  hub: boolean;
}

const PINK = 0xff2f73;
const WHITE = 0xf2f2f6;
const GREEN = 0x2fa86a;
/** a mission goal: the nearest real junction to the wanted grid spot, so it is always on a road */
const R = (i: number, j: number): Loc => {
  const n = nearestNode(i * P, j * P, true);
  return { x: (n % NODES) * P, z: ((n / NODES) | 0) * P };
};

/** Story missions in five connected chains. Ids are stable (used for save data). */
export class Missions {
  readonly contacts: Contact[] = [];
  readonly list: MissionDef[] = [];
  readonly done = new Set<number>();
  /** hub markers currently shown (one per contact with an available mission) */
  readonly blips: Blip[] = [];
  private nBlips = 0;
  private pool: Blip[] = [];

  /** active mission state */
  cur: MissionDef | null = null;
  step = 0;
  timer = 0;
  timed = false;
  private surv = 0;
  private car: Vehicle | null = null;
  private targets: Vehicle[] = [];
  private lockT = 0;
  private sprayT = 0;
  private sprayCool = 0;
  private stepT = 0;
  waypoint: Loc | null = null;
  /** conversation in progress (the world is frozen while it is open) */
  talk: { ci: number; lines: string[]; idx: number; offer: MissionDef | null } | null = null;
  /** contact index close enough to talk to, or -1 */
  near = -1;
  /** where the active objective is (for the route line), or null */
  objective: Loc | null = null;

  constructor(private game: Game) {
    const c = game.city;
    const hub = (tag: string, name: string, title: string, color: number, variant: number, greet: string, idle: string): void => {
      const d = c.doors[tag] ?? { x: c.spawn.x, z: c.spawn.z, faceZ: 1 };
      this.contacts.push({ name, color, tag, title, hub: { x: d.x, z: d.z }, faceZ: d.faceZ, variant, greet, idle });
    };
    hub('pizza', 'Brian', "Brian's Pizza", 0xffd84a, 2, "Hey, you must be the new kid. Brian. This is my place. Best slice in the Keys, and the best cover for a little side work.", 'Nothing right now. Grab a slice, come back later.');
    hub('diner', 'Dot', "Dot's Diner", 0xff7a4a, 3, "Sit down, hon. Brian says you can drive. People owe me and I pay in cash, not pie.", "Kitchen's quiet. Come back when you've done something for Brian.");
    hub('marina', 'Mike', 'Harbour Office', 0x4fe8ff, 4, "You're the one Dot talks about. I run the harbour. Boats, crates, no questions. That's how it works.", "Nothing floating my way yet. Dot's the one to impress.");
    hub('garage', 'Jimmy', "Jimmy's Stunt Garage", 0x9a7aff, 5, "Hey! Finally, someone who's not scared of the ramp. Wanna fly?", 'Come back with a clean landing and I will have more.');
    hub('lot', 'Vince', "Vince's Auto", 0xff4f6d, 6, "I do not deal with just anyone. Brian says you're solid. Prove it.", 'Not yet. Do some real work for Brian first.');
    hub('realty', 'Rosa', 'Rosa Realty', 0x7dff9a, 7, "Darling! Keys, listings, a little muscle when the squatters get comfortable. Interested?", 'Nothing on the market for you today.');
    hub('taxi', 'Dispatch', 'Keys Cab Co.', 0xffffff, 8, "Keys Cab dispatch. You drive, we pay. Simple. Take a shift?", 'Shift board is empty. Check back soon.');
    for (let i = 0; i < 16; i++) this.pool.push({ x: 0, z: 0, color: 0, hub: false });
    const L = this.list;
    const add = (m: MissionDef): void => void L.push(m);
    const S = c.stunt;
    const jumpPad: Loc = { x: (S.landX0 + S.landX1) / 2, z: (S.landZ0 + S.landZ1) / 2 };
    const spray: Loc = { x: c.spray.x, z: c.spray.z };

    // ---- Brian: pizza guy turned fixer -------------------------------------------------------
    add({ id: 1, who: 0, title: 'Pizza Rush', blurb: 'Deliver a hot pie across town.', req: [], reward: 400,
      intro: 'Welcome to the Keys. Hot pizza, cold customers. Take the sedan and floor it.',
      outro: 'Not bad, kid. Tips are good down here.',
      steps: [
        { k: 'enter', text: 'Get in the sedan', veh: VT.Sedan, spawn: true },
        { k: 'goto', text: 'Deliver the pizza to the green beacon', loc: R(10, 3), r: 7, car: true, t: -1 },
      ] });
    add({ id: 2, who: 0, title: 'Cold Delivery', blurb: 'Two stops, one van, no time.', req: [1], reward: 600,
      intro: 'Dot needs a van load of fish run across town. Two stops. Try not to dent it.',
      outro: 'Smells awful. Pays great.',
      keepHp: 0.35,
      steps: [
        { k: 'enter', text: 'Get in the van', veh: VT.Van, spawn: true },
        { k: 'goto', text: 'Collect the crates at the diner', loc: R(6, 4), r: 7, car: true, t: -1 },
        { k: 'goto', text: 'Drop them at the trailer park', loc: R(3, 5), r: 7, car: true, t: -1 },
      ] });
    add({ id: 3, who: 0, title: 'Pink Slip', blurb: 'A pink sports car owes Brian money.', req: [2], reward: 800,
      intro: 'Pink sports car. Owes me money. Wreck it and the debt is settled.',
      outro: 'Ha! Vince is going to love you.',
      steps: [
        { k: 'wreck', text: 'Wreck the pink sports car', targets: [{ type: VT.Sport, color: PINK }], t: 100 },
      ] });

    // ---- Dot: diner owner with enemies ---------------------------------------------------------
    add({ id: 4, who: 1, title: 'Order Up', blurb: 'Supply run to the marina and back.', req: [1], reward: 500,
      intro: 'Brian says you can drive. Take my pickup down to Mike at the marina, then bring the ice back.',
      outro: 'Ice is cold, tip is hot. Keep it up.',
      steps: [
        { k: 'enter', text: "Get in Dot's pickup", veh: VT.Pickup, spawn: true },
        { k: 'goto', text: 'Take the supplies to the marina', loc: R(7, 2), r: 7, car: true, t: -1 },
        { k: 'goto', text: 'Bring the ice back to the diner', loc: R(6, 4), r: 7, car: true, t: -1 },
      ] });
    add({ id: 5, who: 1, title: 'Health Inspector', blurb: 'An inspector is about to shut Dot down.', req: [4], reward: 650,
      intro: 'A white sedan, county plates. Inspector. If he reaches the main road I am done. Take him out.',
      outro: 'Nobody saw anything. Right?',
      steps: [
        { k: 'wreck', text: "Wreck the inspector's white sedan", targets: [{ type: VT.Sedan, color: WHITE }], t: 95 },
      ] });
    add({ id: 6, who: 1, title: 'Protection Racket', blurb: 'Rival delivery vans are stealing customers.', req: [5], reward: 900,
      intro: 'Two green vans from Gus Burgers keep taking my customers. Send them a message.',
      outro: 'Gus Burgers is out of the van business.',
      steps: [
        { k: 'wreck', text: 'Wreck both green Gus Burgers vans', targets: [{ type: VT.Van, color: GREEN }, { type: VT.Van, color: GREEN }], t: 140 },
      ] });

    // ---- Mike: marina and smuggling ------------------------------------------------------------
    add({ id: 7, who: 2, title: 'Boat Parts', blurb: 'Pick up parts at the trailer park.', req: [4], reward: 700,
      intro: 'Dot says you are solid. I need engine parts from the trailer park. Do not ask what they were for.',
      outro: 'Good. The boat floats. For now.',
      keepHp: 0.3,
      steps: [
        { k: 'enter', text: 'Get in the pickup', veh: VT.Pickup, spawn: true },
        { k: 'goto', text: 'Collect the parts at the trailer park', loc: R(3, 5), r: 7, car: true, t: -1 },
        { k: 'goto', text: 'Deliver them to the marina', loc: R(7, 2), r: 7, car: true, t: -1 },
      ] });
    add({ id: 8, who: 2, title: 'Night Shipment', blurb: 'Hot cargo, cops on your tail.', req: [7], reward: 1000,
      intro: 'This crate is hot. Cops will show up. Run it to the south marina and do not stop.',
      outro: 'Never seen you. Never will.',
      keepHp: 0.2,
      steps: [
        { k: 'enter', text: 'Get in the pickup', veh: VT.Pickup, spawn: true },
        { k: 'stars', text: 'Grab the crate', n: 2 },
        { k: 'goto', text: 'Run the crate to the south marina', loc: R(10, 8), r: 8, car: true, t: -1 },
      ] });
    add({ id: 9, who: 2, title: 'Dock Dash', blurb: 'Checkpoint time trial around the harbour.', req: [7], reward: 900,
      intro: 'Ten grand rides on a race I cannot lose. Show me your lap through the harbour checkpoints.',
      outro: 'Fast. Very fast. I like that.',
      steps: [
        { k: 'enter', text: 'Get in the sport car', veh: VT.Sport, spawn: true },
        { k: 'goto', text: 'Checkpoint 1', loc: R(6, 2), r: 8, car: true, t: 30 },
        { k: 'goto', text: 'Checkpoint 2', loc: R(8, 2), r: 8, car: true, t: 22 },
        { k: 'goto', text: 'Checkpoint 3', loc: R(8, 4), r: 8, car: true, t: 22 },
        { k: 'goto', text: 'Checkpoint 4', loc: R(6, 4), r: 8, car: true, t: 22 },
        { k: 'goto', text: 'Finish at the marina', loc: R(7, 2), r: 8, car: true, t: 30 },
      ] });
    add({ id: 10, who: 2, title: 'Sink the Competition', blurb: 'Three rival crews, three wrecks.', req: [8, 9], reward: 1300,
      intro: 'A taxi, a pickup and a van, all rival crews. Wreck every one before they warn the others.',
      outro: 'The harbour is mine. Thank you.',
      steps: [
        { k: 'wreck', text: 'Wreck all three rival vehicles', targets: [{ type: VT.Taxi, color: 0xffd23a }, { type: VT.Pickup, color: 0x3a7ad8 }, { type: VT.Van, color: 0x8a4ad0 }], t: 200 },
      ] });

    // ---- Jimmy: stunt yard ---------------------------------------------------------------------
    add({ id: 11, who: 3, title: 'Big Air', blurb: 'Hit the ramp, stick the landing.', req: [], reward: 650,
      intro: 'You see that ramp? Take the sport car and clear the gap. Hit it fast.',
      outro: 'Sweet air! Do it again, but higher.',
      steps: [
        { k: 'enter', text: 'Get in the sport car', veh: VT.Sport, spawn: true },
        { k: 'jump', text: 'Jump the gap and land on the green pad', loc: jumpPad, air: 0.4, t: 110 },
      ] });
    add({ id: 12, who: 3, title: 'Double Down', blurb: 'A longer flight this time.', req: [11], reward: 900,
      intro: 'Easy mode is over. I want a full second of air. Hit it faster.',
      outro: 'That is the one for the highlight reel.',
      steps: [
        { k: 'enter', text: 'Get in the sport car', veh: VT.Sport, spawn: true },
        { k: 'jump', text: 'Land after at least one second of air', loc: jumpPad, air: 0.95, t: 150 },
      ] });
    add({ id: 13, who: 3, title: 'Beach Run', blurb: 'Time trial along the north shore road.', req: [11], reward: 1000,
      intro: 'North shore road, end to end. Beat the clock in the sport car. Tourists will be in the way.',
      outro: 'You are the fastest thing on this coast.',
      steps: [
        { k: 'enter', text: 'Get in the sport car', veh: VT.Sport, spawn: true },
        { k: 'goto', text: 'Race to the north road', loc: R(3, 1), r: 9, car: true, t: -1 },
        { k: 'goto', text: 'Run east along the beach', loc: R(5, 1), r: 9, car: true, t: 20 },
        { k: 'goto', text: 'Keep going', loc: R(8, 2), r: 9, car: true, t: 20 },
        { k: 'goto', text: 'Finish at the corner', loc: R(10, 2), r: 9, car: true, t: 18 },
      ] });

    // ---- Vince: the real crimes ----------------------------------------------------------------
    add({ id: 14, who: 4, title: 'Hot Wheels', blurb: 'Steal a sports car for Vince.', req: [3], reward: 800,
      intro: 'Brian vouches for you. Good. There is a sport car out by the stunt yard. Borrow it for me.',
      outro: 'Clean work. The buyer is happy.',
      steps: [
        { k: 'enter', text: 'Steal the sport car by the stunt yard', veh: VT.Sport, spawn: true, at: { x: c.doors.garage?.x ?? 0, z: c.doors.garage?.z ?? 0 } },
        { k: 'stars', text: 'Cops noticed', n: 1 },
        { k: 'goto', text: "Bring it to Vince's lot", loc: R(5, 6), r: 8, car: true, t: -1 },
      ] });
    add({ id: 15, who: 4, title: 'Chop Shop', blurb: 'Deliver an undamaged car.', req: [14], reward: 900,
      intro: 'Buyers pay for clean metal. Bring me this sedan, and do not scratch it.',
      outro: 'Not a scratch. You have a future.',
      keepHp: 0.7,
      steps: [
        { k: 'enter', text: 'Get in the sedan', veh: VT.Sedan, spawn: true },
        { k: 'goto', text: 'Deliver the sedan to the south side garage', loc: R(8, 7), r: 8, car: true, t: -1 },
      ] });
    add({ id: 16, who: 4, title: 'Clean Getaway', blurb: 'Lose a three star chase.', req: [14], reward: 1100,
      intro: 'I need to see you can shake a tail. Three stars. Lose them. Pay n Spray is your friend.',
      outro: 'I owe you a drink.',
      steps: [
        { k: 'enter', text: 'Get in the sport car', veh: VT.Sport, spawn: true },
        { k: 'stars', text: 'Make some noise', n: 3 },
        { k: 'evade', text: 'Lose the cops, or hit the respray shop' },
      ] });
    add({ id: 17, who: 4, title: 'Gas Station Job', blurb: 'Rob the station, flee to the marina.', req: [15, 16], reward: 1800,
      intro: 'Easy cash at the gas station. Get in, take it, run for the south marina.',
      outro: 'That was loud. That was beautiful.',
      keepHp: 0.15,
      steps: [
        { k: 'enter', text: 'Get in the pickup', veh: VT.Pickup, spawn: true },
        { k: 'goto', text: 'Pull up at the gas station', loc: R(10, 5), r: 8, car: true, t: -1 },
        { k: 'stars', text: 'Hold the place up', n: 4 },
        { k: 'goto', text: 'Run for the south marina', loc: R(10, 8), r: 8, car: true, t: -1 },
      ] });
    add({ id: 18, who: 4, title: 'Final Score', blurb: 'The big one. Needs everybody.', req: [17, 10, 6, 13], reward: 5000,
      intro: 'Dot, Mike and Jimmy all vouch for you. Downtown bank, five stars, then the marina. Everything we built is for this.',
      outro: 'That is it. You are the Keys now. Kingpin.',
      keepHp: 0.1,
      steps: [
        { k: 'enter', text: 'Get in the van', veh: VT.Van, spawn: true },
        { k: 'goto', text: 'Drive to the downtown bank', loc: R(7, 3), r: 8, car: true, t: -1 },
        { k: 'stars', text: 'Crack the vault', n: 5 },
        { k: 'survive', text: 'Hold out until the getaway boat arrives', n: 20 },
        { k: 'goto', text: 'Make for the south marina', loc: R(10, 8), r: 8, car: true, t: -1 },
      ] });

    // ---- Rosa: house flipper -------------------------------------------------------------------
    add({ id: 19, who: 5, title: 'Open House', blurb: 'Deliver keys to three houses.', req: [], reward: 600,
      intro: 'I sell houses, you drive. Three sets of keys, three open houses. Be quick.',
      outro: 'Sold, sold, and sold!',
      steps: [
        { k: 'enter', text: 'Get in the sedan', veh: VT.Sedan, spawn: true },
        { k: 'goto', text: 'Keys for the west bungalow', loc: R(4, 3), r: 8, car: true, t: -1 },
        { k: 'goto', text: 'Keys for the east villa', loc: R(9, 7), r: 8, car: true, t: -1 },
        { k: 'goto', text: 'Keys for the beach house', loc: R(10, 7), r: 8, car: true, t: -1 },
      ] });
    add({ id: 20, who: 5, title: 'Squatters', blurb: 'Clear two pickups out of a listing.', req: [19], reward: 900,
      intro: 'Squatters in my listings, running a pickup each. Wreck them so they leave.',
      outro: 'Property values are up already.',
      steps: [
        { k: 'wreck', text: 'Wreck both squatter pickups', targets: [{ type: VT.Pickup, color: 0x8a5a3a }, { type: VT.Pickup, color: 0x6a7a8a }], t: 150 },
      ] });

    // ---- Dispatch: day jobs --------------------------------------------------------------------
    add({ id: 21, who: 6, title: 'Taxi Fare', blurb: 'Pick up and drop off a passenger.', req: [], reward: 600,
      intro: 'Taxi 14 is yours tonight. Pick up on the west side, drop at the east end.',
      outro: 'Five stars from the passenger.',
      steps: [
        { k: 'enter', text: 'Get in the taxi', veh: VT.Taxi, spawn: true },
        { k: 'goto', text: 'Pick up the passenger', loc: R(3, 5), r: 8, car: true, t: -1 },
        { k: 'goto', text: 'Drop the passenger at the east end', loc: R(10, 3), r: 8, car: true, t: -1 },
      ] });
    add({ id: 22, who: 6, title: 'Garbage Day', blurb: 'Make the three-stop route.', req: [21], reward: 700,
      intro: 'You did taxis fine. Bin lorry now. Three stops.',
      outro: 'It smells but it pays.',
      steps: [
        { k: 'enter', text: 'Get in the garbage truck', veh: VT.Garbage, spawn: true },
        { k: 'goto', text: 'Stop 1 on the trailer street', loc: R(3, 6), r: 8, car: true, t: -1 },
        { k: 'goto', text: 'Stop 2 downtown', loc: R(7, 4), r: 8, car: true, t: -1 },
        { k: 'goto', text: 'Stop 3 by the beach', loc: R(10, 7), r: 8, car: true, t: -1 },
      ] });
    add({ id: 23, who: 6, title: 'Bus Route', blurb: 'Hit every stop on the loop.', req: [22], reward: 900,
      intro: 'Last job on the list. City bus, five stops, mind the passengers.',
      outro: 'Dispatch employee of the month.',
      steps: [
        { k: 'enter', text: 'Get in the bus', veh: VT.Bus, spawn: true },
        { k: 'goto', text: 'Stop 1', loc: R(7, 6), r: 8, car: true, t: -1 },
        { k: 'goto', text: 'Stop 2', loc: R(5, 7), r: 8, car: true, t: -1 },
        { k: 'goto', text: 'Stop 3', loc: R(3, 7), r: 8, car: true, t: -1 },
        { k: 'goto', text: 'Stop 4', loc: R(3, 5), r: 8, car: true, t: -1 },
        { k: 'goto', text: 'Back to the depot', loc: R(9, 5), r: 8, car: true, t: -1 },
      ] });
    void spray;

    try {
      const raw = localStorage.getItem('retro2d.done');
      if (raw) for (const id of JSON.parse(raw) as number[]) this.done.add(id);
    } catch {
      /* private mode */
    }
  }

  // ------------------------------------------------------------------ queries
  /** 0 locked, 1 available, 2 done */
  status(m: MissionDef): number {
    if (this.done.has(m.id)) return 2;
    for (const r of m.req) if (!this.done.has(r)) return 0;
    return 1;
  }
  /** first available mission of a contact, or null */
  nextFor(who: number): MissionDef | null {
    for (const m of this.list) if (m.who === who && this.status(m) === 1) return m;
    return null;
  }
  get active(): number {
    return this.cur ? this.cur.id : -1;
  }
  reqText(m: MissionDef): string {
    const names = m.req.filter((r) => !this.done.has(r)).map((r) => this.list.find((x) => x.id === r)!.title);
    return names.length ? 'Needs: ' + names.join(', ') : '';
  }

  reset(): void {
    if (this.cur) {
      this.game.toast('MISSION FAILED');
      this.finish();
    }
  }

  private finish(): void {
    for (const t of this.targets) t.isTarget = false;
    this.targets.length = 0;
    this.cur = null;
    this.car = null;
    this.timed = false;
    this.lockT = 6;
  }

  private fail(why: string): void {
    this.game.toast(`MISSION FAILED - ${why}`);
    this.finish();
  }

  private pass(): void {
    const g = this.game;
    const m = this.cur!;
    const first = !this.done.has(m.id);
    this.done.add(m.id);
    try {
      localStorage.setItem('retro2d.done', JSON.stringify([...this.done]));
    } catch {
      /* ignore */
    }
    const pay = first ? m.reward : Math.floor(m.reward * 0.5);
    g.addCash(pay);
    g.player.refillAmmo();
    g.toast(`MISSION PASSED  +$${pay}`);
    g.say(this.contacts[m.who].name, m.outro);
    this.finish();
    this.lockT = 4;
    if (this.done.size === this.list.length) setTimeout(() => g.toast('100% - KING OF THE KEYS!'), 3500);
  }

  // --------------------------------------------------------------- conversation
  private contactMet = new Set<number>();

  /** press E near a contact */
  startTalk(): boolean {
    const ci = this.near;
    if (ci < 0 || this.cur || this.talk) return false;
    const c = this.contacts[ci];
    const m = this.nextFor(ci);
    const first = !this.contactMet.has(ci);
    this.contactMet.add(ci);
    const lines: string[] = [];
    if (!m) {
      lines.push(first ? c.greet : c.idle);
      if (first) lines.push(c.idle);
      this.talk = { ci, lines, idx: 0, offer: null };
    } else {
      if (first) lines.push(c.greet);
      lines.push(m.intro);
      lines.push(`${m.title}: ${m.blurb} Pays $${m.reward}. Take it?  [E] Accept   [Esc] Not now`);
      this.talk = { ci, lines, idx: 0, offer: m };
    }
    this.showTalk();
    return true;
  }

  private showTalk(): void {
    const t = this.talk!;
    this.game.hud.say(this.contacts[t.ci].name, t.lines[t.idx], 9999);
  }

  /** E / tap while talking: next line, or accept the job on the last line */
  advanceTalk(): void {
    const t = this.talk;
    if (!t) return;
    if (t.idx < t.lines.length - 1) {
      t.idx++;
      this.showTalk();
      return;
    }
    this.talk = null;
    this.game.hud.hideSay();
    if (t.offer) this.begin(t.offer);
  }

  cancelTalk(): void {
    if (!this.talk) return;
    this.talk = null;
    this.game.hud.hideSay();
  }

  // ------------------------------------------------------------------- flow
  private begin(m: MissionDef): void {
    this.cur = m;
    this.step = -1;
    this.car = null;
    this.game.toast(m.title.toUpperCase());
    this.nextStep();
  }

  private nextStep(): void {
    const g = this.game;
    const m = this.cur!;
    this.step++;
    this.stepT = 0;
    this.targets.length = 0;
    if (this.step >= m.steps.length) {
      this.pass();
      return;
    }
    const s = m.steps[this.step];
    this.timed = false;
    if (s.k === 'enter' && s.spawn) {
      const c = this.contacts[m.who];
      const sp = carSpot(s.at ? s.at.x : c.hub.x, s.at ? s.at.z : c.hub.z);
      const v = g.vehicles.spawn(s.veh ?? VT.Sedan, sp.x, sp.z, sp.yaw);
      if (v) {
        v.hp = v.maxHp;
        this.car = v;
        v.isTarget = false;
      }
    }
    if (s.k === 'goto') {
      if (s.t === -1) {
        const d = Math.hypot(s.loc!.x - g.px, s.loc!.z - g.pz);
        this.timer = d / 11 + 22;
        this.timed = true;
      } else if (s.t && s.t > 0) {
        this.timer = s.t;
        this.timed = true;
      }
    } else if (s.k === 'wreck') {
      let any = false;
      for (const t of s.targets!) {
        const v = g.vehicles.spawnTraffic(55, 150, false, t.type);
        if (!v) continue;
        any = true;
        v.isTarget = true;
        v.cr = ((t.color >> 16) & 255) / 255;
        v.cg = ((t.color >> 8) & 255) / 255;
        v.cb = (t.color & 255) / 255;
        v.hp = v.maxHp = 150;
        v.cruise = 22;
        this.targets.push(v);
      }
      if (!any) {
        this.fail('no target found');
        return;
      }
      this.timer = s.t ?? 120;
      this.timed = true;
    } else if (s.k === 'jump') {
      this.timer = s.t ?? 120;
      this.timed = true;
    } else if (s.k === 'stars') {
      const need = s.n ?? 1;
      if (g.police.heat < need - 0.2) g.police.crime(need - 0.2 - g.police.heat, g.px, g.pz);
      // instant step: advance next frame so the wanted toast shows
    } else if (s.k === 'evade') {
    } else if (s.k === 'survive') {
      this.surv = s.n ?? 15;
    }
  }

  /** called when any vehicle touches down */
  onLanded(v: Vehicle): void {
    const m = this.cur;
    if (!m || v !== this.game.playerVeh) return;
    const s = m.steps[this.step];
    if (s.k !== 'jump') return;
    const st = this.game.city.stunt;
    if (v.lastAir >= (s.air ?? 0.4) && v.x > st.landX0 && v.x < st.landX1 && v.z > st.landZ0 && v.z < st.landZ1) this.nextStep();
    else if (v.lastAir > 0.3) this.game.toast(v.lastAir < (s.air ?? 0.4) ? 'MORE AIR!' : 'MISSED THE PAD');
  }

  update(dt: number): void {
    const g = this.game;
    if (this.lockT > 0) this.lockT -= dt;
    if (this.sprayCool > 0) this.sprayCool -= dt;
    this.updateSpray(dt);
    if (this.waypoint && Math.hypot(this.waypoint.x - this.game.px, this.waypoint.z - this.game.pz) < 9) this.waypoint = null;
    if (g.player.dead) {
      this.updateBlips();
      return;
    }
    const px = g.px;
    const pz = g.pz;
    const driving = !g.player.onFoot && !!g.playerVeh;

    this.near = -1;
    if (!this.cur) {
      if (!driving && !this.talk) {
        for (let ci = 0; ci < this.contacts.length; ci++) {
          const c = this.contacts[ci];
          if (Math.hypot(c.hub.x - px, c.hub.z - pz) < 3.4) this.near = ci;
        }
      }
      this.updateBlips();
      return;
    }

    const m = this.cur;
    const s = m.steps[this.step];
    this.stepT += dt;

    if (this.timed) {
      this.timer -= dt;
      if (this.timer <= 0) {
        this.fail('out of time');
        this.updateBlips();
        return;
      }
    }
    if (this.car && (this.car.wreck || !this.car.active) && s.k !== 'wreck' && s.k !== 'enter') {
      this.fail(this.car.wreck ? 'vehicle destroyed' : 'vehicle lost');
      this.updateBlips();
      return;
    }
    if (m.keepHp && this.car && this.step > 0 && this.car.hp < this.car.maxHp * m.keepHp) {
      this.fail('vehicle too damaged');
      this.updateBlips();
      return;
    }

    switch (s.k) {
      case 'enter': {
        if (driving) {
          const v = g.playerVeh!;
          if (s.veh === undefined || s.veh < 0 || v.type === s.veh || v === this.car) {
            this.car = v;
            this.nextStep();
          }
        }
        break;
      }
      case 'goto': {
        const ok = !s.car || (driving && g.playerVeh === this.car);
        if (ok && Math.hypot(s.loc!.x - px, s.loc!.z - pz) < (s.r ?? 5)) this.nextStep();
        break;
      }
      case 'wreck': {
        let left = 0;
        for (const t of this.targets) {
          if (t.wreck) continue;
          left++;
          if (!t.active || Math.hypot(t.x - px, t.z - pz) > 260) {
            this.fail('target got away');
            this.updateBlips();
            return;
          }
        }
        if (left === 0) {
          g.police.crime(0.5, px, pz);
          this.nextStep();
        }
        break;
      }
      case 'stars':
        if (this.stepT > 1.2) this.nextStep();
        break;
      case 'evade':
        if (g.police.stars === 0) this.nextStep();
        break;
      case 'survive': {
        this.surv -= dt;
        if (g.police.heat < 3.5 && this.stepT > 2) g.police.crime(0.3, px, pz);
        if (this.surv <= 0) this.nextStep();
        break;
      }
      default:
        break;
    }
    this.updateBlips();
  }

  // Pay 'n' Spray stays a standing service at the stunt/lot district
  private updateSpray(dt: number): void {
    const g = this.game;
    const sp = g.city.spray;
    const d = Math.hypot(sp.x - g.px, sp.z - g.pz);
    if (d < 4.5 && !g.player.onFoot && g.playerVeh && this.sprayCool <= 0) {
      this.sprayT += dt;
      if (this.sprayT > 1.3) {
        this.sprayT = 0;
        if (g.cash < 80) {
          g.toast('NEED $80 FOR A RESPRAY');
          this.sprayCool = 4;
        } else {
          g.addCash(-80);
          const v = g.playerVeh;
          const paints = [0xd8453a, 0x3a7ad8, 0xe8e8f0, 0x2a2a38, 0x2fa86a, 0xe0b030, 0x8a4ad0];
          const c = paints[Math.floor(Math.random() * paints.length)];
          v.cr = ((c >> 16) & 255) / 255;
          v.cg = ((c >> 8) & 255) / 255;
          v.cb = (c & 255) / 255;
          v.hp = v.maxHp;
          v.burning = false;
          g.police.reset();
          g.toast('FRESH PAINT - HEAT CLEARED');
          this.sprayCool = 8;
        }
      }
    } else this.sprayT = 0;
  }

  // ---------------------------------------------------------------- display
  /** unique key that changes when the objective text needs a redraw */
  objKey(): number {
    if (!this.cur) return -1;
    return this.cur.id * 100000 + this.step * 1000 + (this.timed ? Math.max(0, Math.ceil(this.timer)) : 0) + (this.cur.steps[this.step]?.k === 'survive' ? Math.ceil(this.surv) : 0);
  }

  objectiveText(): string {
    const m = this.cur;
    if (!m) return '';
    const s = m.steps[this.step];
    if (!s) return '';
    let t = `<em>${m.title.toUpperCase()}</em> ${s.text}`;
    if (m.steps.length > 1) t += ` (${this.step + 1}/${m.steps.length})`;
    if (s.k === 'survive') t += ` · ${Math.max(0, Math.ceil(this.surv))}s`;
    else if (this.timed) t += ` · ${Math.max(0, Math.ceil(this.timer))}s`;
    return t;
  }

  private addBlip(x: number, z: number, color: number, hub: boolean): void {
    if (this.nBlips >= this.pool.length) return;
    const b = this.pool[this.nBlips++];
    b.x = x;
    b.z = z;
    b.color = color;
    b.hub = hub;
  }

  /** rebuild the blip list (hub markers when idle, the current objective when on a mission) */
  private updateBlips(): void {
    this.nBlips = 0;
    this.objective = null;
    const m = this.cur;
    if (!m) {
      for (let ci = 0; ci < this.contacts.length; ci++) {
        if (this.nextFor(ci)) this.addBlip(this.contacts[ci].hub.x, this.contacts[ci].hub.z, this.contacts[ci].color, true);
      }
    } else {
      const s = m.steps[this.step];
      if (s) {
        if (s.k === 'goto') {
          this.addBlip(s.loc!.x, s.loc!.z, 0x7dff9a, false);
          this.objective = s.loc!;
        } else if (s.k === 'enter' && this.car && !this.car.wreck) {
          this.addBlip(this.car.x, this.car.z, 0xffd84a, false);
          this.objective = this.car;
        }
        else if (s.k === 'wreck') {
          for (const t of this.targets) {
            if (t.wreck || !t.active) continue;
            this.addBlip(t.x, t.z, 0xff4f6d, false);
            if (!this.objective) this.objective = t;
          }
        }
        else if (s.k === 'jump') {
          const st = this.game.city.stunt;
          this.addBlip(st.launchX, st.launchZ, 0x4fe8ff, false);
          this.objective = { x: st.launchX, z: st.launchZ };
          this.addBlip((st.landX0 + st.landX1) / 2, (st.landZ0 + st.landZ1) / 2, 0x7dff9a, false);
        }
      }
    }
    const sp = this.game.city.spray;
    this.addBlip(sp.x, sp.z, 0xff4fa8, true);
    if (this.waypoint) this.addBlip(this.waypoint.x, this.waypoint.z, 0xffffff, false);
    this.blipCount = this.nBlips;
  }
  blipCount = 0;

  fillBeams(time: number): void {
    const g = this.game;
    for (let i = 0; i < this.nBlips; i++) {
      const b = this.pool[i];
      if (b === undefined) continue;
      const pulse = Math.sin(time * 4) * 0.15;
      g.beams.add(b.x, 0.3, b.z, 1.6 + pulse, b.hub ? 14 : 17, b.color);
      g.glow.add(b.x, 0.32, b.z, 5, 5, 0, ((b.color >> 16) & 255) / 700, ((b.color >> 8) & 255) / 700, (b.color & 255) / 700);
    }
    if (this.cur) {
      const s = this.cur.steps[this.step];
      if (s?.k === 'wreck') for (const t of this.targets) if (t.active && !t.wreck) g.beams.add(t.x, t.y, t.z, 1.2, 14, 0xff4f6d);
    }
  }

  /** read-only blip access for the minimap / big map */
  getBlip(i: number): Blip {
    return this.pool[i];
  }

  setWaypoint(x: number, z: number): void {
    this.waypoint = { x, z };
  }
  clearWaypoint(): void {
    this.waypoint = null;
  }
}
