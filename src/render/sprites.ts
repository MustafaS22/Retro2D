import * as THREE from 'three';
import { CAM_PITCH, NOMINAL_PX } from '../config';
import { makeSpriteMaterial, U } from './materials';

export interface Frame {
  u0: number;
  v0: number;
  du: number;
  dv: number;
  w: number;
  h: number;
}

/** Frames per humanoid variant: front0 front1 back0 back1 side0 side1 dead */
export const HUMAN_FRAMES = 7;
export const F_FRONT = 0;
export const F_BACK = 2;
export const F_SIDE = 4;
export const F_DEAD = 6;

interface Pal {
  skin: string;
  hair: string;
  shirt: string;
  pants: string;
  shoes: string;
  cap?: boolean;
  badge?: boolean;
}

const PEDS: Pal[] = [
  { skin: '#e8b48a', hair: '#3a2418', shirt: '#ff8a2a', pants: '#2a4aa0', shoes: '#1c1c28' }, // 0 player
  { skin: '#f1c9a5', hair: '#6a3b1f', shirt: '#4caf6a', pants: '#3b3b55', shoes: '#222' },
  { skin: '#b8855a', hair: '#161018', shirt: '#e0475b', pants: '#4a4f7a', shoes: '#222' },
  { skin: '#8a5a3a', hair: '#0e0a10', shirt: '#f2d44a', pants: '#2e6a8a', shoes: '#333' },
  { skin: '#f4d0b0', hair: '#d8b25a', shirt: '#8a5ad8', pants: '#e0e0ea', shoes: '#444' },
  { skin: '#d9a07a', hair: '#7a2e1c', shirt: '#4ab4d8', pants: '#55402e', shoes: '#222' },
  { skin: '#a46f48', hair: '#1a1018', shirt: '#e8e8f0', pants: '#6a3a5a', shoes: '#222' },
  { skin: '#f0c4a0', hair: '#9a9aa8', shirt: '#7a8a3a', pants: '#3a3a3a', shoes: '#111' },
  { skin: '#e2ae88', hair: '#2a1a12', shirt: '#d86a2a', pants: '#2a2a50', shoes: '#222' },
  // beach-town crowd: bright shirts, shorts, blonde / red / white hair
  { skin: '#f1c9a5', hair: '#e8c860', shirt: '#ff5aa8', pants: '#f0e6c8', shoes: '#e8e8f0' },
  { skin: '#d9a07a', hair: '#1a1018', shirt: '#2fd0c0', pants: '#3a6ab8', shoes: '#f0f0f0' },
  { skin: '#8a5a3a', hair: '#0e0a10', shirt: '#ffffff', pants: '#d8a850', shoes: '#333' },
  { skin: '#f4d0b0', hair: '#c84a2a', shirt: '#ffd23a', pants: '#2fa86a', shoes: '#222' },
  { skin: '#b8855a', hair: '#161018', shirt: '#6ae86a', pants: '#e8e8f0', shoes: '#e0475b' },
  { skin: '#e8b48a', hair: '#e8e8ee', shirt: '#a06ad8', pants: '#8a7a6a', shoes: '#222' },
  { skin: '#f0c4a0', hair: '#5a3a22', shirt: '#ff8a5a', pants: '#f4f0e0', shoes: '#c8a060' },
  { skin: '#a46f48', hair: '#1a1018', shirt: '#e0303a', pants: '#2a2a40', shoes: '#f4f4f4' },
  { skin: '#e2ae88', hair: '#e8c860', shirt: '#5ad0ff', pants: '#e8d8a0', shoes: '#f0f0f0' },
  { skin: '#f4d0b0', hair: '#2a1a12', shirt: '#ff7ac8', pants: '#58c8e8', shoes: '#f0f0f0' },
];
const COPS: Pal[] = [
  { skin: '#e8b48a', hair: '#1c2a6a', shirt: '#2f46a8', pants: '#1c2450', shoes: '#0c0c12', cap: true, badge: true },
  { skin: '#c89070', hair: '#1a1a22', shirt: '#33383f', pants: '#22252c', shoes: '#0c0c12', cap: true },
];
export const PED_VARIANTS = PEDS.length;
export const COP_VARIANTS = COPS.length;

const ATLAS = 512;

export class SpriteAtlas {
  readonly canvas = document.createElement('canvas');
  readonly texture: THREE.CanvasTexture;
  readonly frames: Frame[] = [];
  readonly treeFrames: number[] = [];
  bushFrame = 0;
  private ctx: CanvasRenderingContext2D;
  private cx = 1;
  private cy = 1;
  private rowH = 0;

