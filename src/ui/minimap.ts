import { BLOCKS, CAM_YAW, HALF_ROAD, NODES, P, WORLD } from '../config';
import { edgeH, edgeV, isBridgeH, isLand, nodeOk } from '../world/layout';
import { Drv } from '../entities/vehicle';
import { Blk, type City } from '../world/city';
import type { Game } from '../game';

export const MAP_M = 24;
const M = MAP_M; // map margin (px == world units, 1:1)
const S = 112;

/** Rotating square radar. The static layer is pre-rendered once at 1 px per world unit. */
export class Minimap {
  private ctx: CanvasRenderingContext2D;
  readonly map: HTMLCanvasElement;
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
    // lighter shallows around land blocks
    g.fillStyle = '#4cc4bc';
    for (let bj = -1; bj <= BLOCKS; bj++) {
      for (let bi = -1; bi <= BLOCKS; bi++) {
        if (isLand(bi, bj)) g.fillRect(M + bi * P - 6, M + bj * P - 6, P + 12, P + 12);
      }
    }
    const col = (t: Blk): string =>
      t === Blk.Park ? '#3c8a4e' : t === Blk.Houses ? '#7ec26a' : t === Blk.Trailer ? '#cdb98e' : t === Blk.Commercial || t === Blk.Gas ? '#6a687e' : t === Blk.Marina ? '#2fb8c0' : t === Blk.Beach || t === Blk.Key ? '#e6d29a' : t === Blk.Stunt ? '#7a6a3a' : t === Blk.Lot ? '#5a5870' : t === Blk.Swamp ? '#4a7a52' : t === Blk.Farm ? '#b8b04a' : t === Blk.Port ? '#8a8898' : '#d8c9a2';
    for (let bj = 0; bj < BLOCKS; bj++) {
      for (let bi = 0; bi < BLOCKS; bi++) {
        if (!isLand(bi, bj)) continue;
        g.fillStyle = '#e6d29a';
        g.fillRect(M + bi * P + HALF_ROAD - 3, M + bj * P + HALF_ROAD - 3, P - HALF_ROAD * 2 + 6, P - HALF_ROAD * 2 + 6);
        g.fillStyle = col(city.block(bi, bj));
        g.fillRect(M + bi * P + HALF_ROAD, M + bj * P + HALF_ROAD, P - HALF_ROAD * 2, P - HALF_ROAD * 2);
      }
    }
    // roads only where they exist
    for (let j = 0; j < NODES; j++) {
      for (let i = 0; i < NODES; i++) {
        if (nodeOk(i, j)) {
          g.fillStyle = '#4f4e66';
          g.fillRect(M + i * P - HALF_ROAD, M + j * P - HALF_ROAD, HALF_ROAD * 2, HALF_ROAD * 2);
        }
        if (edgeH(i, j)) {
          g.fillStyle = isBridgeH(i, j) ? '#8a86a8' : '#4f4e66';
          g.fillRect(M + i * P + HALF_ROAD, M + j * P - HALF_ROAD, P - HALF_ROAD * 2, HALF_ROAD * 2);
        }
        if (edgeV(i, j)) {
          g.fillStyle = '#4f4e66';
          g.fillRect(M + i * P - HALF_ROAD, M + j * P + HALF_ROAD, HALF_ROAD * 2, P - HALF_ROAD * 2);
        }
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
    const rp = game.nav.pts;
    if (rp.length >= 6) {
      g.strokeStyle = '#ffffff';
      g.lineWidth = 3;
      g.lineJoin = 'round';
      g.beginPath();
      g.moveTo(Math.round(rp[0] - px), Math.round(rp[1] - pz));
      for (let k = 2; k < rp.length; k += 2) g.lineTo(Math.round(rp[k] - px), Math.round(rp[k + 1] - pz));
      g.stroke();
      g.strokeStyle = '#ff2f9a';
      g.lineWidth = 1.5;
      g.stroke();
    }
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
    for (let mi = 0; mi < mk.blipCount; mi++) {
      const m = mk.getBlip(mi);
      this.blip(g, m.x - px, m.z - pz, m.color);
    }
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
