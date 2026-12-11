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

type Top = 'tee' | 'tank' | 'jacket' | 'hoodie' | 'dress' | 'suit' | 'uniform';
type Hair = 'short' | 'long' | 'bald' | 'cap' | 'bun' | 'afro' | 'mohawk';
type Bottom = 'long' | 'shorts' | 'skirt';

interface Pal {
  skin: string;
  hair: string;
  hs: Hair;
  top: Top;
  shirt: string;
  /** under-layer / trim colour (jacket lining, tie, collar) */
  trim: string;
  pants: string;
  bottom: Bottom;
  shoes: string;
  acc?: 'sun' | 'beard' | 'hat' | 'glasses';
  badge?: boolean;
}

const SKIN = ['#f4d0b0', '#e8b48a', '#d9a07a', '#b8855a', '#8a5a3a', '#6a4028'];
const HAIR = ['#161018', '#2a1a12', '#5a3a22', '#7a2e1c', '#c84a2a', '#d8b25a', '#e8e8ee', '#9a9aa8'];
const SHIRT = ['#ff5aa8', '#2fd0c0', '#ffffff', '#ffd23a', '#6ae86a', '#a06ad8', '#e0303a', '#5ad0ff', '#ff8a5a', '#4caf6a', '#e0475b', '#8a5ad8'];
const PANT = ['#2a4aa0', '#3b3b55', '#e0e0ea', '#f0e6c8', '#2a2a40', '#55402e', '#3a6ab8', '#2e6a8a', '#d8a850'];
const SHOES = ['#1c1c28', '#f4f4f4', '#222222', '#e0475b', '#c8a060'];
const TOPS: Top[] = ['tee', 'tee', 'tank', 'jacket', 'hoodie', 'dress', 'suit', 'tee'];
const HAIRS: Hair[] = ['short', 'long', 'bald', 'cap', 'bun', 'afro', 'mohawk', 'short', 'long'];

function genPal(seed: number): Pal {
  let st = seed * 2654435761 + 12345;
  const r = (n: number): number => {
    st = (st * 1664525 + 1013904223) >>> 0;
    return (st >>> 8) % n;
  };
  const top = TOPS[r(TOPS.length)];
  const bottoms: Bottom[] = top === 'dress' ? ['skirt'] : ['long', 'shorts', 'long', 'skirt'];
  const accs: (Pal['acc'] | undefined)[] = [undefined, undefined, 'sun', 'beard', 'glasses', 'hat'];
  return {
    skin: SKIN[r(SKIN.length)],
    hair: HAIR[r(HAIR.length)],
    hs: HAIRS[r(HAIRS.length)],
    top,
    shirt: SHIRT[r(SHIRT.length)],
    trim: SHIRT[r(SHIRT.length)],
    pants: PANT[r(PANT.length)],
    bottom: bottoms[r(bottoms.length)],
    shoes: SHOES[r(SHOES.length)],
    acc: accs[r(accs.length)],
  };
}