  constructor() {
    this.canvas.width = ATLAS;
    this.canvas.height = ATLAS;
    this.ctx = this.canvas.getContext('2d', { willReadFrequently: false })!;
    this.ctx.imageSmoothingEnabled = false;
    for (const p of PEDS) this.addHuman(p);
    for (const p of COPS) this.addHuman(p);
    this.treeFrames.push(this.addTree(0), this.addTree(1), this.addPalm(0), this.addPalm(1), this.addTree(3));
    this.bushFrame = this.addBush();
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.magFilter = THREE.NearestFilter;
    this.texture.minFilter = THREE.NearestFilter;
    this.texture.generateMipmaps = false;
    this.texture.colorSpace = THREE.NoColorSpace;
    this.texture.needsUpdate = true;
    U.uAtlas.value = this.texture;
  }

  humanBase(variant: number): number {
    return variant * HUMAN_FRAMES;
  }
  copBase(variant: number): number {
    return (PED_VARIANTS + variant) * HUMAN_FRAMES;
  }

  /** reserve a w*h cell, run draw(ctx, x, y), return its frame index */
  private cell(w: number, h: number, draw: (c: CanvasRenderingContext2D, x: number, y: number) => void): number {
    if (this.cx + w + 1 > ATLAS) {
      this.cx = 1;
      this.cy += this.rowH + 1;
      this.rowH = 0;
    }
    const x = this.cx;
    const y = this.cy;
    this.cx += w + 1;
    this.rowH = Math.max(this.rowH, h);
    draw(this.ctx, x, y);
    this.frames.push({ u0: x / ATLAS, v0: 1 - (y + h) / ATLAS, du: w / ATLAS, dv: h / ATLAS, w, h });
    return this.frames.length - 1;
  }

  private addHuman(p: Pal): void {
    const rect = (c: CanvasRenderingContext2D, ox: number, oy: number, x: number, y: number, w: number, h: number, col: string): void => {
      c.fillStyle = col;
      c.fillRect(ox + x, oy + y, w, h);
    };
    const dark = (hex: string): string => {
      const n = parseInt(hex.slice(1), 16);
      const r = ((n >> 16) & 255) * 0.72;
      const g = ((n >> 8) & 255) * 0.72;
      const b = (n & 255) * 0.78;
      return `rgb(${r | 0},${g | 0},${b | 0})`;
    };
    const o = 1;
    // front / back, two walk frames each
    for (let view = 0; view < 2; view++) {
      for (let f = 0; f < 2; f++) {
        this.cell(12, 20, (c, ox, oy) => {
          const back = view === 1;
          const lift = f === 0 ? 1 : 0;
          const liftR = f === 0 ? 0 : 1;
          // legs
          rect(c, ox, oy, 3, o + 11, 3, 7 - lift, p.pants);
          rect(c, ox, oy, 6, o + 11, 3, 7 - liftR, p.pants);
          rect(c, ox, oy, 5, o + 14, 1, 4, dark(p.pants));
          rect(c, ox, oy, 3, o + 18 - lift, 3, 1, p.shoes);
          rect(c, ox, oy, 6, o + 18 - liftR, 3, 1, p.shoes);
          // torso + arms
          rect(c, ox, oy, 3, o + 5, 6, 6, p.shirt);
          rect(c, ox, oy, 3, o + 10, 6, 1, dark(p.shirt));
          rect(c, ox, oy, 2, o + 5 + lift, 1, 5, dark(p.shirt));
          rect(c, ox, oy, 9, o + 5 + liftR, 1, 5, dark(p.shirt));
          rect(c, ox, oy, 2, o + 10 + lift, 1, 1, p.skin);
          rect(c, ox, oy, 9, o + 10 + liftR, 1, 1, p.skin);
          if (p.badge && !back) rect(c, ox, oy, 7, o + 6, 1, 1, '#ffd84a');
          // head
          if (back) {
            rect(c, ox, oy, 4, o, 4, 5, p.hair);
          } else {
            rect(c, ox, oy, 4, o + 2, 4, 3, p.skin);
            rect(c, ox, oy, 4, o, 4, 2, p.hair);
            rect(c, ox, oy, 5, o + 3, 1, 1, '#1a1020');
            rect(c, ox, oy, 7, o + 3, 1, 1, '#1a1020');
          }
          if (p.cap) {
            rect(c, ox, oy, 4, o, 4, 2, back ? p.hair : p.hair);
            if (!back) rect(c, ox, oy, 3, o + 2, 6, 1, dark(p.hair));
          }
        });
      }
    }
    // side (facing right), two frames
    for (let f = 0; f < 2; f++) {
      this.cell(12, 20, (c, ox, oy) => {
        if (f === 0) {
          rect(c, ox, oy, 3, o + 11, 3, 7, dark(p.pants));
          rect(c, ox, oy, 6, o + 11, 3, 6, p.pants);
          rect(c, ox, oy, 3, o + 18, 3, 1, p.shoes);
          rect(c, ox, oy, 7, o + 17, 3, 1, p.shoes);
        } else {
          rect(c, ox, oy, 4, o + 11, 4, 7, p.pants);
          rect(c, ox, oy, 4, o + 18, 5, 1, p.shoes);
        }
        rect(c, ox, oy, 4, o + 5, 4, 6, p.shirt);
        rect(c, ox, oy, f === 0 ? 3 : 5, o + 5, 2, 5, dark(p.shirt));
        rect(c, ox, oy, f === 0 ? 3 : 5, o + 10, 2, 1, p.skin);
        rect(c, ox, oy, 4, o, 4, 5, p.skin);
        rect(c, ox, oy, 4, o, 4, 2, p.hair);
        rect(c, ox, oy, 4, o + 2, 1, 2, p.hair);
        rect(c, ox, oy, 7, o + 3, 1, 1, '#1a1020');
        if (p.cap) rect(c, ox, oy, 4, o, 5, 2, p.hair);
      });
    }
    // dead (lying)
    this.cell(20, 9, (c, ox, oy) => {
      rect(c, ox, oy, 3, 5, 12, 3, '#7a0f1f');
      rect(c, ox, oy, 5, 7, 9, 1, '#4a0612');
      rect(c, ox, oy, 0, 2, 4, 4, p.skin);
      rect(c, ox, oy, 0, 2, 4, 1, p.hair);
      rect(c, ox, oy, 4, 2, 6, 4, p.shirt);
      rect(c, ox, oy, 10, 2, 6, 4, p.pants);
      rect(c, ox, oy, 16, 2, 3, 4, p.shoes);
    });
  }

