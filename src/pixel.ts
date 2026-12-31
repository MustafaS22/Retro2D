import { clamp } from './util';

type Glyph = number[];
const trim = (c: Glyph): Glyph => { while (c.length > 1 && c[c.length - 1] === 0) c.pop(); while (c.length > 1 && c[0] === 0) c.shift(); return c; };
/** 5x7 column font, ASCII 32..90, least significant bit at the top */
const BODY: Glyph[] = '0000000000 00005F0000 0007000700 147F147F14 242A7F2A12 2313086462 3649562050 0008070300 001C224100 0041221C00 2A1C7F1C2A 08083E0808 0080703000 0808080808 0000606000 2010080402 3E5149453E 00427F4000 7249494946 2141494D33 1814127F10 2745454539 3C4A494931 4121110907 3649494936 464949291E 0000140000 0040340000 0008142241 1414141414 0041221408 0201590906 3E415D594E 7C1211127C 7F49494936 3E41414122 7F4141413E 7F49494941 7F09090901 3E41415173 7F0808087F 00417F4100 2040413F01 7F08142241 7F40404040 7F021C027F 7F0408107F 3E4141413E 7F09090906 3E4151215E 7F09192946 2649494932 03017F0103 3F4040403F 1F2040201F 3F4038403F 6314081463 0304780403 6159494D43'
  .split(' ').map((g) => trim([0, 2, 4, 6, 8].map((i) => parseInt(g.slice(i, i + 2), 16))));
/** 3x5 label font, five octal rows per glyph */
const TINY: Glyph[] = '00000 22202 55000 57575 36736 51245 25256 22000 12221 42224 05250 02720 00024 00700 00002 11244 75557 26227 71747 71717 55711 74717 74757 71122 75757 75717 02020 02024 12421 07070 42124 71202 75747 25755 65656 34443 65556 74647 74644 34553 55755 72227 11157 55655 44447 57755 65555 25552 65644 25573 65655 34216 72222 55557 55552 55775 55255 55222 71247'
  .split(' ').map((g) => trim([4, 2, 1].map((b) => [...g].reduce((s, r, y) => s | (+r & b ? 1 << y : 0), 0))));
BODY[0] = [0, 0, 0]; TINY[0] = [0, 0];
// M, N and W need more than three columns
TINY[45] = [31, 2, 4, 2, 31]; TINY[46] = [31, 2, 4, 31]; TINY[55] = [31, 8, 4, 8, 31];
export const C = { ink: '#08060f', panel: '#100c1c', white: '#ffffff', dim: '#bdbacb', mute: '#6d6685', pink: '#ff64ad', cyan: '#4fe6dc', gold: '#ffe04a', red: '#e8483a', green: '#7cc650', blue: '#7ab4f0', plum: '#34125c' };
export type Font = 'body' | 'tiny' | 'big';

const ICONS: Record<string, string> = {
  gun: '.......|######.|#######|.##.#..|.##....|.##....|.......',
  spray: '..##...|.####..|..##.#.|.####.#|.####..|.####..|.####..',
  home: '...#...|..###..|.#####.|#######|.##.##.|.##.##.|.......',
  car: '.......|..###..|.#...#.|#######|#######|.#...#.|.......',
  flag: '#......|####...|######.|####...|#......|#......|#......',
  skull: '.#####.|#######|#..#..#|#######|.##.##.|.#####.|.#.#.#.',
  goal: '...#...|..###..|.#####.|#######|.#####.|..###..|...#...',
  star: '....#....|....#....|...###...|#########|.#######.|..#####..|..#####..|.##...##.|.#.....#.',
};

/** a low-res 2D canvas and everything the interface is drawn with */
export class Pen {
  readonly el = document.createElement('canvas');
  readonly c = this.el.getContext('2d')!;
  private cache = new Map<string, HTMLCanvasElement>();
  W = 320;
  H = 180;

