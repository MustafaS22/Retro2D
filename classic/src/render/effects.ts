import * as THREE from 'three';
import { CURB_H } from '../config';
import type { City } from '../world/city';
import { MeshBuilder } from './builder';
import { makeBeamMaterial, makeDecalMaterial, makeGlowMaterial, makeParticleMaterial, makeShadowMaterial, makeWorldMaterial } from './materials';

export const enum PK {
  Smoke = 0,
  Fire = 1,
  Debris = 2,
  Spark = 3,
  Blood = 4,
}

function hexToRgb(h: number, out: number[]): void {
  out[0] = ((h >> 16) & 255) / 255;
  out[1] = ((h >> 8) & 255) / 255;
  out[2] = (h & 255) / 255;
}

/** Ring-buffer particle pool rendered as dithered screen-facing pixels. */
export class Particles {
  readonly mesh: THREE.InstancedMesh;
  private readonly cap: number;
  private px: Float32Array;
  private py: Float32Array;
  private pz: Float32Array;
  private vx: Float32Array;
  private vy: Float32Array;
  private vz: Float32Array;
  private life: Float32Array;
  private max: Float32Array;
  private s0: Float32Array;
  private s1: Float32Array;
  private kind: Uint8Array;
  private col: Float32Array;
  private aP: Float32Array;
  private mat: Float32Array;
  private colAttr: THREE.InstancedBufferAttribute;
  private pAttr: THREE.InstancedBufferAttribute;
  private head = 0;
  private tmp = [0, 0, 0];

  constructor(cap = 480) {
    this.cap = cap;
    this.px = new Float32Array(cap);
    this.py = new Float32Array(cap);
    this.pz = new Float32Array(cap);
    this.vx = new Float32Array(cap);
    this.vy = new Float32Array(cap);
    this.vz = new Float32Array(cap);
    this.life = new Float32Array(cap);
    this.max = new Float32Array(cap).fill(1);
    this.s0 = new Float32Array(cap);
    this.s1 = new Float32Array(cap);
    this.kind = new Uint8Array(cap);
    this.col = new Float32Array(cap * 3);
    this.aP = new Float32Array(cap * 2);
    const g = new THREE.PlaneGeometry(1, 1);
    this.mesh = new THREE.InstancedMesh(g, makeParticleMaterial(), cap);
    this.mesh.frustumCulled = false;
    this.mat = this.mesh.instanceMatrix.array as Float32Array;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.colAttr = new THREE.InstancedBufferAttribute(this.col, 3);
    this.colAttr.setUsage(THREE.DynamicDrawUsage);
    this.mesh.instanceColor = this.colAttr;
    this.pAttr = new THREE.InstancedBufferAttribute(this.aP, 2);
    this.pAttr.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('aP', this.pAttr);
    for (let i = 0; i < cap; i++) {
      const o = i * 16;
      this.mat[o] = 0;
      this.mat[o + 5] = 0;
      this.mat[o + 10] = 0;
      this.mat[o + 15] = 1;
    }
  }

  spawn(kind: PK, x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, s0: number, s1: number, hex: number): void {
    const i = this.head;
    this.head = (this.head + 1) % this.cap;
    this.px[i] = x;
    this.py[i] = y;
    this.pz[i] = z;
    this.vx[i] = vx;
    this.vy[i] = vy;
    this.vz[i] = vz;
    this.life[i] = life;
    this.max[i] = life;
    this.s0[i] = s0;
    this.s1[i] = s1;
    this.kind[i] = kind;
    hexToRgb(hex, this.tmp);
    this.col[i * 3] = this.tmp[0];
    this.col[i * 3 + 1] = this.tmp[1];
    this.col[i * 3 + 2] = this.tmp[2];
  }

  /** burst helper */
  burst(kind: PK, n: number, x: number, y: number, z: number, speed: number, up: number, life: number, s0: number, s1: number, hex: number): void {
    for (let k = 0; k < n; k++) {
      const a = Math.random() * Math.PI * 2;
      const sp = speed * (0.35 + Math.random() * 0.65);
      this.spawn(kind, x, y, z, Math.cos(a) * sp, up * (0.4 + Math.random() * 0.8), Math.sin(a) * sp, life * (0.6 + Math.random() * 0.6), s0, s1, hex);
    }
  }