  private hash(x: number, y: number, s: number): number {
    const v = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453;
    return v - Math.floor(v);
  }

  private addTree(kind: number): number {
    const greens = [
      ['#2f7a3c', '#3f9a4a', '#58b85a', '#1f5a34'],
      ['#3a8a44', '#52a850', '#74c862', '#26683a'],
      ['#b8741e', '#d8942c', '#f0b848', '#8a4c1a'],
      ['#b83030', '#e04a3c', '#f87a56', '#7a1e2e'],
    ][kind];
    return this.cell(46, 60, (c, ox, oy) => {
      c.fillStyle = '#4a2f1c';
      c.fillRect(ox + 20, oy + 38, 6, 22);
      c.fillStyle = '#6a4326';
      c.fillRect(ox + 20, oy + 38, 2, 22);
      const cx = 23;
      const cy = 21;
      for (let y = 0; y < 44; y++) {
        for (let x = 0; x < 46; x++) {
          const nx = (x - cx) / 22.5;
          const ny = (y - cy) / 20.5;
          const wob = (this.hash(Math.floor(x / 5), Math.floor(y / 5), kind) - 0.5) * 0.3;
          const d = nx * nx + ny * ny + wob;
          if (d > 1) continue;
          const light = -(nx * 0.55 + ny * 0.85) + (this.hash(x >> 1, y >> 1, 9 + kind) - 0.5) * 0.6;
          let col = greens[1];
          if (light > 0.45) col = greens[2];
          else if (light < -0.35 || d > 0.82) col = greens[3];
          else if (light < 0.05) col = greens[0];
          c.fillStyle = col;
          c.fillRect(ox + x, oy + y, 1, 1);
        }
      }
    });
  }

  /** tropical palm: curved trunk with rings and drooping fronds (kind 1 has coconuts and a lean) */
  private addPalm(kind: number): number {
    return this.cell(52, 66, (c, ox, oy) => {
      const lean = kind === 0 ? -3 : 5;
      // trunk
      for (let y = 0; y < 44; y++) {
        const t = y / 43;
        const x = 26 + Math.round(lean * t * t * 2.2);
        const yy = 64 - y;
        const w = y < 6 ? 4 : 3;
        c.fillStyle = y % 5 === 0 ? '#6a4a2c' : '#9a7048';
        c.fillRect(ox + x - (w >> 1), oy + yy, w, 1);
        c.fillStyle = '#c29a64';
        c.fillRect(ox + x - (w >> 1), oy + yy, 1, 1);
      }
      const hx = 26 + Math.round(lean * 2.2);
      const hy = 21;
      const greens = ['#1f6a34', '#2f8f44', '#4cb85a', '#7ad870'];
      const n = 9;
      for (let f = 0; f < n; f++) {
        const a = (f / n) * Math.PI * 2 + kind * 0.35;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const len = 17 + (f % 3) * 2;
        for (let i = 0; i <= len; i++) {
          const t = i / len;
          const px = hx + Math.round(ca * i * 1.05);
          const py = hy + Math.round(sa * i * 0.5 + t * t * 13);
          const col = greens[sa < -0.2 ? 3 : sa < 0.35 ? 2 : 1];
          c.fillStyle = t > 0.82 ? greens[0] : col;
          c.fillRect(ox + px, oy + py, 2, t < 0.55 ? 2 : 1);
          if (i % 3 === 0 && t > 0.25) {
            c.fillStyle = greens[0];
            c.fillRect(ox + px, oy + py + 2, 1, 2);
          }
        }
      }
      if (kind === 1) {
        c.fillStyle = '#6a4224';
        c.fillRect(ox + hx - 2, oy + hy + 2, 3, 3);
        c.fillRect(ox + hx + 1, oy + hy + 3, 3, 3);
      }
    });
  }

