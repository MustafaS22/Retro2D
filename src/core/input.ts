import { clamp } from '../util/math';

/** Merged keyboard + touch control state, polled once per simulation step. */
export class Input {
  /** movement in screen space, x right / y up, [-1,1] */
  moveX = 0;
  moveY = 0;
  gas = 0;
  brakeBtn = 0;
  fire = false;
  handbrake = false;
  /** accumulated multiplicative zoom request (pinch / wheel) */
  pinch = 1;
  private enterEdge = false;
  private swapEdge = false;
  private zoomEdge = false;
  private skipEdge = false;
  private keys = new Set<string>();
  stickX = 0;
  stickY = 0;
  touchFire = false;
  touchGas = false;
  touchBrake = false;
  mouseFire = false;

  constructor() {
    window.addEventListener('keydown', (e) => {
      if (e.repeat) {
        this.maybePrevent(e);
        return;
      }
      this.keys.add(e.code);
      switch (e.code) {
        case 'KeyE':
        case 'Enter':
          this.enterEdge = true;
          break;
        case 'KeyQ':
        case 'Tab':
          this.swapEdge = true;
          break;
        case 'KeyZ':
        case 'KeyC':
          this.zoomEdge = true;
          break;
        case 'KeyN':
          this.skipEdge = true;
          break;
        default:
          break;
      }
      this.maybePrevent(e);
    });
    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });
    window.addEventListener('blur', () => {
      this.keys.clear();
      this.mouseFire = false;
    });
    window.addEventListener(
      'wheel',
      (e) => {
        this.pinch *= e.deltaY > 0 ? 1.1 : 1 / 1.1;
        e.preventDefault();
      },
      { passive: false },
    );
    const canvasHost = document.getElementById('game')!;
    canvasHost.addEventListener('mousedown', (e) => {
      if (e.button === 0) this.mouseFire = true;
    });
    window.addEventListener('mouseup', () => (this.mouseFire = false));
  }

  private maybePrevent(e: KeyboardEvent): void {
    if (e.code === 'Space' || e.code === 'Tab' || e.code.startsWith('Arrow')) e.preventDefault();
  }

  triggerEnter(): void {
    this.enterEdge = true;
  }
  triggerSwap(): void {
    this.swapEdge = true;
  }
  triggerZoom(): void {
    this.zoomEdge = true;
  }
  takeEnter(): boolean {
    const v = this.enterEdge;
    this.enterEdge = false;
    return v;
  }
  takeSwap(): boolean {
    const v = this.swapEdge;
    this.swapEdge = false;
    return v;
  }
  takeZoom(): boolean {
    const v = this.zoomEdge;
    this.zoomEdge = false;
    return v;
  }
  takeSkip(): boolean {
    const v = this.skipEdge;
    this.skipEdge = false;
    return v;
  }
  takePinch(): number {
    const v = this.pinch;
    this.pinch = 1;
    return v;
  }

  poll(): void {
    const k = this.keys;
    let x = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    let y = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
    if (x !== 0 && y !== 0) {
      x *= 0.7071;
      y *= 0.7071;
    }
    if (this.stickX !== 0 || this.stickY !== 0) {
      x = this.stickX;
      y = this.stickY;
    }
    this.moveX = clamp(x, -1, 1);
    this.moveY = clamp(y, -1, 1);
    this.gas = this.touchGas ? 1 : 0;
    this.brakeBtn = this.touchBrake || k.has('ShiftLeft') || k.has('ShiftRight') ? 1 : 0;
    this.handbrake = k.has('Space');
    this.fire = this.touchFire || this.mouseFire || k.has('KeyJ') || k.has('KeyF') || k.has('ControlLeft');
  }
}

/** DOM touch layer: floating thumbstick, action buttons, pinch zoom, scroll/zoom suppression. */
export class TouchControls {
  private base = document.getElementById('stick-base')!;
  private knob = document.getElementById('stick-knob')!;
  private zone = document.getElementById('stick-zone')!;
  private pinchZone = document.getElementById('pinch-zone')!;
  private stickId = -1;
  private ox = 0;
  private oy = 0;
  private readonly R = 54;
  private pts = new Map<number, { x: number; y: number }>();
  private lastDist = 0;

