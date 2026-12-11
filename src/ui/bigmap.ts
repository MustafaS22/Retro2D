import { Drv } from '../entities/vehicle';
import { CAM_YAW, WORLD } from '../config';
import type { Game } from '../game';
import { MAP_M } from './minimap';

const hex = (c: number): string => '#' + c.toString(16).padStart(6, '0');

/** Fullscreen map: opens on minimap click/tap or M. Pauses the game, lists missions, click sets a waypoint. */
export class BigMap {
  open = false;
  private root: HTMLDivElement;
  private cv: HTMLCanvasElement;
  private log: HTMLDivElement;
  private count: HTMLElement;
  private ctx: CanvasRenderingContext2D;
  private size = 0;
  private lastDraw = 0;

  constructor(private game: Game, mini: HTMLCanvasElement) {
    const r = (this.root = document.createElement('div'));
    r.id = 'bigmap';
    r.innerHTML =
      '<div class="bm-main"><canvas id="bm-cv"></canvas><div class="bm-hint">Tap the map to set a waypoint</div></div>' +
      '<div class="bm-side"><div class="bm-head"><span>MISSIONS <b id="bm-count"></b></span><button id="bm-x" aria-label="Close map">✕</button></div><div id="bm-log"></div></div>';
    document.getElementById('app')!.appendChild(r);
    this.cv = r.querySelector('#bm-cv') as HTMLCanvasElement;
    this.log = r.querySelector('#bm-log') as HTMLDivElement;
    this.count = r.querySelector('#bm-count') as HTMLElement;
    this.ctx = this.cv.getContext('2d')!;
    (r.querySelector('#bm-x') as HTMLElement).addEventListener('click', () => this.toggle(false));
    mini.style.cursor = 'pointer';
    mini.addEventListener('click', () => this.toggle(true));
    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      if (e.code === 'KeyM') this.toggle(!this.open);
      else if (e.code === 'Escape' && this.open) this.toggle(false);
      else if (e.code === 'Escape') game.missions.cancelTalk();
    });
    this.cv.addEventListener('click', (e) => {
      const b = this.cv.getBoundingClientRect();
      const k = (WORLD + MAP_M * 2) / b.width;
      const wx = (e.clientX - b.left) * k - MAP_M;
      const wz = (e.clientY - b.top) * k - MAP_M;
      if (wx < 0 || wz < 0 || wx > WORLD || wz > WORLD) return;
      const m = game.missions;
      if (m.waypoint && Math.hypot(m.waypoint.x - wx, m.waypoint.z - wz) < 14) m.clearWaypoint();
      else m.setWaypoint(wx, wz);
      this.draw();
    });
  }

  toggle(on: boolean): void {
    if (on === this.open) return;
    this.open = on;
    this.root.classList.toggle('on', on);
    if (on) {
      this.buildLog();
      this.layout();
      this.draw();
    }
  }

  private layout(): void {
    const b = (this.cv.parentElement as HTMLElement).getBoundingClientRect();
    const s = Math.max(160, Math.floor(Math.min(b.width, b.height) - 8));
    this.size = s;
    this.cv.style.width = this.cv.style.height = `${s}px`;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    this.cv.width = this.cv.height = Math.round(s * dpr);
  }

  private buildLog(): void {
    const ms = this.game.missions;
    let h = '';
    let done = 0;
    for (let ci = 0; ci < ms.contacts.length; ci++) {
      const rows = ms.list.filter((m) => m.who === ci);
      h += `<div class="bm-who" style="color:${hex(ms.contacts[ci].color)}">${ms.contacts[ci].name}</div>`;
      for (const m of rows) {
        const st = ms.status(m);
        if (st === 2) done++;
        const mark = st === 2 ? '✔' : st === 1 ? '●' : '🔒';
        const active = ms.cur === m ? ' cur' : '';
        h += `<div class="bm-m s${st}${active}"><i>${mark}</i><span>${m.title}<small>${st === 0 ? ms.reqText(m) : st === 1 ? m.blurb : '$' + m.reward}</small></span></div>`;
      }
    }
    this.log.innerHTML = h;
    this.count.textContent = `${done}/${ms.list.length}`;
  }

  /** called each frame from Game.render; cheap no-op while closed */
  tick(): void {
    if (!this.open) return;
    const t = performance.now();
    if (t - this.lastDraw < 100) return;
    this.draw();
  }

  private draw(): void {
    const game = this.game;
    this.lastDraw = performance.now();
    const g = this.ctx;
    const W = this.cv.width;
    const full = WORLD + MAP_M * 2;
    const k = W / full;
    g.imageSmoothingEnabled = false;
    g.clearRect(0, 0, W, W);
    g.drawImage(game.minimap.map, 0, 0, W, W);
    g.font = `bold ${Math.max(10, Math.round(W / 48))}px "Courier New",monospace`;
    g.textAlign = 'center';
    const X = (x: number): number => (x + MAP_M) * k;
    const blink = Math.floor(performance.now() / 250) & 1;
    const ms = game.missions;
    // contact hubs with labels
    for (let ci = 0; ci < ms.contacts.length; ci++) {
      const c = ms.contacts[ci];
      const avail = ms.nextFor(ci) !== null;
      const x = X(c.hub.x);
      const y = X(c.hub.z);
      g.globalAlpha = avail ? 1 : 0.45;
      g.fillStyle = hex(c.color);
      g.strokeStyle = '#1b1536';
      g.lineWidth = Math.max(2, W / 250);
      g.beginPath();
      g.arc(x, y, W / 90, 0, 7);
      g.fill();
      g.stroke();
      g.fillStyle = '#fff';
      g.strokeText(c.name, x, y - W / 60);
      g.fillText(c.name, x, y - W / 60);
      g.globalAlpha = 1;
    }
    // active objective / spray blips
    for (let i = 0; i < ms.blipCount; i++) {
      const b = ms.getBlip(i);
      if (b.hub && ms.cur === null && b.color !== 0xff4fa8) continue;
      g.fillStyle = hex(b.color);
      g.fillRect(X(b.x) - W / 120, X(b.z) - W / 120, W / 60, W / 60);
      if (!b.hub) {
        g.strokeStyle = hex(b.color);
        g.lineWidth = 2;
        g.beginPath();
        g.arc(X(b.x), X(b.z), W / 50 + blink * 3, 0, 7);
        g.stroke();
      }
    }
    // route to the objective / waypoint along the road network
    const rp = game.nav.pts;
    if (rp.length >= 6) {
      g.lineJoin = 'round';
      g.lineCap = 'round';
      g.strokeStyle = '#ffffff';
      g.lineWidth = Math.max(4, W / 150);
      g.beginPath();
      g.moveTo(X(rp[0]), X(rp[1]));
      for (let k = 2; k < rp.length; k += 2) g.lineTo(X(rp[k]), X(rp[k + 1]));
      g.stroke();
      g.strokeStyle = '#ff2f9a';
      g.lineWidth = Math.max(2, W / 300);
      g.stroke();
    }
    // cops
    const vs = game.vehicles.list;
    for (let i = 0; i < vs.length; i++) {
      const v = vs[i];
      if (!v.active || v.drv !== Drv.Police || game.police.stars === 0) continue;
      g.fillStyle = blink ? '#ff4040' : '#4f7bff';
      g.fillRect(X(v.x) - 3, X(v.z) - 3, 6, 6);
    }
    if (ms.waypoint) {
      g.fillStyle = '#fff';
      g.strokeStyle = '#1b1536';
      g.lineWidth = 2;
      g.beginPath();
      g.arc(X(ms.waypoint.x), X(ms.waypoint.z), W / 100, 0, 7);
      g.fill();
      g.stroke();
    }
    // player arrow (map is north-up in world axes, so rotate by the camera yaw)
    g.save();
    g.translate(X(game.px), X(game.pz));
    g.rotate(game.headingScreen() + CAM_YAW);
    const a = W / 55;
    g.fillStyle = '#fff';
    g.strokeStyle = '#1b1536';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(0, -a);
    g.lineTo(a * 0.75, a * 0.9);
    g.lineTo(0, a * 0.4);
    g.lineTo(-a * 0.75, a * 0.9);
    g.closePath();
    g.fill();
    g.stroke();
    g.restore();
    void this.size;
  }
}