const PEDS: Pal[] = [
  // 0 player: orange tank jacket, jeans, shades, black hair, white sneakers
  { skin: '#e8b48a', hair: '#1a1210', hs: 'short', top: 'jacket', shirt: '#ff8a2a', trim: '#f4f0e0', pants: '#2a4aa0', bottom: 'long', shoes: '#f4f4f4', acc: 'sun' },
  { skin: '#f1c9a5', hair: '#6a3b1f', hs: 'short', top: 'tee', shirt: '#4caf6a', trim: '#4caf6a', pants: '#3b3b55', bottom: 'long', shoes: '#222222' },
  // contacts 2..8: Brian, Dot, Mike, Jimmy, Vince, Rosa, Dispatch
  { skin: '#e8b48a', hair: '#3a2418', hs: 'cap', top: 'tee', shirt: '#d8453a', trim: '#f4f0e0', pants: '#e8e8f0', bottom: 'long', shoes: '#222222', acc: 'beard' },
  { skin: '#8a5a3a', hair: '#e8e8ee', hs: 'bun', top: 'dress', shirt: '#2fa8a0', trim: '#f4f0e0', pants: '#2fa8a0', bottom: 'skirt', shoes: '#f4f4f4', acc: 'glasses' },
  { skin: '#d9a07a', hair: '#9a9aa8', hs: 'short', top: 'tee', shirt: '#f4f0e0', trim: '#3a7ad8', pants: '#3a5a8a', bottom: 'long', shoes: '#222222', acc: 'beard' },
  { skin: '#b8855a', hair: '#161018', hs: 'mohawk', top: 'hoodie', shirt: '#6a50d0', trim: '#2a2a40', pants: '#2a2a40', bottom: 'long', shoes: '#f4f4f4' },
  { skin: '#f4d0b0', hair: '#161018', hs: 'bald', top: 'suit', shirt: '#2a2a38', trim: '#d8453a', pants: '#2a2a38', bottom: 'long', shoes: '#111111', acc: 'sun' },
  { skin: '#a46f48', hair: '#2a1a12', hs: 'long', top: 'dress', shirt: '#3aa86a', trim: '#f8e4e8', pants: '#3aa86a', bottom: 'skirt', shoes: '#e0475b' },
  { skin: '#e2ae88', hair: '#2a1a12', hs: 'cap', top: 'tee', shirt: '#ffd23a', trim: '#1a1a22', pants: '#1a1a22', bottom: 'long', shoes: '#222222' },
];
for (let i = PEDS.length; i < 26; i++) PEDS.push(genPal(i + 3));
const COPS: Pal[] = [
  { skin: '#e8b48a', hair: '#1c2a6a', hs: 'cap', top: 'uniform', shirt: '#2f46a8', trim: '#ffd84a', pants: '#1c2450', bottom: 'long', shoes: '#0c0c12', badge: true },
  { skin: '#c89070', hair: '#1a1a22', hs: 'cap', top: 'uniform', shirt: '#33383f', trim: '#c8ccd4', pants: '#22252c', bottom: 'long', shoes: '#0c0c12', acc: 'sun', badge: true },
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
    const dark = (hex: string, k = 0.72): string => {
      const n = parseInt(hex.slice(1), 16);
      return `rgb(${(((n >> 16) & 255) * k) | 0},${(((n >> 8) & 255) * k) | 0},${(((n & 255) * k) | 0) + 6})`;
    };
    const light = (hex: string): string => {
      const n = parseInt(hex.slice(1), 16);
      return `rgb(${Math.min(255, ((n >> 16) & 255) * 1.18 + 10) | 0},${Math.min(255, ((n >> 8) & 255) * 1.18 + 10) | 0},${Math.min(255, (n & 255) * 1.18 + 10) | 0})`;
    };
    const W = 14;
    const H = 24;
    const longTop = p.top === 'jacket' || p.top === 'hoodie' || p.top === 'suit' || p.top === 'uniform';
    const draw = (c: CanvasRenderingContext2D, ox: number, oy: number, view: 0 | 1 | 2, f: number): void => {
      const R = (x: number, y: number, w: number, h: number, col: string): void => {
        c.fillStyle = col;
        c.fillRect(ox + x, oy + y, w, h);
      };
      const back = view === 1;
      const side = view === 2;
      const lift = f === 0 ? 1 : 0;
      const liftR = f === 0 ? 0 : 1;
      const skirt = p.bottom === 'skirt' || p.top === 'dress';
      const shorts = p.bottom === 'shorts';
      const legTop = 16;
      const legEnd = 22;
      // ----- legs
      if (!side) {
        const lh = legEnd - legTop - lift;
        const rh = legEnd - legTop - liftR;
        const legCol = (skirt || shorts) && !(p.top === 'dress' && false) ? p.skin : p.pants;
        const skinLen = skirt ? 5 : shorts ? 2 : 0;
        for (const [lx, len] of [[4, lh], [8, rh]] as const) {
          R(lx, legTop, 3, len, p.pants);
          R(lx + 2, legTop + 1, 1, len - 1, dark(p.pants));
          if (skinLen) R(lx, legTop + (skirt ? 1 : 3), 3, len - (skirt ? 1 : 3), legCol);
          R(lx, legEnd - (lx === 4 ? lift : liftR), 3, 2, p.shoes);
          R(lx, legEnd + 1 - (lx === 4 ? lift : liftR), 3, 1, dark(p.shoes, 0.6));
        }
      } else {
        const a = f === 0 ? 2 : -2;
        R(6 - a / 2 | 0, legTop, 3, 6, dark(p.pants));
        R(6 + a / 2 | 0, legTop, 3, 6, p.pants);
        if (skirt) R(5, legTop + 1, 5, 5, p.skin);
        R(6 - a / 2 | 0, legEnd, 4, 2, p.shoes);
        R(6 + a / 2 | 0, legEnd, 4, 2, p.shoes);
      }
      // ----- torso + arms
      const tx = side ? 4 : 3;
      const tw = side ? 6 : 8;
      const torsoCol = p.top === 'tee' || p.top === 'tank' || p.top === 'dress' ? p.shirt : p.top === 'suit' ? p.shirt : p.shirt;
      R(tx, 9, tw, 8, torsoCol);
      R(tx, 15, tw, 1, dark(torsoCol)); // hem shading
      R(tx + tw - 1, 10, 1, 6, dark(torsoCol, 0.84));
      if (p.top === 'dress') {
        R(tx - 1, 15, tw + 2, 5, p.shirt);
        R(tx - 1, 19, tw + 2, 1, dark(p.shirt));
      }
      if (longTop && !side) {
        // open front: lining stripe in the middle (jacket), zipper line or shirt+tie (suit)
        if (!back) {
          R(6, 9, 2, 7, p.top === 'suit' ? '#f4f4f8' : p.trim);
          if (p.top === 'suit') R(7, 10, 1, 5, p.trim);
          if (p.top === 'uniform') {
            R(6, 9, 2, 7, dark(p.shirt, 0.9));
            R(tx, 14, tw, 1, '#15151c');
            R(7, 14, 1, 1, p.trim);
            R(tx + 1, 11, 2, 2, p.trim); // badge/pocket
          }
          if (p.top === 'hoodie') {
            R(5, 9, 4, 1, dark(p.shirt, 0.8));
            R(4, 13, 6, 2, dark(p.shirt, 0.82));
          }
        } else if (p.top === 'hoodie') R(4, 8, 6, 2, dark(p.shirt, 0.85));
      }
      if (p.top === 'tank' && !side) R(tx, 9, 2, 2, p.skin), R(tx + tw - 2, 9, 2, 2, p.skin);
      // arms
      const armSleeve = longTop ? p.shirt : p.top === 'tee' ? p.shirt : p.top === 'dress' ? p.shirt : p.skin;
      const swing = f === 0 ? 1 : 0;
      const swingR = f === 0 ? 0 : 1;
      if (!side) {
        R(1, 9 + swing, 2, 6, armSleeve);
        R(11, 9 + swingR, 2, 6, armSleeve);
        if (!longTop) {
          R(1, 12 + swing, 2, 3, p.skin);
          R(11, 12 + swingR, 2, 3, p.skin);
        }
        R(1, 15 + swing, 2, 1, p.skin);
        R(11, 15 + swingR, 2, 1, p.skin);
      } else {
        const ax = f === 0 ? 3 : 7;
        R(ax, 9, 3, 6, longTop || p.top === 'tee' ? dark(p.shirt, 0.88) : dark(p.skin, 0.9));
        R(ax, 15, 3, 1, p.skin);
      }
      // ----- head
      const hx = side ? 4 : 4;
      R(hx + (side ? 1 : 1), 8, 4, 1, dark(p.skin, 0.85)); // neck
      R(hx, 2, 6, 6, p.skin);
      R(hx, 7, 6, 1, dark(p.skin, 0.88)); // jaw shade
      if (!back) {
        if (!side) {
          R(5, 4, 1, 1, '#1a1020');
          R(8, 4, 1, 1, '#1a1020');
          R(6, 6, 2, 1, dark(p.skin, 0.65));
          if (p.acc === 'sun') R(4, 4, 6, 1, '#0c0c14');
          if (p.acc === 'glasses') {
            R(5, 4, 2, 1, '#e8e8f0');
            R(7, 4, 2, 1, '#e8e8f0');
          }
          if (p.acc === 'beard') {
            R(4, 6, 6, 2, p.hair);
            R(6, 6, 2, 1, dark(p.skin, 0.65));
          }
        } else {
          R(8, 4, 1, 1, '#1a1020');
          R(9, 5, 1, 1, dark(p.skin, 0.85)); // nose
          if (p.acc === 'sun') R(7, 4, 3, 1, '#0c0c14');
          if (p.acc === 'glasses') R(7, 4, 3, 1, '#e8e8f0');
          if (p.acc === 'beard') R(7, 6, 3, 2, p.hair);
        }
      }
      // hair / headwear
      const hair = p.hair;
      const capCol = p.top === 'uniform' ? p.shirt : p.trim === p.shirt ? '#3a3a50' : p.trim;
      switch (p.hs) {
        case 'bald':
          R(hx + 1, 2, 4, 1, light(p.skin));
          break;
        case 'short':
          R(hx, 1, 6, 2, hair);
          R(hx - (side ? 0 : 0), 3, 1, back || side ? 3 : 2, hair);
          if (!side) R(hx + 5, 3, 1, back ? 3 : 2, hair);
          if (back) R(hx, 3, 6, 3, hair);
          break;
        case 'long':
          R(hx - 1, 1, 8, 2, hair);
          R(hx - 1, 3, 1, 7, hair);
          R(hx + 6, 3, 1, 7, hair);
          if (back) R(hx - 1, 3, 8, 7, hair);
          break;
        case 'bun':
          R(hx, 1, 6, 2, hair);
          R(hx + 2, 0, 2, 1, hair);
          R(hx, 3, 1, 2, hair);
          R(hx + 5, 3, 1, 2, hair);
          if (back) R(hx, 3, 6, 3, hair);
          break;
        case 'afro':
          R(hx - 1, 0, 8, 4, hair);
          R(hx - 1, 4, 1, 2, hair);
          R(hx + 6, 4, 1, 2, hair);
          if (back) R(hx - 1, 4, 8, 3, hair);
          break;
        case 'mohawk':
          R(hx + 2, 0, 2, 3, hair);
          R(hx + 2, 3, 2, back ? 3 : 0, hair);
          R(hx, 2, 6, 1, dark(hair, 0.6));
          break;
        case 'cap':
          R(hx, 1, 6, 2, capCol);
          R(hx - 1, 2, 8, 1, dark(capCol, 0.78));
          if (!back && !side) R(hx, 3, 6, 1, dark(capCol, 0.6));
          if (side) R(hx + 5, 2, 3, 1, dark(capCol, 0.7));
          if (back) R(hx, 3, 6, 2, hair);
          if (p.top === 'uniform' && !back && !side) R(6, 1, 2, 1, p.trim);
          break;
      }
      if (p.acc === 'hat' && p.hs !== 'cap') {
        R(hx - 1, 2, 8, 1, '#e8d8a0');
        R(hx + 1, 0, 4, 2, '#e8d8a0');
        R(hx + 1, 1, 4, 1, '#c8602a');
      }
      if (p.badge && !back && !side) R(tx + 5, 11, 1, 1, '#ffd84a');
      // soft top-left highlight on the torso for form
      if (!side) R(tx + 1, 10, 1, 3, light(torsoCol));
    };
    for (const view of [0, 1] as const) {
      for (let f = 0; f < 2; f++) this.cell(W, H, (c, ox, oy) => draw(c, ox, oy, view, f));
    }
    for (let f = 0; f < 2; f++) this.cell(W, H, (c, ox, oy) => draw(c, ox, oy, 2, f));
    // dead (lying)
    this.cell(24, 10, (c, ox, oy) => {
      const R = (x: number, y: number, w: number, h: number, col: string): void => {
        c.fillStyle = col;
        c.fillRect(ox + x, oy + y, w, h);
      };
      R(3, 6, 15, 3, '#7a0f1f');
      R(6, 8, 11, 1, '#4a0612');
      R(0, 2, 6, 5, p.skin);
      R(0, 2, 6, 2, p.hair);
      R(6, 3, 8, 5, p.shirt);
      R(14, 3, 7, 5, p.pants);
      R(21, 3, 3, 5, p.shoes);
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
