import * as THREE from 'three';
import type { Game } from '../game';

/** DOM HUD: only touches the DOM when a value actually changes. */
export class Hud {
  private clock = document.getElementById('clock')!;
  private stars = document.getElementById('stars')!;
  private cash = document.getElementById('cash')!;
  private weapon = document.getElementById('weapon')!;
  private hp = document.querySelector('#hp-bar i') as HTMLElement;
  private carBar = document.getElementById('car-bar')!;
  private carFill = document.querySelector('#car-bar i') as HTMLElement;
  private objective = document.getElementById('objective')!;
  private toastEl = document.getElementById('toast')!;
  private wasted = document.getElementById('wasted')!;
  private hint = document.getElementById('hint')!;
  private dialog = document.getElementById('dialog')!;
  private dlgName = document.getElementById('dlg-name')!;
  private dlgText = document.getElementById('dlg-text')!;
  private dlgT = 0;
  private last = { clock: -1, wkey: -1, okey: -1, stars: -1, cash: -1, weapon: '', hp: -1, car: -2, search: false, driving: false };
  private toastT = 0;
  private hintT = 14;
  private arrow: HTMLElement | null = null;
  private v3 = new THREE.Vector3();

  constructor() {
    for (let i = 0; i < 5; i++) {
      const b = document.createElement('b');
      b.textContent = '★';
      this.stars.appendChild(b);
    }
    if (!document.body.classList.contains('touch')) {
      this.hint.textContent = 'WASD move/drive · E enter/exit · SPACE handbrake · J/click fire · Q weapon · Z/wheel zoom · M map · K mute';
    }
  }

  toast(msg: string, secs = 2.4): void {
    this.toastEl.textContent = msg;
    this.toastEl.classList.add('on');
    this.toastT = secs;
  }

  hideSay(): void {
    this.dlgT = 0;
    this.dialog.classList.remove('on');
  }

  private promptEl: HTMLElement | null = null;
  private promptTxt = '';
  /** floating action prompt such as 'E  Talk to Brian'; null hides it */
  setPrompt(t: string | null): void {
    const v = t ?? '';
    if (v === this.promptTxt) return;
    this.promptTxt = v;
    if (!this.promptEl) {
      this.promptEl = document.createElement('div');
      this.promptEl.id = 'prompt';
      document.getElementById('app')!.appendChild(this.promptEl);
    }
    this.promptEl.textContent = v;
    this.promptEl.classList.toggle('on', !!t);
  }

  /** mission dialogue box with a tiny pixel portrait */
  say(name: string, text: string, secs = 4.2): void {
    this.dlgName.textContent = name;
    this.dlgText.textContent = text;
    this.dialog.classList.add('on');
    this.dlgT = secs;
    const cv = document.getElementById('portrait') as HTMLCanvasElement;
    const c = cv.getContext('2d')!;
    // 12x12 portrait: shades, skin, hair, mouth
    const map = ['..SSSSSSSS..', '.SSSSSSSSSS.', '.SHHHHHHHHS.', '.HHHHHHHHHH.', '.HKKKKKKKKH.', '.HKEKKKKEKH.', '.HKKKKKKKKH.', '.HKKKNNKKKH.', '..KKKMMKKK..', '..GKKKKKKG..', '.GGGGKKGGGG.', 'GGGGGGGGGGGG'];
    const pal: Record<string, string> = { S: '#2a2a36', H: '#8a8a8a', K: '#e0a878', E: '#1a1420', N: '#c98a5e', M: '#a83a3a', G: '#2f8f6a' };
    c.clearRect(0, 0, 12, 12);
    for (let y = 0; y < 12; y++) for (let x = 0; x < 12; x++) {
      const col = pal[map[y][x]];
      if (col) {
        c.fillStyle = col;
        c.fillRect(x, y, 1, 1);
      }
    }
  }

