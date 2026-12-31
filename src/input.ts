import { clamp } from './util';

export type Act = 'jump' | 'enter' | 'reload' | 'next' | 'prev' | 'cam' | 'radio' | 'pause' | 'map' | 'horn' | 'job' | 'ok' | 'up' | 'down' | 'left' | 'right' | 'mute';
const KEYS: Record<string, Act> = { Space: 'jump', KeyF: 'enter', KeyE: 'enter', Enter: 'ok', KeyR: 'reload', KeyQ: 'prev', KeyV: 'cam', KeyX: 'radio', Escape: 'pause', KeyP: 'pause', KeyM: 'map', Tab: 'map', KeyH: 'horn', KeyT: 'job', ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', KeyN: 'mute' };

interface Btn { id: string; label: string; x: number; y: number; r: number; car?: boolean; foot?: boolean }
/** touch buttons in css px from the bottom right corner */
export const BTNS: Btn[] = [
  { id: 'fire', label: 'FIRE', x: 70, y: 86, r: 40, foot: true }, { id: 'jump', label: 'JUMP', x: 158, y: 52, r: 28, foot: true }, { id: 'aim', label: 'AIM', x: 62, y: 178, r: 28, foot: true }, { id: 'next', label: 'GUN', x: 148, y: 132, r: 24, foot: true },
  { id: 'gas', label: 'GAS', x: 70, y: 92, r: 42, car: true }, { id: 'rev', label: 'BRAKE', x: 164, y: 58, r: 32, car: true }, { id: 'hand', label: 'DRIFT', x: 60, y: 186, r: 28, car: true }, { id: 'nitro', label: 'NOS', x: 148, y: 142, r: 25, car: true },
  { id: 'enter', label: 'CAR', x: 228, y: 48, r: 26 }, { id: 'job', label: 'START', x: 228, y: 118, r: 26 }, { id: 'pause', label: 'II', x: 34, y: -30, r: 20 },
];

/** keyboard + mouse, gamepad and touch folded into one state */
export class Input {
  mx = 0; my = 0;
  lookX = 0; lookY = 0;
  fire = false; aim = false; sprint = false; hand = false; nitro = false;
  slot = -1; wheel = 0;
  touch = false; pad = false;
  locked = false;
  inCar = false;
  /** a challenge, shift or workshop is in reach */
  canJob = false;
  /** last pointer position in css px, for menus */
  px = -1; py = -1; click = false;
  sens = 1;
  stick: { id: number; x: number; y: number; dx: number; dy: number } | null = null;
  held = new Map<number, string>();
  private look: { id: number; x: number; y: number } | null = null;
  private down = new Set<string>();
  private hits = new Set<Act>();
  private mb = 0;
  private gp: boolean[] = [];
  onGesture: () => void = () => {};
  /** true while the game, not a menu, should own the mouse */
  capture: () => boolean = () => false;
  /** the browser said no to a locked mouse: steer with the free cursor instead */
  private refused = false;
  private retry = 0;

  constructor(private el: HTMLElement) {
    addEventListener('keydown', (e) => {
      if (e.repeat) return;
      this.down.add(e.code);
      this.pad = false;
      const a = KEYS[e.code];
      if (a) this.hits.add(a);
      if (e.code === 'KeyW') this.hits.add('up');
      if (e.code === 'KeyS') this.hits.add('down');
      if (e.code === 'Space') this.hits.add('ok');
      if (/^Digit[1-7]$/.test(e.code)) this.slot = +e.code[5] - 1;
      if (['Tab', 'Space', 'ArrowUp', 'ArrowDown'].includes(e.code)) e.preventDefault();
      this.onGesture();
      if (e.code !== 'Escape' && this.capture()) this.lock();
    });
    addEventListener('keyup', (e) => this.down.delete(e.code));
    addEventListener('blur', () => { this.down.clear(); this.mb = 0; });
    el.addEventListener('contextmenu', (e) => e.preventDefault());
    addEventListener('mousedown', (e) => {
      if (this.touch) return;
      this.pad = false;
      // ask inside the click itself, some browsers refuse later; the click that takes the mouse does not shoot
      if (this.capture() && !this.locked) { this.lock(); if (!this.refused) { this.onGesture(); return; } }
      this.mb |= 1 << e.button; this.px = e.clientX; this.py = e.clientY; if (e.button === 0) this.click = true; this.onGesture();
    });
    addEventListener('mouseup', (e) => { this.mb &= ~(1 << e.button); });
    addEventListener('mousemove', (e) => {
      if (this.locked) { if (Math.abs(e.movementX) < 400 && Math.abs(e.movementY) < 400) { this.lookX += e.movementX; this.lookY += e.movementY; } }
      else { this.px = e.clientX; this.py = e.clientY; if (this.capture()) { this.lookX += e.movementX; this.lookY += e.movementY; } }
    });
    document.documentElement.addEventListener('mouseleave', () => { this.px = this.py = -1; });
    addEventListener('wheel', (e) => { this.wheel += Math.sign(e.deltaY); }, { passive: true });
    document.addEventListener('pointerlockchange', () => { const was = this.locked; this.locked = document.pointerLockElement === el; if (this.locked) this.refused = false; if (was && !this.locked) this.hits.add('pause'); });
    // older Safari reports a refusal only through this event
    document.addEventListener('pointerlockerror', () => { this.refused = true; });
    el.addEventListener('touchstart', (e) => {
      e.preventDefault();
      this.touch = true;
      this.onGesture();
      for (const t of Array.from(e.changedTouches)) {
        this.px = t.clientX; this.py = t.clientY; this.click = true;
        const b = this.at(t.clientX, t.clientY);
        if (b) { this.held.set(t.identifier, b.id); if (b.id === 'jump') this.hits.add('jump'); if (b.id === 'enter') this.hits.add('enter'); if (b.id === 'next') this.hits.add('next'); if (b.id === 'job') this.hits.add('job'); if (b.id === 'pause') this.hits.add('pause'); }
        else if (t.clientX < innerWidth * 0.42 && !this.stick) this.stick = { id: t.identifier, x: t.clientX, y: t.clientY, dx: 0, dy: 0 };
        else if (!this.look) this.look = { id: t.identifier, x: t.clientX, y: t.clientY };
      }
    }, { passive: false });
    el.addEventListener('touchmove', (e) => {
      e.preventDefault();
      for (const t of Array.from(e.changedTouches)) {
        if (this.stick?.id === t.identifier) { const k = 52, dx = t.clientX - this.stick.x, dy = t.clientY - this.stick.y, d = Math.max(k, Math.hypot(dx, dy)); this.stick.dx = dx / d; this.stick.dy = dy / d; }
        else if (this.look?.id === t.identifier) { this.lookX += (t.clientX - this.look.x) * 2.4; this.lookY += (t.clientY - this.look.y) * 2; this.look.x = t.clientX; this.look.y = t.clientY; }
      }
    }, { passive: false });
    const end = (e: TouchEvent): void => { for (const t of Array.from(e.changedTouches)) { this.held.delete(t.identifier); if (this.stick?.id === t.identifier) this.stick = null; if (this.look?.id === t.identifier) this.look = null; } };
    el.addEventListener('touchend', end);
    el.addEventListener('touchcancel', end);
  }
  at(x: number, y: number): Btn | undefined {
    return BTNS.find((b) => (b.id !== 'job' || this.canJob) && (b.car === undefined && b.foot === undefined ? true : this.inCar ? b.car : b.foot) && Math.hypot(x - (innerWidth - b.x), y - (b.y < 0 ? -b.y : innerHeight - b.y)) < b.r * 1.15);
  }
  lock(): void {
    if (this.touch || this.locked) return;
    const no = (): void => {
      this.refused = true;
      // browsers also refuse for about a second after Escape, so ask once more
      clearTimeout(this.retry);
      this.retry = window.setTimeout(() => { if (this.capture() && !this.locked) try { (this.el.requestPointerLock() as unknown as Promise<void> | undefined)?.catch?.(() => {}); } catch { /* still refused */ } }, 1400);
    };
    try { (this.el.requestPointerLock() as unknown as Promise<void> | undefined)?.catch?.(no); } catch { no(); }
  }
  unlock(): void { if (this.locked) { this.locked = false; document.exitPointerLock(); } }
  hit(a: Act): boolean { const h = this.hits.has(a); this.hits.delete(a); return h; }
  clear(): void { this.hits.clear(); this.click = false; this.slot = -1; this.wheel = 0; this.lookX = this.lookY = 0; }

  poll(dt: number): void {
    const own = this.capture() && !this.touch;
    document.documentElement.style.cursor = own ? 'none' : '';
    // a free cursor runs out of window, so keep turning while it rests against a side
    if (own && this.refused && !this.locked && this.px >= 0) { const e = innerWidth * 0.06, s = this.px < e ? this.px / e - 1 : this.px > innerWidth - e ? 1 - (innerWidth - this.px) / e : 0; this.lookX += s * 1100 * dt; }
    const d = this.down, k = (a: string, b?: string): number => (d.has(a) || (b && d.has(b)) ? 1 : 0), t = new Set(this.held.values());
    this.mx = k('KeyD', this.inCar ? 'ArrowRight' : undefined) - k('KeyA', this.inCar ? 'ArrowLeft' : undefined);
    this.my = k('KeyW', this.inCar ? 'ArrowUp' : undefined) - k('KeyS', this.inCar ? 'ArrowDown' : undefined);
    this.sprint = !!k('ShiftLeft', 'ShiftRight');
    this.nitro = this.sprint;
    this.hand = !!k('Space');
    this.fire = !!(this.mb & 1) || !!k('ControlLeft');
    this.aim = !!(this.mb & 2);
    if (this.stick) { this.mx = this.stick.dx; this.my = -this.stick.dy; this.sprint = Math.hypot(this.mx, this.my) > 0.92; }
    if (this.touch) {
      this.fire = t.has('fire'); this.aim = t.has('aim') || t.has('fire'); this.hand = t.has('hand'); this.nitro = t.has('nitro');
      if (this.inCar) this.my = (t.has('gas') ? 1 : 0) - (t.has('rev') ? 1 : 0);
    }
    const p = navigator.getGamepads?.().find((g) => g && g.connected);
    if (p) {
      const ax = (i: number): number => { const v = p.axes[i] ?? 0; return Math.abs(v) < 0.16 ? 0 : (v - Math.sign(v) * 0.16) / 0.84; }, B = p.buttons.map((b) => b.pressed), v = (i: number): number => p.buttons[i]?.value ?? 0;
      if (B.some(Boolean) || Math.abs(ax(0)) + Math.abs(ax(1)) + Math.abs(ax(2)) + Math.abs(ax(3)) > 0.3) { this.pad = true; this.touch = false; }
      if (this.pad) {
        this.mx = ax(0); this.my = this.inCar ? v(7) - v(6) : -ax(1);
        const c = (q: number): number => q * Math.abs(q);
        this.lookX += c(ax(2)) * 1500 * dt; this.lookY += c(ax(3)) * 1000 * dt;
        this.fire = this.inCar ? !!B[5] : v(7) > 0.35; this.aim = !this.inCar && v(6) > 0.3; this.sprint = !!B[0]; this.nitro = !!B[0]; this.hand = !!B[1] && this.inCar;
        const e = (i: number, ...a: Act[]): void => { if (B[i] && !this.gp[i]) { a.forEach((q) => this.hits.add(q)); this.onGesture(); } };
        e(2, 'jump', 'reload'); e(3, 'enter'); e(0, 'ok'); e(4, 'prev'); e(5, 'next'); e(9, 'pause'); e(8, 'map'); e(12, 'up'); e(13, 'down'); e(14, 'left', 'radio'); e(15, 'right', 'job'); e(11, 'horn'); e(10, 'cam');
      }
      this.gp = B;
    }
    this.mx = clamp(this.mx, -1, 1); this.my = clamp(this.my, -1, 1);
  }
  key(c: string): boolean { return this.down.has(c); }
}