  constructor(private input: Input) {
    const coarse = 'ontouchstart' in window || navigator.maxTouchPoints > 0 || matchMedia('(pointer:coarse)').matches;
    if (coarse) document.body.classList.add('touch');
    window.addEventListener(
      'pointerdown',
      (e) => {
        if (e.pointerType === 'touch') document.body.classList.add('touch');
      },
      { passive: true },
    );
    this.resetBase();
    window.addEventListener('resize', () => this.stickId < 0 && this.resetBase());

    // suppress scrolling, rubber-banding, long-press menus and double-tap zoom
    const stop = (e: Event): void => e.preventDefault();
    document.addEventListener('touchmove', stop, { passive: false });
    document.addEventListener('touchstart', (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
    document.addEventListener('gesturestart', stop);
    document.addEventListener('gesturechange', stop);
    document.addEventListener('contextmenu', stop);
    document.addEventListener('dblclick', stop);

    this.zone.addEventListener('pointerdown', (e) => this.stickDown(e));
    this.zone.addEventListener('pointermove', (e) => this.stickMove(e));
    this.zone.addEventListener('pointerup', (e) => this.stickUp(e));
    this.zone.addEventListener('pointercancel', (e) => this.stickUp(e));

    this.pinchZone.addEventListener('pointerdown', (e) => this.pinchDown(e));
    this.pinchZone.addEventListener('pointermove', (e) => this.pinchMove(e));
    this.pinchZone.addEventListener('pointerup', (e) => this.pinchUp(e));
    this.pinchZone.addEventListener('pointercancel', (e) => this.pinchUp(e));

    this.hold('btn-fire', (v) => (input.touchFire = v));
    this.hold('btn-gas', (v) => (input.touchGas = v));
    this.hold('btn-brake', (v) => (input.touchBrake = v));
    this.tap('btn-enter', () => input.triggerEnter());
    this.tap('btn-swap', () => input.triggerSwap());
    this.tap('btn-zoom', () => input.triggerZoom());
  }

  private hold(id: string, set: (v: boolean) => void): void {
    const el = document.getElementById(id)!;
    const down = (e: PointerEvent): void => {
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      el.classList.add('down');
      set(true);
    };
    const up = (e: PointerEvent): void => {
      e.preventDefault();
      el.classList.remove('down');
      set(false);
    };
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('lostpointercapture', up);
  }

  private tap(id: string, fn: () => void): void {
    const el = document.getElementById(id)!;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      el.classList.add('down');
      fn();
    });
    const up = (): void => el.classList.remove('down');
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('pointerleave', up);
  }

  private resetBase(): void {
    const h = window.innerHeight;
    this.setBase(96, h - Math.max(110, h * 0.18));
    this.base.classList.remove('active');
    this.knob.style.transform = 'translate(0px,0px)';
  }

  private setBase(x: number, y: number): void {
    this.base.style.left = `${x}px`;
    this.base.style.top = `${y}px`;
    this.base.style.bottom = 'auto';
    this.base.style.transform = 'none';
  }

  private stickDown(e: PointerEvent): void {
    if (this.stickId >= 0) return;
    e.preventDefault();
    this.stickId = e.pointerId;
    this.zone.setPointerCapture(e.pointerId);
    this.ox = e.clientX;
    this.oy = e.clientY;
    this.setBase(this.ox, this.oy);
    this.base.classList.add('active');
    this.stickMove(e);
  }

  private stickMove(e: PointerEvent): void {
    if (e.pointerId !== this.stickId) return;
    e.preventDefault();
    let dx = e.clientX - this.ox;
    let dy = e.clientY - this.oy;
    const d = Math.hypot(dx, dy);
    if (d > this.R) {
      dx = (dx / d) * this.R;
      dy = (dy / d) * this.R;
    }
    this.knob.style.transform = `translate(${dx}px,${dy}px)`;
    let nx = dx / this.R;
    let ny = -dy / this.R;
    const m = Math.hypot(nx, ny);
    if (m < 0.14) {
      nx = 0;
      ny = 0;
    } else {
      const k = (m - 0.14) / (1 - 0.14) / m;
      nx *= k;
      ny *= k;
    }
    this.input.stickX = nx;
    this.input.stickY = ny;
  }

  private stickUp(e: PointerEvent): void {
    if (e.pointerId !== this.stickId) return;
    this.stickId = -1;
    this.input.stickX = 0;
    this.input.stickY = 0;
    this.resetBase();
  }

  private pinchDown(e: PointerEvent): void {
    this.pinchZone.setPointerCapture(e.pointerId);
    this.pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
    this.lastDist = 0;
  }

  private pinchMove(e: PointerEvent): void {
    const p = this.pts.get(e.pointerId);
    if (!p) return;
    p.x = e.clientX;
    p.y = e.clientY;
    if (this.pts.size === 2) {
      const it = this.pts.values();
      const a = it.next().value!;
      const b = it.next().value!;
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (this.lastDist > 0 && d > 0) this.input.pinch *= this.lastDist / d;
      this.lastDist = d;
    }
  }

  private pinchUp(e: PointerEvent): void {
    this.pts.delete(e.pointerId);
    this.lastDist = 0;
  }
}