  update(g: Game, dt: number): void {
    const l = this.last;
    const minute = (g.dayNight.hour * 60) | 0;
    if (minute !== l.clock) {
      l.clock = minute;
      this.clock.textContent = g.dayNight.clock();
    }
    if (g.police.stars !== l.stars) {
      l.stars = g.police.stars;
      const bs = this.stars.children;
      for (let i = 0; i < 5; i++) bs[i].classList.toggle('on', i < l.stars);
    }
    if (g.police.searching !== l.search) {
      l.search = g.police.searching;
      this.stars.classList.toggle('search', l.search);
    }
    if (g.cash !== l.cash) {
      l.cash = g.cash;
      this.cash.textContent = '$' + g.cash.toLocaleString('en-US');
    }
    const wkey = g.player.weapon * 100000 + (Number.isFinite(g.player.ammo[g.player.weapon]) ? g.player.ammo[g.player.weapon] : 99999);
    if (wkey !== l.wkey) {
      l.wkey = wkey;
      this.weapon.textContent = g.player.weaponLabel();
    }
    document.body.classList.toggle('lowhp', g.player.hp / g.player.maxHp < 0.35 && !g.player.dead);
    const hp = Math.round((g.player.hp / g.player.maxHp) * 20);
    if (hp !== l.hp) {
      l.hp = hp;
      this.hp.style.width = `${(hp / 20) * 100}%`;
    }
    const driving = !g.player.onFoot;
    if (driving !== l.driving) {
      l.driving = driving;
      document.body.classList.toggle('driving', driving);
      this.carBar.classList.toggle('on', driving);
    }
    if (driving && g.playerVeh) {
      const c = Math.round((g.playerVeh.hp / g.playerVeh.maxHp) * 20);
      if (c !== l.car) {
        l.car = c;
        this.carFill.style.width = `${Math.max(0, (c / 20) * 100)}%`;
      }
    }
    const okey = g.missions.objKey();
    if (okey !== l.okey) {
      l.okey = okey;
      const obj = g.missions.objectiveText();
      this.objective.innerHTML = obj;
      this.objective.classList.toggle('on', obj !== '');
    }
    this.updateArrow(g);
    if (this.dlgT > 0) {
      this.dlgT -= dt;
      if (this.dlgT <= 0) this.dialog.classList.remove('on');
    }
    if (this.toastT > 0) {
      this.toastT -= dt;
      if (this.toastT <= 0) this.toastEl.classList.remove('on');
    }
    if (this.hintT > 0) {
      this.hintT -= dt;
      if (this.hintT <= 0) this.hint.textContent = '';
    }
  }

  /** edge-of-screen arrow toward the current objective (or nearest contact when idle) */
  private updateArrow(g: Game): void {
    if (!this.arrow) {
      this.arrow = document.createElement('div');
      this.arrow.id = 'compass';
      this.arrow.innerHTML = '<i></i><span></span>';
      document.getElementById('app')!.appendChild(this.arrow);
    }
    const m = g.missions;
    let best: { x: number; z: number } | null = null;
    let bd = Infinity;
    for (let i = 0; i < m.blipCount; i++) {
      const b = m.getBlip(i);
      if (b.color === 0xff4fa8 || g.player.dead) continue;
      const d = Math.hypot(b.x - g.px, b.z - g.pz);
      if (d < bd) { bd = d; best = b; }
    }
    const el = this.arrow;
    if (!best || bd < 9) { el.classList.remove('on'); return; }
    const W = window.innerWidth, H = window.innerHeight;
    const v = this.v3.set(best.x, 0, best.z).project(g.renderer.camera);
    let sx = (v.x * 0.5 + 0.5) * W, sy = (-v.y * 0.5 + 0.5) * H;
    const cx = W / 2, cy = H / 2;
    const dx = sx - cx, dy = sy - cy;
    const mx = W / 2 - 46, my = H / 2 - 70;
    if (Math.abs(dx) < mx && Math.abs(dy) < my) { el.classList.remove('on'); return; }
    const k = Math.min(mx / Math.abs(dx || 1e-6), my / Math.abs(dy || 1e-6));
    sx = cx + dx * k; sy = cy + dy * k;
    el.classList.add('on');
    el.style.transform = `translate(${sx | 0}px,${sy | 0}px)`;
    (el.firstChild as HTMLElement).style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
    (el.lastChild as HTMLElement).textContent = `${Math.round(bd)}m`;
  }

  setWasted(on: boolean): void {
    this.wasted.classList.toggle('on', on);
  }
}
