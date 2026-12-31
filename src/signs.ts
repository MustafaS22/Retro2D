import * as THREE from 'three';
import type { Col } from './geo';
import { SKY_GLSL, SKY_U, pickU } from './mats';

export type SignColor = 'pink' | 'cyan' | 'amber' | 'green' | 'red' | 'violet' | 'gold';
const COLORS: Record<SignColor, [string, string, Col]> = {
  pink: ['#ff4fa3', '#ffd6ea', [1, 0.12, 0.42]],
  cyan: ['#25e4ff', '#d8fbff', [0.08, 0.8, 1]],
  amber: ['#ffb02a', '#fff0c8', [1, 0.5, 0.1]],
  green: ['#3dff9a', '#dcffec', [0.12, 1, 0.45]],
  red: ['#ff4a35', '#ffd9d0', [1, 0.12, 0.06]],
  violet: ['#a865ff', '#eadcff', [0.5, 0.2, 1]],
  gold: ['#ffd070', '#fff6da', [1, 0.7, 0.3]],
};
const W = 2048, H = 2048;

/** Neon lettering and painted billboards: one canvas atlas, one mesh, glows after dark. */
export class Signs {
  private cv = document.createElement('canvas');
  private c: CanvasRenderingContext2D;
  private x = 2;
  private y = 2;
  private rowH = 0;
  private made = new Map<string, [number, number, number, number]>();
  private p: number[] = [];
  private uv: number[] = [];
  private em: number[] = [];
  /** optional placement: position and yaw applied to every sign added */
  frame: { x: number; z: number; s: number; c: number } | null = null;