  update(dt: number): void {
    for (let i = 0; i < this.cap; i++) {
      const o = i * 16;
      if (this.life[i] <= 0) {
        this.mat[o] = 0;
        this.mat[o + 5] = 0;
        this.mat[o + 10] = 0;
        continue;
      }
      this.life[i] -= dt;
      const f = Math.max(0, this.life[i] / this.max[i]); // 1 -> 0
      const k = this.kind[i];
      if (k === PK.Debris || k === PK.Blood) this.vy[i] -= 22 * dt;
      else if (k === PK.Smoke) {
        this.vy[i] += 1.2 * dt;
        const d = Math.exp(-1.4 * dt);
        this.vx[i] *= d;
        this.vz[i] *= d;
      } else if (k === PK.Fire) {
        this.vy[i] += 3 * dt;
        const d = Math.exp(-2.2 * dt);
        this.vx[i] *= d;
        this.vz[i] *= d;
      } else {
        this.vy[i] -= 4 * dt;
      }
      this.px[i] += this.vx[i] * dt;
      this.py[i] += this.vy[i] * dt;
      this.pz[i] += this.vz[i] * dt;
      if (this.py[i] < 0.12 && (k === PK.Debris || k === PK.Blood)) {
        this.py[i] = 0.12;
        this.vy[i] = 0;
        this.vx[i] *= 0.6;
        this.vz[i] *= 0.6;
      }
      const s = this.s1[i] + (this.s0[i] - this.s1[i]) * f;
      this.mat[o] = s;
      this.mat[o + 5] = s;
      this.mat[o + 10] = s;
      this.mat[o + 12] = this.px[i];
      this.mat[o + 13] = this.py[i];
      this.mat[o + 14] = this.pz[i];
      let a = 1;
      let em = 0;
      if (k === PK.Smoke) a = Math.min(1, f * 1.5) * 0.9;
      else if (k === PK.Fire) {
        a = Math.min(1, f * 2.2);
        em = 1;
        // yellow -> orange -> red as it cools
        const c = this.col;
        c[i * 3] = 1;
        c[i * 3 + 1] = 0.25 + 0.75 * f;
        c[i * 3 + 2] = 0.05 + 0.25 * f * f;
      } else if (k === PK.Spark) {
        a = Math.min(1, f * 3);
        em = 1;
      } else a = f < 0.2 ? f * 5 : 1;
      this.aP[i * 2] = a;
      this.aP[i * 2 + 1] = em;
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    this.colAttr.needsUpdate = true;
    this.pAttr.needsUpdate = true;
  }
}

/** Instanced sheared-box shadows. A flattened box is exactly the shadow of a box under a directional sun. */
export class ShadowBatch {
  readonly mesh: THREE.InstancedMesh;
  count = 0;
  private arr: Float32Array;
  shx = 0.6;
  shz = 0.5;

  constructor(readonly cap = 360) {
    const g = new THREE.BoxGeometry(1, 1, 1);
    g.translate(0, 0.5, 0);
    this.mesh = new THREE.InstancedMesh(g, makeShadowMaterial(), cap);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.arr = this.mesh.instanceMatrix.array as Float32Array;
    this.mesh.count = 0;
  }

  begin(): void {
    this.count = 0;
  }

  add(x: number, y: number, z: number, w: number, d: number, h: number, yaw: number): void {
    if (this.count >= this.cap) return;
    const a = this.arr;
    const o = this.count++ * 16;
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    a[o] = w * c;
    a[o + 1] = 0;
    a[o + 2] = -w * s;
    a[o + 3] = 0;
    a[o + 4] = h * this.shx;
    a[o + 5] = 0;
    a[o + 6] = h * this.shz;
    a[o + 7] = 0;
    a[o + 8] = d * s;
    a[o + 9] = 0;
    a[o + 10] = d * c;
    a[o + 11] = 0;
    a[o + 12] = x;
    a[o + 13] = y;
    a[o + 14] = z;
    a[o + 15] = 1;
  }

