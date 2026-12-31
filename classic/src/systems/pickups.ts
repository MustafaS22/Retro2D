import type { Game } from '../game';
import { PK } from '../render/effects';

interface Pickup { x: number; z: number; v: number; t: number; }

/** Cash dropped by kills. Walk or drive over it to collect. */
export class Pickups {
  private list: Pickup[] = [];
  constructor(private game: Game) {}

  drop(x: number, z: number, v: number): void {
    if (this.list.length > 40) this.list.shift();
    this.list.push({ x: x + (Math.random() - 0.5) * 0.6, z: z + (Math.random() - 0.5) * 0.6, v, t: 0 });
  }

  update(dt: number): void {
    const g = this.game;
    const L = this.list;
    for (let i = L.length - 1; i >= 0; i--) {
      const p = L[i];
      p.t += dt;
      const d = Math.hypot(p.x - g.px, p.z - g.pz);
      const r = g.player.onFoot ? 1.4 : 2.4;
      if (!g.player.dead && d < r) {
        g.addCash(p.v);
        g.audio.cash();
        g.toast(`+$${p.v}`);
        g.particles.burst(PK.Spark, 8, p.x, g.py + 0.8, p.z, 2.5, 3.5, 0.5, 0.2, 0.05, 0x7dff9a);
        L.splice(i, 1);
      } else if (p.t > 40) L.splice(i, 1);
    }
  }

  fill(time: number): void {
    const g = this.game;
    for (const p of this.list) {
      if (p.t > 32 && Math.sin(p.t * 18) > 0) continue;
      const y = g.city.groundY(p.x, p.z) + 0.7 + Math.sin(time * 4 + p.x) * 0.15;
      g.beams.add(p.x, y, p.z, 0.55, 0.12, 0x7dff9a);
      g.glow.add(p.x, y - 0.5, p.z, 2.6, 2.6, 0, 0.15, 0.5, 0.2);
    }
  }
}