  private addBush(): number {
    return this.cell(22, 14, (c, ox, oy) => {
      for (let y = 0; y < 14; y++) {
        for (let x = 0; x < 22; x++) {
          const nx = (x - 11) / 11;
          const ny = (y - 8) / 7;
          if (nx * nx + ny * ny > 1) continue;
          const l = -(nx * 0.5 + ny * 0.8) + (this.hash(x, y, 5) - 0.5) * 0.7;
          c.fillStyle = l > 0.35 ? '#5ac060' : l < -0.3 ? '#1f5a34' : '#34904a';
          c.fillRect(ox + x, oy + y, 1, 1);
        }
      }
    });
  }
}

const ASPECT_FIX = 1 / Math.cos(CAM_PITCH);

/** World size of a sprite frame (x: width, y: height) at 1:1 pixel scale. */
export const spriteW = (f: Frame, k = 1): number => f.w * NOMINAL_PX * k;
export const spriteH = (f: Frame, k = 1): number => f.h * NOMINAL_PX * ASPECT_FIX * k;

/** Instanced camera-facing (cylindrical) billboards sharing one atlas draw call. */
export class SpriteBatch {
  readonly mesh: THREE.InstancedMesh;
  count = 0;
  private arr: Float32Array;
  private fr: Float32Array;
  private tn: Float32Array;
  private frAttr: THREE.InstancedBufferAttribute;
  private tnAttr: THREE.InstancedBufferAttribute;

  constructor(readonly cap: number, material: THREE.ShaderMaterial) {
    const g = new THREE.PlaneGeometry(1, 1);
    g.translate(0, 0.5, 0);
    this.mesh = new THREE.InstancedMesh(g, material, cap);
    this.mesh.frustumCulled = false;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.arr = this.mesh.instanceMatrix.array as Float32Array;
    this.fr = new Float32Array(cap * 4);
    this.tn = new Float32Array(cap * 4);
    this.frAttr = new THREE.InstancedBufferAttribute(this.fr, 4);
    this.tnAttr = new THREE.InstancedBufferAttribute(this.tn, 4);
    this.frAttr.setUsage(THREE.DynamicDrawUsage);
    this.tnAttr.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('aFrame', this.frAttr);
    g.setAttribute('aTint', this.tnAttr);
    this.mesh.count = 0;
  }

  begin(): void {
    this.count = 0;
  }

  add(f: Frame, x: number, y: number, z: number, k: number, flip: boolean, tr = 0, tg = 0, tb = 0, ta = 0): void {
    if (this.count >= this.cap) return;
    const i = this.count++;
    const a = this.arr;
    const o = i * 16;
    a[o] = spriteW(f, k);
    a[o + 1] = 0;
    a[o + 2] = 0;
    a[o + 3] = 0;
    a[o + 4] = 0;
    a[o + 5] = spriteH(f, k);
    a[o + 6] = 0;
    a[o + 7] = 0;
    a[o + 8] = 0;
    a[o + 9] = 0;
    a[o + 10] = 1;
    a[o + 11] = 0;
    a[o + 12] = x;
    a[o + 13] = y;
    a[o + 14] = z;
    a[o + 15] = 1;
    const q = i * 4;
    this.fr[q] = flip ? f.u0 + f.du : f.u0;
    this.fr[q + 1] = f.v0;
    this.fr[q + 2] = flip ? -f.du : f.du;
    this.fr[q + 3] = f.dv;
    this.tn[q] = tr;
    this.tn[q + 1] = tg;
    this.tn[q + 2] = tb;
    this.tn[q + 3] = ta;
  }

  end(): void {
    this.mesh.count = this.count;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.frAttr.needsUpdate = true;
    this.tnAttr.needsUpdate = true;
  }
}

export function createSpriteMaterial(): THREE.ShaderMaterial {
  return makeSpriteMaterial();
}