  constructor() {
    this.cv.width = W;
    this.cv.height = H;
    this.c = this.cv.getContext('2d')!;
  }
  color(c: SignColor): Col {
    return COLORS[c][2];
  }
  private alloc(w: number, h: number): [number, number] {
    if (this.x + w + 2 > W) {
      this.x = 2;
      this.y += this.rowH + 2;
      this.rowH = 0;
    }
    const r: [number, number] = [this.x, this.y];
    this.x += w + 2;
    this.rowH = Math.max(this.rowH, h);
    return r;
  }
  private text(s: string, col: SignColor, stack: boolean): [number, number, number, number] {
    const k = s + col + stack, m = this.made.get(k);
    if (m) return m;
    const c = this.c, fs = 30, font = `900 ${fs}px "Arial Black", "Arial Narrow", Arial, sans-serif`;
    c.font = font;
    const w = stack ? 38 : Math.ceil(c.measureText(s).width) + 18, h = stack ? s.length * 31 + 12 : 42;
    const [x, y] = this.alloc(w, h);
    c.save();
    c.beginPath();
    c.rect(x, y, w, h);
    c.clip();
    c.fillStyle = '#0d0b14';
    c.fillRect(x, y, w, h);
    c.strokeStyle = COLORS[col][0];
    c.lineWidth = 2;
    c.strokeRect(x + 2, y + 2, w - 4, h - 4);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = font;
    const draw = (t: string, tx: number, ty: number): void => {
      c.lineWidth = 5;
      c.lineJoin = 'round';
      c.strokeStyle = COLORS[col][0];
      c.strokeText(t, tx, ty);
      c.fillStyle = COLORS[col][1];
      c.fillText(t, tx, ty);
    };
    if (stack) [...s].forEach((ch, i) => draw(ch, x + w / 2, y + 6 + 16 + i * 31));
    else draw(s, x + w / 2, y + h / 2 + 2);
    c.restore();
    const r: [number, number, number, number] = [x, y, w, h];
    this.made.set(k, r);
    return r;
  }
  /** face: 0 +z, 1 +x, 2 -z, 3 -x */
  private quad(x: number, y: number, z: number, face: number, w: number, h: number, r: [number, number, number, number], em: number): void {
    const a = (face * Math.PI) / 2, rx = Math.cos(a), rz = -Math.sin(a), hw = w / 2, hh = h / 2;
    const V = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]], u = [[r[0], r[1] + r[3]], [r[0] + r[2], r[1] + r[3]], [r[0] + r[2], r[1]], [r[0], r[1]]];
    for (const i of [0, 1, 2, 0, 2, 3]) {
      const px = x + rx * V[i][0], pz = z + rz * V[i][0], f = this.frame;
      if (f) this.p.push(f.x + px * f.c + pz * f.s, y + V[i][1], f.z - px * f.s + pz * f.c); else this.p.push(px, y + V[i][1], pz);
      this.uv.push(u[i][0] / W, 1 - u[i][1] / H);
      this.em.push(em);
    }
  }
  add(s: string, col: SignColor, x: number, y: number, z: number, face: number, h: number): void {
    const r = this.text(s, col, false);
    this.quad(x, y, z, face, (r[2] / r[3]) * h, h, r, Math.random() < 0.08 ? 2 : 1);
  }
  /** projecting blade sign (readable from both street directions), or flat on a pylon when `flat` */
  addVertical(s: string, col: SignColor, x: number, y: number, z: number, face: number, flat = false): void {
    const r = this.text(s, col, true), w = 1.5, h = (r[3] / r[2]) * w;
    if (flat) return this.quad(x, y - h / 2, z, face, w * 1.5, h * 1.5 > y - 5 ? y - 5 : h * 1.5, r, 1);
    const e = 0.04, fx = Math.sin((face * Math.PI) / 2), fz = Math.cos((face * Math.PI) / 2);
    this.quad(x + fz * e, y + h / 2, z + fx * e, (face + 1) % 4, w, h, r, 1);
    this.quad(x - fz * e, y + h / 2, z - fx * e, (face + 3) % 4, w, h, r, 1);
  }
  board(x: number, y: number, z: number, face: number, w: number, h: number, id: number): void {
    const k = 'board' + id;
    let r = this.made.get(k);
    if (!r) {
      const [ax, ay] = this.alloc(220, 100), c = this.c;
      r = [ax, ay, 220, 100];
      this.made.set(k, r);
      const B = [['#ff3d7f', '#ffd23d', 'KOLA KICK', 'taste the volt'], ['#0c1445', '#31e8ff', 'RADIO NOVA', '98.4 all night'], ['#ff8a2a', '#fff3d0', 'SUNFLARE', 'tanning oil'], ['#101010', '#ff2d55', 'VENOM GT', 'zero apologies'], ['#1aa88a', '#fdf6c9', 'PELICAN AIR', 'get out of town'], ['#5a1fa8', '#ffb3f0', 'CLUB 84', 'open til dawn']][id];
      c.save();
      c.beginPath();
      c.rect(ax, ay, 220, 100);
      c.clip();
      const g = c.createLinearGradient(ax, ay, ax + 220, ay + 100);
      g.addColorStop(0, B[0]);
      g.addColorStop(1, B[1]);
      c.fillStyle = g;
      c.fillRect(ax, ay, 220, 100);
      c.globalAlpha = 0.25;
      c.fillStyle = '#fff';
      for (let i = 0; i < 9; i++) c.fillRect(ax + 130 + i * 2, ay + 8 + i * 10, 90, 4);
      c.beginPath();
      c.arc(ax + 180, ay + 36, 30, 0, 7);
      c.fill();
      c.globalAlpha = 1;
      c.textAlign = 'left';
      c.textBaseline = 'middle';
      c.font = 'italic 900 33px "Arial Black", Arial';
      c.lineWidth = 6;
      c.strokeStyle = 'rgba(0,0,0,.55)';
      c.strokeText(B[2], ax + 10, ay + 44, 200);
      c.fillStyle = '#fff';
      c.fillText(B[2], ax + 10, ay + 44, 200);
      c.font = 'bold 17px Arial';
      c.fillText(B[3], ax + 12, ay + 78);
      c.restore();
    }
    this.quad(x, y, z, face, w, h, r, 0);
  }

  build(): THREE.Mesh {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.setAttribute('aEm', new THREE.Float32BufferAttribute(this.em, 1));
    const t = new THREE.CanvasTexture(this.cv);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
      side: THREE.DoubleSide,
      uniforms: { ...pickU(...SKY_U), t: { value: t } },
      vertexShader: 'attribute float aEm; varying float vE; varying vec2 vU; varying vec3 vW; void main(){ vE = aEm; vU = uv; vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }',
      fragmentShader: `${SKY_GLSL} uniform sampler2D t; varying float vE; varying vec2 vU; varying vec3 vW;
void main(){ vec3 c = texture2D(t, vU).rgb; float k = vE > 0.5 ? mix(0.75, 3.4, uNight) : mix(0.75, 1.15, uNight);
  if (vE > 1.5) k *= step(0.25, h21(vec2(floor(uTime * 9.0), 3.0))) * 0.7 + 0.3;
  gl_FragColor = vec4(applyFog(c * k, vW), 0.0); }`,
    }));
    m.frustumCulled = false;
    return m;
  }
}