  end(): void {
    this.mesh.count = this.count;
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

/** Additive stepped light pools (street lamps = static prefix, headlights = dynamic suffix). */
export class GlowBatch {
  readonly mesh: THREE.InstancedMesh;
  private arr: Float32Array;
  private col: Float32Array;
  private colAttr: THREE.InstancedBufferAttribute;
  private nStatic = 0;
  private n = 0;

  constructor(readonly cap = 640) {
    const g = new THREE.PlaneGeometry(1, 1);
    g.rotateX(-Math.PI / 2);
    this.mesh = new THREE.InstancedMesh(g, makeGlowMaterial(), cap);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 2;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.arr = this.mesh.instanceMatrix.array as Float32Array;
    this.col = new Float32Array(cap * 3);
    this.colAttr = new THREE.InstancedBufferAttribute(this.col, 3);
    this.colAttr.setUsage(THREE.DynamicDrawUsage);
    this.mesh.instanceColor = this.colAttr;
    this.shape = new Float32Array(cap);
    this.shapeAttr = new THREE.InstancedBufferAttribute(this.shape, 1);
    this.shapeAttr.setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('aShape', this.shapeAttr);
    this.mesh.count = 0;
  }

  private shape: Float32Array;
  private shapeAttr: THREE.InstancedBufferAttribute;

  private put(i: number, x: number, y: number, z: number, sx: number, sz: number, yaw: number, r: number, g: number, b: number): void {
    const a = this.arr;
    const o = i * 16;
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    a[o] = c * sx;
    a[o + 1] = 0;
    a[o + 2] = -s * sx;
    a[o + 3] = 0;
    a[o + 4] = 0;
    a[o + 5] = 1;
    a[o + 6] = 0;
    a[o + 7] = 0;
    a[o + 8] = s * sz;
    a[o + 9] = 0;
    a[o + 10] = c * sz;
    a[o + 11] = 0;
    a[o + 12] = x;
    a[o + 13] = y;
    a[o + 14] = z;
    a[o + 15] = 1;
    this.col[i * 3] = r;
    this.col[i * 3 + 1] = g;
    this.col[i * 3 + 2] = b;
    this.shape[i] = this.curShape;
  }

  private curShape = 0;

  addStatic(x: number, y: number, z: number, sx: number, sz: number, r: number, g: number, b: number): void {
    this.curShape = 0;
    this.put(this.nStatic++, x, y, z, sx, sz, 0, r, g, b);
    this.shapeAttr.needsUpdate = true;
    this.n = this.nStatic;
  }

  begin(): void {
    this.n = this.nStatic;
  }

  /** shape 0 = soft pool, 1 = headlight cone (apex at the local -z end, i.e. behind the lit area) */
  add(x: number, y: number, z: number, sx: number, sz: number, yaw: number, r: number, g: number, b: number, shape = 0): void {
    if (this.n >= this.cap) return;
    this.curShape = shape;
    this.put(this.n++, x, y, z, sx, sz, yaw, r, g, b);
  }

  end(): void {
    this.mesh.count = this.n;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.colAttr.needsUpdate = true;
    this.shapeAttr.needsUpdate = true;
  }
}

/** Ring buffer of flat tire-mark quads: one draw call, written in place, never reallocated. */
export class DecalBatch {
  readonly mesh: THREE.InstancedMesh;
  private arr: Float32Array;
  private head = 0;
  private n = 0;

  constructor(readonly cap = 900) {
    const g = new THREE.PlaneGeometry(1, 1);
    g.rotateX(-Math.PI / 2);
    this.mesh = new THREE.InstancedMesh(g, makeDecalMaterial(), cap);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 1;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.arr = this.mesh.instanceMatrix.array as Float32Array;
    this.mesh.count = 0;
  }

  add(x: number, y: number, z: number, w: number, len: number, yaw: number): void {
    const a = this.arr;
    const o = this.head * 16;
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    a[o] = c * w;
    a[o + 1] = 0;
    a[o + 2] = -s * w;
    a[o + 3] = 0;
    a[o + 4] = 0;
    a[o + 5] = 1;
    a[o + 6] = 0;
    a[o + 7] = 0;
    a[o + 8] = s * len;
    a[o + 9] = 0;
    a[o + 10] = c * len;
    a[o + 11] = 0;
    a[o + 12] = x;
    a[o + 13] = y;
    a[o + 14] = z;
    a[o + 15] = 1;
    this.head = (this.head + 1) % this.cap;
    if (this.n < this.cap) this.n++;
    this.mesh.count = this.n;
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

/** Tall dithered beams marking objectives. */
export class BeamBatch {
  readonly mesh: THREE.InstancedMesh;
  private arr: Float32Array;
  private col: Float32Array;
  private colAttr: THREE.InstancedBufferAttribute;
  private n = 0;

  constructor(readonly cap = 12) {
    const g = new THREE.BoxGeometry(1, 1, 1);
    g.translate(0, 0.5, 0);
    this.mesh = new THREE.InstancedMesh(g, makeBeamMaterial(), cap);
    this.mesh.frustumCulled = false;
    this.arr = this.mesh.instanceMatrix.array as Float32Array;
    this.col = new Float32Array(cap * 3);
    this.colAttr = new THREE.InstancedBufferAttribute(this.col, 3);
    this.mesh.instanceColor = this.colAttr;
    this.mesh.count = 0;
  }
  begin(): void {
    this.n = 0;
  }
  add(x: number, y: number, z: number, w: number, h: number, hex: number): void {
    if (this.n >= this.cap) return;
    const o = this.n * 16;
    const a = this.arr;
    a.fill(0, o, o + 16);
    a[o] = w;
    a[o + 5] = h;
    a[o + 10] = w;
    a[o + 12] = x;
    a[o + 13] = y;
    a[o + 14] = z;
    a[o + 15] = 1;
    this.col[this.n * 3] = ((hex >> 16) & 255) / 255;
    this.col[this.n * 3 + 1] = ((hex >> 8) & 255) / 255;
    this.col[this.n * 3 + 2] = (hex & 255) / 255;
    this.n++;
  }
  end(): void {
    this.mesh.count = this.n;
    this.mesh.instanceMatrix.needsUpdate = true;
    this.colAttr.needsUpdate = true;
  }
}

/** One lit lens per signal head: a small emissive box that slides to the red / amber / green slot. */
export class TrafficLights {
  readonly mesh: THREE.InstancedMesh;
  private col: Float32Array;
  private colAttr: THREE.InstancedBufferAttribute;
  private last: Int8Array;
  private mat = new THREE.Matrix4();

  constructor(private city: City) {
    const b = new MeshBuilder();
    b.box(-0.5, -0.5, -0.5, 0.5, 0.5, 0.5, 0xffffff, 0xffffff, { emit: 1, paint: 1, cut: 0 });
    const n = city.tlights.length;
    this.mesh = new THREE.InstancedMesh(b.build(), makeWorldMaterial(false), n);
    this.mesh.frustumCulled = false;
    this.col = new Float32Array(n * 3);
    this.colAttr = new THREE.InstancedBufferAttribute(this.col, 3);
    this.mesh.instanceColor = this.colAttr;
    this.last = new Int8Array(n).fill(-1);
  }

  update(time: number): void {
    let dirty = false;
    const tl = this.city.tlights;
    for (let k = 0; k < tl.length; k++) {
      const t = tl[k];
      const st = this.city.light(t.i, t.j, t.axis, time);
      if (st === this.last[k]) continue;
      this.last[k] = st;
      dirty = true;
      // slot heights above the curb: red top, amber middle, green bottom
      const y = CURB_H + (st === 2 ? 4.45 : st === 1 ? 4.2 : 3.95);
      const e = this.mat.elements;
      this.mat.identity();
      // lens is wide across the traffic axis' faces, thin in the other direction
      e[0] = t.axis === 0 ? 0.56 : 0.34;
      e[5] = 0.2;
      e[10] = t.axis === 0 ? 0.34 : 0.56;
      e[12] = t.hx;
      e[13] = y;
      e[14] = t.hz;
      this.mesh.setMatrixAt(k, this.mat);
      this.col[k * 3] = st === 0 ? 0.2 : 1;
      this.col[k * 3 + 1] = st === 0 ? 1 : st === 1 ? 0.8 : 0.15;
      this.col[k * 3 + 2] = st === 0 ? 0.4 : 0.1;
    }
    if (dirty) {
      this.colAttr.needsUpdate = true;
      this.mesh.instanceMatrix.needsUpdate = true;
    }
  }
}
