import { BLOCKS, CAM_YAW, HALF_ROAD, P, WORLD } from '../config';
import { Drv } from '../entities/vehicle';
import { Blk, type City } from '../world/city';
import type { Game } from '../game';

const M = 24; // map margin (px == world units, 1:1)
const S = 112;

/** Rotating square radar. The static layer is pre-rendered once at 1 px per world unit. */
export class Minimap {
  private ctx: CanvasRenderingContext2D;
  private map: HTMLCanvasElement;
  private frame = 0;

  constructor(canvas: HTMLCanvasElement, city: City) {
    this.ctx = canvas.getContext('2d')!;
    this.ctx.imageSmoothingEnabled = false;
    this.map = this.bake(city);
  }

  private bake(city: City): HTMLCanvasElement {
    const c = document.createElement('canvas');
    c.width = WORLD + M * 2;
    c.height = WORLD + M * 2;
    const g = c.getContext('2d')!;
    g.fillStyle = '#2ba7a6'; // sea
    g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = '#e6d29a'; // beach ring inside the sea wall
    g.fillRect(M - 20, M - 20, WORLD + 40, WORLD + 40);
    g.fillStyle = '#5ab84e';
    g.fillRect(M - HALF_ROAD - 1, M - HALF_ROAD - 1, WORLD + HALF_ROAD * 2 + 2, WORLD + HALF_ROAD * 2 + 2);
    g.fillStyle = '#4f4e66';
    for (let k = 0; k <= BLOCKS; k++) {
      g.fillRect(M - HALF_ROAD, M + k * P - HALF_ROAD, WORLD + HALF_ROAD * 2, HALF_ROAD * 2);
      g.fillRect(M + k * P - HALF_ROAD, M - HALF_ROAD, HALF_ROAD * 2, WORLD + HALF_ROAD * 2);
    }
    for (let bj = 0; bj < BLOCKS; bj++) {
      for (let bi = 0; bi < BLOCKS; bi++) {
        const t = city.block(bi, bj);
        g.fillStyle = t === Blk.Park ? '#3c8a4e' : t === Blk.Houses ? '#7ec26a' : t === Blk.Trailer ? '#cdb98e' : t === Blk.Commercial || t === Blk.Gas ? '#6a687e' : t === Blk.Marina ? '#2fb8c0' : t === Blk.Beach ? '#e6d29a' : t === Blk.Stunt ? '#7a6a3a' : t === Blk.Lot ? '#5a5870' : '#d8c9a2';
        g.fillRect(M + bi * P + HALF_ROAD, M + bj * P + HALF_ROAD, P - ROAD(), P - ROAD());
      }
    }
    for (const b of city.buildings) {
      g.fillStyle = b.h > 18 ? '#c0b4dc' : '#a79ac2';
      g.fillRect(M + b.x0, M + b.z0, b.x1 - b.x0, b.z1 - b.z0);
    }
    return c;
  }

  draw(game: Game): void {
    this.frame++;
    if (this.frame & 1) return;
    const g = this.ctx;
    const px = game.px;
    const pz = game.pz;
    g.clearRect(0, 0, S, S);
    g.save();
    g.beginPath();
    g.rect(0, 0, S, S);
    g.clip();
    g.fillStyle = '#1b1536';
    g.fillRect(0, 0, S, S);
    g.translate(S / 2, S / 2);
    g.rotate(CAM_YAW);
    g.drawImage(this.map, -Math.round(px + M), -Math.round(pz + M));
    const blink = (game.time * 4) & 1;
    // vehicles
    const vs = game.vehicles.list;
    for (let i = 0; i < vs.length; i++) {
      const v = vs[i];
      if (!v.active || v === game.playerVeh) continue;
      const dx = v.x - px;
      const dz = v.z - pz;
      if (dx * dx + dz * dz > 3600) continue;
      if (v.drv === Drv.Police) g.fillStyle = blink ? '#ff4040' : '#4f7bff';
      else if (v.isTarget) g.fillStyle = '#ff4f6d';
      else if (v.wreck) g.fillStyle = '#2a2a34';
      else g.fillStyle = v.drv === Drv.None ? '#8a88a0' : '#d8d6e8';
      g.fillRect(Math.round(dx) - 1, Math.round(dz) - 1, 3, 3);
    }
    if (game.police.stars > 0) {
      const ps = game.peds.list;
      g.fillStyle = blink ? '#4f7bff' : '#9ab4ff';
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        if (!p.active || p.kind !== 1 || p.state === 3) continue;
        g.fillRect(Math.round(p.x - px) - 1, Math.round(p.z - pz) - 1, 2, 2);
      }
    }
    // mission blips (clamped to the ring)
    const mk = game.missions;
    for (let mi = 0; mi < mk.markers.length; mi++) {
      const m = mk.markers[mi];
      if (m.cooldown > 0) continue;
      if (mk.active >= 0 && m.kind !== 3) continue;
      this.blip(g, m.x - px, m.z - pz, m.color);
    }
    if (mk.active === 0) this.blip(g, mk.destX - px, mk.destZ - pz, 0x7dff9a);
    if (mk.active === 1) {
      const s = game.city.stunt;
      this.blip(g, s.launchX - px, s.launchZ - pz, 0x4fe8ff);
    }
    if (mk.active === 2 && mk.target) this.blip(g, mk.target.x - px, mk.target.z - pz, 0xff4f6d);
    g.restore();
    // player arrow (screen aligned)
    const a = game.headingScreen();
    g.save();
    g.translate(S / 2, S / 2);
    g.rotate(a);
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.moveTo(0, -6);
    g.lineTo(4.5, 5);
    g.lineTo(0, 2.5);
    g.lineTo(-4.5, 5);
    g.closePath();
    g.fill();
    g.strokeStyle = '#1b1536';
    g.lineWidth = 1;
    g.stroke();
    g.restore();
  }

  private blip(g: CanvasRenderingContext2D, dx: number, dz: number, col: number): void {
    const lim = S / 2 - 6;
    const d = Math.hypot(dx, dz);
    let x = dx;
    let z = dz;
    if (d > lim) {
      x = (dx / d) * lim;
      z = (dz / d) * lim;
    }
    g.fillStyle = hexStr(col);
    g.fillRect(Math.round(x) - 3, Math.round(z) - 3, 6, 6);
    g.strokeStyle = '#1b1536';
    g.lineWidth = 1;
    g.strokeRect(Math.round(x) - 3.5, Math.round(z) - 3.5, 7, 7);
  }
}

const hexCache = new Map<number, string>();
function hexStr(c: number): string {
  let s = hexCache.get(c);
  if (!s) {
    s = '#' + c.toString(16).padStart(6, '0');
    hexCache.set(c, s);
  }
  return s;
}

function ROAD(): number {
  return HALF_ROAD * 2;
}
