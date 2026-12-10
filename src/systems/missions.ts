import { VT } from '../entities/vehicleModels';
import type { Vehicle } from '../entities/vehicle';
import type { Game } from '../game';

export interface Marker {
  x: number;
  z: number;
  kind: number; // 0 delivery, 1 stunt, 2 takedown, 3 spray
  color: number;
  cooldown: number;
  label: string;
}

const COLORS = [0xffd84a, 0x4fe8ff, 0xff4f6d, 0xff4fa8];
const NAMES = ['PIZZA RUSH', 'BIG AIR', 'TAKEDOWN', 'PAY N SPRAY'];

/** Sandbox objectives: timed delivery, ramp-jump stunt, chase-and-destroy, and a respray shop. */
export class Missions {
  readonly markers: Marker[] = [];
  active = -1;
  timer = 0;
  destX = 0;
  destZ = 0;
  target: Vehicle | null = null;
  private sprayT = 0;
  private reward = 0;

  constructor(private game: Game) {
    const c = game.city;
    const a = c.corner(1, 2, 1, 1);
    const b = c.corner(2, 5, -1, 1);
    const t = c.corner(5, 3, 1, -1);
    this.markers.push(
      { x: a.x, z: a.z, kind: 0, color: COLORS[0], cooldown: 0, label: NAMES[0] },
      { x: b.x, z: b.z, kind: 1, color: COLORS[1], cooldown: 0, label: NAMES[1] },
      { x: t.x, z: t.z, kind: 2, color: COLORS[2], cooldown: 0, label: NAMES[2] },
      { x: c.spray.x, z: c.spray.z, kind: 3, color: COLORS[3], cooldown: 0, label: NAMES[3] },
    );
  }

  reset(): void {
    this.active = -1;
    this.target = null;
  }

  private start(kind: number): void {
    const g = this.game;
    if (kind === 1 && g.player.onFoot) {
      g.toast('GET A CAR FIRST');
      this.markers[1].cooldown = 2;
      return;
    }
    this.active = kind;
    if (kind === 0) {
      const m = this.markers[0];
      const dests = [g.city.corner(6, 5, 1, 1), g.city.corner(1, 6, -1, 1), g.city.corner(6, 1, 1, -1), g.city.corner(4, 0, 1, 1)];
      let best = dests[0];
      let bd = 0;
      for (const d of dests) {
        const dist = Math.hypot(d.x - m.x, d.z - m.z);
        if (dist > bd) {
          bd = dist;
          best = d;
        }
      }
      this.destX = best.x;
      this.destZ = best.z;
      this.timer = bd / 8.5 + 28;
      this.reward = 400;
      g.toast('DELIVER THE PIZZA!');
      g.say('Brian', 'Hot pizza, cold customers. Floor it before it gets soggy.');
    } else if (kind === 1) {
      this.timer = 110;
      this.reward = 650;
      g.toast('JUMP THE GAP!');
      g.say('Brian', 'Ramp is out past the keys. Hit it fast and stick the landing.');
    } else if (kind === 2) {
      const v = g.vehicles.spawnTraffic(55, 150, false, VT.Sport);
      if (!v) {
        this.active = -1;
        this.markers[2].cooldown = 3;
        g.toast('NO TARGET FOUND');
        return;
      }
      v.isTarget = true;
      v.cr = 1;
      v.cg = 0.1;
      v.cb = 0.45;
      v.hp = v.maxHp = 150;
      v.cruise = 25;
      this.target = v;
      this.timer = 90;
      this.reward = 800;
      g.toast('DESTROY THE PINK SPORTS CAR!');
      g.say('Brian', 'Pink sports car. Owes me money. Make it a wreck.');
    }
  }

  private end(success: boolean): void {
    const g = this.game;
    const kind = this.active;
    if (success) {
      const bonus = kind === 0 ? Math.floor(this.timer * 6) : 0;
      g.addCash(this.reward + bonus);
      g.toast(`MISSION PASSED  +$${this.reward + bonus}`);
      g.player.refillAmmo();
    } else g.toast('MISSION FAILED');
    if (kind >= 0) this.markers[kind].cooldown = success ? 25 : 8;
    if (this.target) this.target.isTarget = false;
    this.target = null;
    this.active = -1;
  }

