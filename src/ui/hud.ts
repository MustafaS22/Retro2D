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
  private last = { clock: '', stars: -1, cash: -1, weapon: '', hp: -1, car: -2, obj: '', search: false, driving: false };
  private toastT = 0;
  private hintT = 14;

  constructor() {
    for (let i = 0; i < 5; i++) {
      const b = document.createElement('b');
      b.textContent = '★';
      this.stars.appendChild(b);
    }
    if (!document.body.classList.contains('touch')) {
      this.hint.textContent = 'WASD move/drive · E enter/exit · SPACE handbrake · J/click fire · Q weapon · Z/wheel zoom';
    }
  }

  toast(msg: string, secs = 2.4): void {
    this.toastEl.textContent = msg;
    this.toastEl.classList.add('on');
    this.toastT = secs;
  }

  update(g: Game, dt: number): void {
    const l = this.last;
    const clock = g.dayNight.clock();
    if (clock !== l.clock) {
      l.clock = clock;
      this.clock.textContent = clock;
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
    const w = g.player.weaponLabel();
    if (w !== l.weapon) {
      l.weapon = w;
      this.weapon.textContent = w;
    }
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
    const obj = g.missions.objectiveText();
    if (obj !== l.obj) {
      l.obj = obj;
      this.objective.innerHTML = obj;
      this.objective.classList.toggle('on', obj !== '');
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

  setWasted(on: boolean): void {
    this.wasted.classList.toggle('on', on);
  }
}