  rect(x: number, y: number, w: number, h: number, col: string): void { this.c.fillStyle = col; this.c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  /** a slab leaning right by `lean` pixels at the top */
  slab(x: number, y: number, w: number, h: number, col: string, lean = Math.round(h / 3)): void { for (let j = 0; j < h; j++) this.rect(x + Math.round(lean * (1 - j / Math.max(1, h - 1))), y + j, w, 1, col); }
  disc(x: number, y: number, r: number, col: string): void { for (let i = -r; i <= r; i++) { const w = Math.round(Math.sqrt(r * r - i * i)); this.rect(x - w, y + i, w * 2, 1, col); } }
  ring(x: number, y: number, r: number, col: string): void { const n = Math.ceil(r * 5); for (let i = 0; i < n; i++) this.rect(x + Math.cos((i / n) * 6.283) * r, y + Math.sin((i / n) * 6.283) * r, 1, 1, col); }
  /** part of a thick ring; a0 to a1 run clockwise from the top in turns, filled up to f */
  arc(x: number, y: number, r0: number, r1: number, a0: number, a1: number, f: number, col: string, back: string): void {
    const key = `a${r0},${r1},${a0},${a1},${Math.round(f * 60)},${col}`;
    let t = this.cache.get(key);
    if (!t) {
      const s = r1 * 2 + 1, c = (t = this.sheet(s, s)).getContext('2d')!;
      for (let j = -r1; j <= r1; j++) for (let i = -r1; i <= r1; i++) {
        const d = Math.hypot(i, j);
        if (d < r0 || d > r1 + 0.3) continue;
        const a = Math.atan2(i, -j) / 6.28319, q = ((a < Math.min(a0, a1) - 1e-6 ? a + 1 : a) - a0) / (a1 - a0);
        if (q < 0 || q > 1) continue;
        c.fillStyle = q <= f ? col : back;
        c.fillRect(i + r1, j + r1, 1, 1);
      }
      this.keep(key, t);
    }
    this.c.drawImage(t, Math.round(x) - r1, Math.round(y) - r1);
  }
  bar(x: number, y: number, w: number, h: number, f: number, col: string): void { this.rect(x - 1, y - 1, w + 2, h + 2, C.ink); this.rect(x, y, w, h, '#352d4a'); this.rect(x, y, w * clamp(f, 0, 1), h, col); }
  /** dark card with a coloured edge on top */
  panel(x: number, y: number, w: number, h: number, edge = C.pink, fill = '#100c1ce8'): void { this.rect(x - 1, y - 1, w + 2, h + 2, C.ink); this.rect(x, y, w, h, fill); this.rect(x, y, w, 2, edge); }
  icon(n: string, x: number, y: number, col: string, outline = true): void {
    const key = 'i' + n + col + outline;
    let t = this.cache.get(key);
    if (!t) {
      const R = ICONS[n].split('|'), c = (t = this.sheet(R[0].length + 2, R.length + 2)).getContext('2d')!;
      const put = (ox: number, oy: number): void => R.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === '#') c.fillRect(i + ox, j + oy, 1, 1); });
      c.fillStyle = C.ink;
      if (outline) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) put(a, b);
      c.fillStyle = col;
      put(1, 1);
      this.keep(key, t);
    }
    this.c.drawImage(t, Math.round(x) - (t.width >> 1), Math.round(y) - (t.height >> 1));
  }

  // text --------------------------------------------------------------------
  private sheet(w: number, h: number): HTMLCanvasElement { const t = document.createElement('canvas'); t.width = Math.max(1, w); t.height = Math.max(1, h); return t; }
  private keep(k: string, t: HTMLCanvasElement): void { if (this.cache.size > 700) this.cache.clear(); this.cache.set(k, t); }
  width(s: string, sc = 1, font: Font = 'body'): number { const G = font === 'tiny' ? TINY : BODY, gap = font === 'big' ? 1.5 : 1; let w = 0; for (const ch of s.toUpperCase()) w += ((G[ch.charCodeAt(0) - 32] ?? G[31]).length + gap) * sc; return Math.ceil(w - gap * sc); }
  private glyphs(s: string, sc: number, font: Font, col: string, low: string, ink: boolean): HTMLCanvasElement {
    const key = `${font}${sc}${col}${low}${ink}${s}`;
    let t = this.cache.get(key);
    if (t) return t;
    const big = font === 'big', G = font === 'tiny' ? TINY : BODY, rows = font === 'tiny' ? 5 : 8, lean = big ? sc * 2 : 0, gap = big ? 1.5 : 1;
    t = this.sheet(this.width(s, sc, font) + 3 + lean + (big ? sc * 2 : 0), rows * sc + 3 + (big ? sc : 0));
    const c = t.getContext('2d')!;
    const put = (ox: number, oy: number, pick: (y: number) => string): void => {
      let x = ox;
      for (const ch of s) {
        const g = G[ch.charCodeAt(0) - 32] ?? G[31];
        g.forEach((b, i) => { for (let y = 0; y < rows; y++) if ((b >> y) & 1) for (let q = 0; q < sc; q++) { c.fillStyle = pick(y); c.fillRect(Math.round(x + i * sc + (big ? ((7 * sc - y * sc - q) * 2) / 7 : 0)), oy + y * sc + q, sc + (big ? 1 : 0), 1); } });
        x += (g.length + gap) * sc;
      }
    };
    if (ink) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) put(a, b, () => C.ink);
    if (big && ink) for (let o = 1; o <= sc; o++) put(1 + o, 2 + o, () => C.ink);
    put(1, 1, (y) => (y < 3 ? col : low));
    this.keep(key, t);
    return t;
  }
  private stamp(s: string, x: number, y: number, al: number, sc: number, font: Font, col: string, low: string, ink: boolean): void { s = s.toUpperCase(); this.c.drawImage(this.glyphs(s, sc, font, col, low, ink), Math.round(x - this.width(s, sc, font) * al) - 1, Math.round(y) - 1); }
  /** outlined text for use over the world; al: 0 left, 0.5 centre, 1 right */
  text(s: string, x: number, y: number, col: string = C.white, al = 0, sc = 1): void { this.stamp(s, x, y, al, sc, 'body', col, col, true); }
  /** clean text for use on panels */
  flat(s: string, x: number, y: number, col: string = C.white, al = 0): void { this.stamp(s, x, y, al, 1, 'body', col, col, false); }
  tiny(s: string, x: number, y: number, col: string = C.dim, al = 0, ink = false): void { this.stamp(s, x, y, al, 1, 'tiny', col, col, ink); }
  /** heavy slanted headline in two tones */
  big(s: string, x: number, y: number, sc = 2, col: string = C.white, low = col, al = 0): void { this.stamp(s, x, y, al, sc, 'big', col, low, true); }
  wrap(s: string, max: number, font: Font = 'body'): string[] {
    const out: string[] = [];
    let l = '';
    for (const w of s.toUpperCase().split(' ')) { const n = l ? l + ' ' + w : w; if (this.width(n, 1, font) > max && l) { out.push(l); l = w; } else l = n; }
    out.push(l);
    return out;
  }
  /** a keyboard key; returns its width */
  key(s: string, x: number, y: number, col = '#e2e0e8'): number {
    const w = Math.max(9, this.width(s, 1, 'tiny') + 6);
    this.rect(x, y - 1, w, 11, C.ink); this.rect(x - 1, y, w + 2, 9, C.ink);
    this.rect(x, y, w, 9, '#9590a8'); this.rect(x, y, w, 7, col);
    this.tiny(s, x + Math.ceil(w / 2), y + 1, C.ink, 0.5);
    return w;
  }
}