  /** called when any vehicle touches down */
  onLanded(v: Vehicle): void {
    if (this.active !== 1 || v !== this.game.playerVeh) return;
    const s = this.game.city.stunt;
    if (v.lastAir > 0.4 && v.x > s.landX0 && v.x < s.landX1 && v.z > s.landZ0 && v.z < s.landZ1) {
      this.reward = 650 + Math.floor(v.lastAir * 400);
      this.end(true);
    }
  }

  update(dt: number): void {
    const g = this.game;
    for (let i = 0; i < this.markers.length; i++) if (this.markers[i].cooldown > 0) this.markers[i].cooldown -= dt;
    const px = g.px;
    const pz = g.pz;
    if (this.active < 0) {
      for (let mi = 0; mi < this.markers.length; mi++) {
        const m = this.markers[mi];
        if (m.cooldown > 0) continue;
        const d = Math.hypot(m.x - px, m.z - pz);
        if (m.kind === 3) {
          if (d < 4.5 && !g.player.onFoot && g.playerVeh) {
            this.sprayT += dt;
            if (this.sprayT > 1.3) {
              this.sprayT = 0;
              if (g.cash < 80) {
                g.toast('NEED $80 FOR A RESPRAY');
                m.cooldown = 4;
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
                m.cooldown = 8;
              }
            }
          } else this.sprayT = 0;
        } else if (d < 3.4) this.start(m.kind);
      }
      return;
    }
    this.timer -= dt;
    if (this.timer <= 0) {
      this.end(false);
      return;
    }
    if (this.active === 0) {
      if (Math.hypot(this.destX - px, this.destZ - pz) < 4.2) this.end(true);
    } else if (this.active === 2) {
      const t = this.target;
      if (!t || !t.active) this.end(false);
      else if (t.wreck) {
        g.police.crime(0.5, t.x, t.z);
        this.end(true);
      } else if (Math.hypot(t.x - px, t.z - pz) > 230) this.end(false);
    }
  }

  objectiveText(): string {
    if (this.active < 0) return '';
    const t = Math.max(0, Math.ceil(this.timer));
    switch (this.active) {
      case 0:
        return `<em>PIZZA RUSH</em> deliver to the green beacon · ${t}s`;
      case 1:
        return `<em>BIG AIR</em> hit the ramp fast and land on the far pad · ${t}s`;
      default:
        return `<em>TAKEDOWN</em> wreck the pink sports car · ${t}s`;
    }
  }

  fillBeams(time: number): void {
    const g = this.game;
    for (let mi = 0; mi < this.markers.length; mi++) {
      const m = this.markers[mi];
      if (m.cooldown > 0) continue;
      if (this.active >= 0 && m.kind !== 3) continue;
      g.beams.add(m.x, 0.3, m.z, 1.6 + Math.sin(time * 4) * 0.15, 15, m.color);
      g.glow.add(m.x, 0.32, m.z, 5, 5, 0, ((m.color >> 16) & 255) / 700, ((m.color >> 8) & 255) / 700, (m.color & 255) / 700);
    }
    if (this.active === 0) g.beams.add(this.destX, 0.3, this.destZ, 1.8, 17, 0x7dff9a);
    if (this.active === 1) {
      const s = g.city.stunt;
      g.beams.add(s.launchX, 0.3, s.launchZ, 1.6, 12, 0x4fe8ff);
      g.beams.add((s.landX0 + s.landX1) / 2, 0.3, (s.landZ0 + s.landZ1) / 2, 1.8, 15, 0x7dff9a);
    }
    if (this.active === 2 && this.target && this.target.active) g.beams.add(this.target.x, this.target.y, this.target.z, 1.2, 14, 0xff4f6d);
  }
}
