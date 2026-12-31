/**
 * Radial weapon wheel. Hold Q/Tab (desktop) or hold the SWAP button (touch) to open it, move the
 * mouse / drag the finger toward a slot and release to pick. A quick tap still cycles weapons.
 * Digit keys 1-4 select directly. Time slows to a crawl while it is open.
 */
export interface WheelItem {
  name: string;
  ammo: number;
}

const HOLD_MS = 220;
// slot index (weapon id) -> direction on the wheel: fists left, pistol up, smg right, rocket down
const DIRS: [number, number][] = [[-1, 0], [0, -1], [1, 0], [0, 1]];

type Rect = [number, number, number, number, string];
const ICONS: Rect[][] = [
  // fists
  [[4, 4, 9, 6, '#f1c9a5'], [13, 5, 3, 4, '#f1c9a5'], [3, 6, 2, 3, '#d9a07a'], [5, 10, 7, 2, '#d9a07a']],
  // pistol
  [[3, 3, 14, 3, '#c8ccd8'], [3, 6, 5, 6, '#8a8fa0'], [5, 6, 3, 1, '#2a2a34'], [15, 3, 2, 1, '#e8eaf2']],
  // smg
  [[2, 4, 17, 3, '#c8ccd8'], [6, 7, 3, 6, '#8a8fa0'], [12, 7, 2, 4, '#6a6e80'], [18, 5, 3, 1, '#e8eaf2'], [1, 5, 2, 4, '#7a4a2a']],
  // rocket launcher
  [[1, 3, 19, 4, '#6a8a4a'], [0, 2, 3, 6, '#8aaa5a'], [8, 7, 3, 5, '#5a7a3a'], [19, 4, 3, 2, '#e0303a'], [2, 8, 2, 2, '#2a2a34']],
];

export class WeaponWheel {
  open = false;
  private root = document.createElement('div');
  private slots: HTMLDivElement[] = [];
  private labels: HTMLSpanElement[] = [];
  private sel = 1;
  private current = 1;
  private t0 = 0;
  private active = false; // a hold gesture is in progress
  private ox = 0;
  private oy = 0;
  private vx = 0;
  private vy = 0;
  private src: 'key' | 'touch' | '' = '';

  constructor(
    private info: () => WheelItem[],
    private getCurrent: () => number,
    private pick: (i: number) => void,
    private cycle: () => void,
  ) {
    this.root.id = 'wheel';
    const hub = document.createElement('div');
    hub.className = 'hub';
    this.root.appendChild(hub);
    for (let i = 0; i < 4; i++) {
      const s = document.createElement('div');
      s.className = 'slot';
      s.style.setProperty('--dx', String(DIRS[i][0]));
      s.style.setProperty('--dy', String(DIRS[i][1]));
      const c = document.createElement('canvas');
      c.width = 24;
      c.height = 14;
      const g = c.getContext('2d')!;
      for (const [x, y, w, h, col] of ICONS[i]) {
        g.fillStyle = col;
        g.fillRect(x, y, w, h);
      }
      s.appendChild(c);
      const l = document.createElement('span');
      s.appendChild(l);
      this.labels.push(l);
      this.root.appendChild(s);
      this.slots.push(s);
    }
    document.getElementById('hud')?.appendChild(this.root) ?? document.body.appendChild(this.root);

    window.addEventListener('keydown', (e) => {
      if (e.code === 'KeyQ' || e.code === 'Tab') {
        e.preventDefault();
        if (!e.repeat && !this.active) this.begin('key', 0, 0);
      } else if (e.code >= 'Digit1' && e.code <= 'Digit4') {
        const i = Number(e.code.slice(5)) - 1;
        if (this.info()[i] && this.info()[i].ammo > 0) this.pick(i);
      }
    });
    window.addEventListener('keyup', (e) => {
      if ((e.code === 'KeyQ' || e.code === 'Tab') && this.src === 'key') this.end();
    });
    window.addEventListener('mousemove', (e) => {
      if (this.src !== 'key') return;
      this.vx += e.movementX;
      this.vy += e.movementY;
      const l = Math.hypot(this.vx, this.vy);
      if (l > 90) {
        this.vx *= 90 / l;
        this.vy *= 90 / l;
      }
      this.aim();
    });
    window.addEventListener('blur', () => this.cancel());

    const btn = document.getElementById('btn-swap');
    if (btn) {
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        btn.setPointerCapture(e.pointerId);
        btn.classList.add('down');
        this.begin('touch', e.clientX, e.clientY);
      });
      btn.addEventListener('pointermove', (e) => {
        if (this.src !== 'touch') return;
        this.vx = e.clientX - this.ox;
        this.vy = e.clientY - this.oy;
        this.aim();
      });
      const up = (e: PointerEvent): void => {
        e.preventDefault();
        btn.classList.remove('down');
        if (this.src === 'touch') this.end();
      };
      btn.addEventListener('pointerup', up);
      btn.addEventListener('pointercancel', (e) => {
        btn.classList.remove('down');
        if (this.src === 'touch') this.cancel();
        e.preventDefault();
      });
    }
  }

  private begin(src: 'key' | 'touch', x: number, y: number): void {
    this.active = true;
    this.src = src;
    this.t0 = performance.now();
    this.ox = x;
    this.oy = y;
    this.vx = 0;
    this.vy = 0;
    this.current = this.getCurrent();
    this.sel = this.current;
    // open after the hold threshold (checked in update) so a quick tap stays a cycle
  }

  /** call every frame with real time */
  update(): void {
    if (this.active && !this.open && performance.now() - this.t0 > HOLD_MS) {
      this.open = true;
      this.refresh();
      this.root.classList.add('on');
    }
  }

  private aim(): void {
    if (!this.open) return;
    const l = Math.hypot(this.vx, this.vy);
    if (l < 14) return;
    let best = this.sel;
    let bd = -2;
    for (let i = 0; i < 4; i++) {
      const d = (DIRS[i][0] * this.vx + DIRS[i][1] * this.vy) / l;
      if (d > bd) {
        bd = d;
        best = i;
      }
    }
    if (best !== this.sel) {
      this.sel = best;
      this.refresh();
    }
  }

  private refresh(): void {
    const it = this.info();
    for (let i = 0; i < 4; i++) {
      const s = this.slots[i];
      const a = it[i].ammo;
      s.classList.toggle('sel', i === this.sel);
      s.classList.toggle('cur', i === this.current);
      s.classList.toggle('empty', a <= 0);
      this.labels[i].textContent = it[i].name + (i === 0 ? '' : ' ' + (a === Infinity ? '∞' : a));
    }
  }

  private end(): void {
    const wasOpen = this.open;
    this.close();
    if (!wasOpen) this.cycle();
    else if (this.sel !== this.current && this.info()[this.sel].ammo > 0) this.pick(this.sel);
  }

  private cancel(): void {
    this.close();
  }

  private close(): void {
    this.open = false;
    this.active = false;
    this.src = '';
    this.root.classList.remove('on');
  }
}
