import * as THREE from 'three';
import { Geo, hex, type Col } from './geo';
import { MAXL, SKY_GLSL, SKY_U, U, pickU, worldMat } from './mats';
import { T } from './tiles';
import { rand } from './util';
import type { City } from './city';

export const enum S { Disc, Glow, Smoke, Square, Ring }

interface P { x: number; y: number; z: number; vx: number; vy: number; vz: number; s0: number; s1: number; t: number; life: number; r: number; g: number; b: number; a: number; shape: S; grav: number; drag: number; sx: number; sy: number; sz: number; add: boolean }

class Batch {
  geo = new THREE.InstancedBufferGeometry();
  a: Float32Array; b: Float32Array; c: Float32Array;
  n = 0;
  constructor(readonly cap: number, scene: THREE.Scene, add: boolean) {
    this.a = new Float32Array(cap * 4); this.b = new Float32Array(cap * 4); this.c = new Float32Array(cap * 4);
    this.geo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
    this.geo.setIndex([0, 1, 2, 0, 2, 3]);
    for (const [k, v] of [['iA', this.a], ['iB', this.b], ['iC', this.c]] as const) this.geo.setAttribute(k, new THREE.InstancedBufferAttribute(v, 4).setUsage(THREE.DynamicDrawUsage));
    const m = new THREE.Mesh(this.geo, new THREE.ShaderMaterial({
      uniforms: pickU(...SKY_U), depthWrite: false, transparent: true, side: THREE.DoubleSide,
      blending: THREE.CustomBlending, blendSrc: add ? THREE.OneFactor : THREE.SrcAlphaFactor, blendDst: add ? THREE.OneFactor : THREE.OneMinusSrcAlphaFactor,
      blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: add ? THREE.OneFactor : THREE.OneMinusSrcAlphaFactor,
      vertexShader: /* glsl */ `attribute vec4 iA, iB, iC; varying vec2 vU; varying vec4 vC; varying float vS; varying vec3 vW; varying float vR;
void main(){ vU = position.xy; vC = iC; vS = iB.w; vR = fract(iA.x * 3.7 + iA.z * 1.3);
  vec3 R = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), Up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 p;
  if (dot(iB.xyz, iB.xyz) > 1e-5) { vec3 d = iB.xyz; vec3 side = normalize(cross(d, iA.xyz - cameraPosition)); p = iA.xyz + d * position.y + side * position.x * iA.w; }
  else p = iA.xyz + (R * position.x + Up * position.y) * iA.w;
  vW = p; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`,
      fragmentShader: /* glsl */ `${SKY_GLSL} varying vec2 vU; varying vec4 vC; varying float vS; varying vec3 vW; varying float vR;
void main(){ float r = length(vU), a = vC.a;
  if (vS < 0.5) { if (r > 1.0) discard; }
  else if (vS < 1.5) { float g = max(1.0 - r, 0.0); a *= g * g; }
  else if (vS < 2.5) { vec2 q = floor(vU * 7.0) / 7.0; float n = vn(q * 2.2 + vR * 40.0) * 0.55 + (1.0 - length(q)) * 0.9; if (n < 0.42 + (1.0 - vC.a) * 0.35) discard; a *= 0.85; }
  else if (vS > 3.5) { a *= smoothstep(0.7, 0.85, r) * smoothstep(1.0, 0.9, r); }
  vec3 c = vC.rgb;
  ${add ? 'gl_FragColor = vec4(c * a * exp(-length(vW - uCam) * uFog * 0.7), 0.0);' : `if (vS > 1.5 && vS < 2.5) c *= 0.75 + 0.5 * (vU.y * 0.5 + 0.5);
  c *= length(uHor + uZen) * 0.55 + 0.12; gl_FragColor = vec4(applyFog(c, vW), a);`} }`,
    }));
    m.frustumCulled = false;
    m.renderOrder = add ? 70 : 60;
    scene.add(m);
  }
  push(x: number, y: number, z: number, s: number, dx: number, dy: number, dz: number, sh: number, r: number, g: number, b: number, a: number): void {
    if (this.n >= this.cap) return;
    const i = this.n++ * 4;
    this.a[i] = x; this.a[i + 1] = y; this.a[i + 2] = z; this.a[i + 3] = s;
    this.b[i] = dx; this.b[i + 1] = dy; this.b[i + 2] = dz; this.b[i + 3] = sh;
    this.c[i] = r; this.c[i + 1] = g; this.c[i + 2] = b; this.c[i + 3] = a;
  }
  flush(): void {
    this.geo.instanceCount = this.n;
    for (const k of ['iA', 'iB', 'iC']) { const a = this.geo.getAttribute(k) as THREE.InstancedBufferAttribute; a.clearUpdateRanges(); a.addUpdateRange(0, this.n * 4); a.needsUpdate = true; }
    this.n = 0;
  }
}

interface Chunk { x: number; y: number; z: number; vx: number; vy: number; vz: number; ax: number; ay: number; wx: number; wy: number; sx: number; sy: number; sz: number; t: number; c: Col }
interface Flash { x: number; y: number; z: number; r: number; c: Col; t: number; life: number }

/** Particles, tracers, decals, debris and the dynamic light pool. */
export class FX {
  private ps: P[] = [];
  private alpha: Batch;
  private add: Batch;
  private chunks: Chunk[] = [];
  private cm: THREE.InstancedMesh;
  private flashes: Flash[] = [];
  private req: { w: number; p: THREE.Vector4; c: THREE.Vector4; d: THREE.Vector3 }[] = [];
  private nReq = 0;
  private dg: THREE.BufferGeometry;
  private dp: Float32Array;
  private dc: Float32Array;
  private di = 0;
  private jets: { x: number; y: number; z: number; t: number }[] = [];
  private static ND = 1400;
  focus = new THREE.Vector3();

  constructor(scene: THREE.Scene, private city: City) {
    this.alpha = new Batch(1400, scene, false);
    this.add = new Batch(2600, scene, true);
    const g = new Geo();
    g.box(-0.5, -0.5, -0.5, 0.5, 0.5, 0.5, { side: T.white });
    this.cm = new THREE.InstancedMesh(g.build(), worldMat({}), 220);
    this.cm.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(220 * 3), 3);
    this.cm.castShadow = true;
    this.cm.frustumCulled = false;
    scene.add(this.cm);
    const N = FX.ND;
    this.dp = new Float32Array(N * 12); this.dc = new Float32Array(N * 16);
    this.dg = new THREE.BufferGeometry();
    this.dg.setAttribute('position', new THREE.BufferAttribute(this.dp, 3).setUsage(THREE.DynamicDrawUsage));
    this.dg.setAttribute('c', new THREE.BufferAttribute(this.dc, 4).setUsage(THREE.DynamicDrawUsage));
    const idx = new Uint16Array(N * 6);
    for (let i = 0; i < N; i++) idx.set([i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3], i * 6);
    this.dg.setIndex(new THREE.BufferAttribute(idx, 1));
    const dm = new THREE.Mesh(this.dg, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide, uniforms: pickU(...SKY_U),
      blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
      vertexShader: 'attribute vec4 c; varying vec4 vC; varying vec3 vW; void main(){ vC = c; vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }',
      fragmentShader: `${SKY_GLSL} varying vec4 vC; varying vec3 vW; void main(){ if (vC.a < 0.01) discard; gl_FragColor = vec4(applyFog(vC.rgb * (length(uHor + uZen) * 0.5 + 0.1), vW), vC.a * (0.8 + 0.2 * vn(vW.xz * 6.0))); }`,
    }));
    dm.frustumCulled = false;
    dm.renderOrder = 55;
    scene.add(dm);
    for (let i = 0; i < 40; i++) this.req.push({ w: 0, p: new THREE.Vector4(), c: new THREE.Vector4(), d: new THREE.Vector3() });
  }

  part(o: Partial<P> & { x: number; y: number; z: number }): void {
    if (this.ps.length > 2200) return;
    this.ps.push({ vx: 0, vy: 0, vz: 0, s0: 0.2, s1: 0.2, t: 0, life: 0.5, r: 1, g: 1, b: 1, a: 1, shape: S.Disc, grav: 0, drag: 0, sx: 0, sy: 0, sz: 0, add: false, ...o });
  }
  light(x: number, y: number, z: number, r: number, c: Col, k = 1, cone = -2, dx = 0, dy = -1, dz = 0): void {
    if (this.nReq >= this.req.length) return;
    const q = this.req[this.nReq++];
    const d = Math.hypot(x - this.focus.x, y - this.focus.y, z - this.focus.z);
    q.w = (r * (0.3 + k)) / (12 + d);
    q.p.set(x, y, z, r);
    q.c.set(c[0] * k, c[1] * k, c[2] * k, cone);
    q.d.set(dx, dy, dz);
  }
  flash(x: number, y: number, z: number, r: number, c: Col, life: number): void {
    this.flashes.push({ x, y, z, r, c, t: 0, life });
  }
  /** flat ground mark: quad corners computed from centre, half sizes and yaw */
  decal(x: number, y: number, z: number, w: number, l: number, yaw: number, c: Col, a: number): void {
    const s = Math.sin(yaw), k = Math.cos(yaw), i = this.di++ % FX.ND;
    const f = (u: number, v: number, n: number): void => { const o = (i * 4 + n) * 3; this.dp[o] = x + u * w * k + v * l * s; this.dp[o + 1] = y + 0.015; this.dp[o + 2] = z - u * w * s + v * l * k; this.dc.set([c[0], c[1], c[2], a], (i * 4 + n) * 4); };
    f(-1, -1, 0); f(1, -1, 1); f(1, 1, 2); f(-1, 1, 3);
    this.dg.getAttribute('position').needsUpdate = true;
    this.dg.getAttribute('c').needsUpdate = true;
  }
  chunk(x: number, y: number, z: number, c: Col, n: number, v: number, s: number, vx = 0, vz = 0): void {
    for (let i = 0; i < n; i++) {
      if (this.chunks.length >= 220) this.chunks.shift();
      this.chunks.push({ x: x + rand(-0.2, 0.2), y: y + rand(0, 0.3), z: z + rand(-0.2, 0.2), vx: vx + rand(-v, v), vy: rand(v * 0.4, v * 1.3), vz: vz + rand(-v, v), ax: rand(0, 6), ay: rand(0, 6), wx: rand(-14, 14), wy: rand(-14, 14), sx: s * rand(0.3, 1.3), sy: s * rand(0.2, 0.7), sz: s * rand(0.3, 1.3), t: rand(5, 9), c });
    }
  }
  sparks(x: number, y: number, z: number, nx: number, ny: number, nz: number, n = 8): void {
    for (let i = 0; i < n; i++) { const v = rand(2, 8); this.part({ x, y, z, vx: nx * v + rand(-3, 3), vy: ny * v + rand(0, 4), vz: nz * v + rand(-3, 3), s0: 0.03, s1: 0.01, life: rand(0.15, 0.45), r: 6, g: 3, b: 0.8, grav: 14, shape: S.Square, add: true, sx: 0.02 }); }
  }
  dust(x: number, y: number, z: number, n: number, c: Col, s = 0.5, v = 1.5): void {
    for (let i = 0; i < n; i++) this.part({ x: x + rand(-0.3, 0.3), y: y + 0.1, z: z + rand(-0.3, 0.3), vx: rand(-v, v), vy: rand(0.2, v), vz: rand(-v, v), s0: s * 0.4, s1: s * rand(1, 1.8), life: rand(0.5, 1.2), r: c[0], g: c[1], b: c[2], a: 0.7, shape: S.Smoke, drag: 2 });
  }
  blood(x: number, y: number, z: number, dx: number, dz: number, n = 10): void {
    for (let i = 0; i < n; i++) this.part({ x, y, z, vx: dx * rand(1, 5) + rand(-1.5, 1.5), vy: rand(0, 3), vz: dz * rand(1, 5) + rand(-1.5, 1.5), s0: rand(0.03, 0.08), s1: 0.02, life: rand(0.3, 0.6), r: 0.55, g: 0.01, b: 0.02, grav: 12, shape: S.Square });
    this.part({ x, y, z, vx: dx, vz: dz, s0: 0.1, s1: 0.4, life: 0.25, r: 0.6, g: 0.02, b: 0.03, a: 0.8, shape: S.Smoke });
    const gy = this.city.groundY(x + dx, z + dz, y);
    for (let i = 0; i < 3; i++) { const s = rand(0.08, 0.28); this.decal(x + dx * rand(0.3, 2) + rand(-0.4, 0.4), gy, z + dz * rand(0.3, 2) + rand(-0.4, 0.4), s, s * rand(0.6, 1.4), rand(0, 6), [0.28, 0.006, 0.012], 0.85); }
  }
  muzzle(x: number, y: number, z: number, dx: number, dy: number, dz: number, k = 1): void {
    this.part({ x: x + dx * 0.12, y: y + dy * 0.12, z: z + dz * 0.12, s0: 0.26 * k, s1: 0.1, life: 0.05, r: 9, g: 6, b: 2.4, shape: S.Glow, add: true });
    this.part({ x: x + dx * 0.3 * k, y: y + dy * 0.3 * k, z: z + dz * 0.3 * k, s0: 0.07 * k, s1: 0.03, life: 0.045, r: 10, g: 7, b: 3, shape: S.Disc, add: true, sx: dx * 0.32 * k, sy: dy * 0.32 * k, sz: dz * 0.32 * k });
    this.part({ x: x + dx * 0.3, y: y + dy * 0.3, z: z + dz * 0.3, vx: dx * 1.5, vy: 0.5, vz: dz * 1.5, s0: 0.08, s1: 0.35 * k, life: 0.5, r: 0.7, g: 0.7, b: 0.75, a: 0.35, shape: S.Smoke, drag: 3 });
    this.flash(x, y, z, 9 * k, [3.4, 2.1, 0.9], 0.06);
  }
  tracer(ax: number, ay: number, az: number, bx: number, by: number, bz: number): void {
    const l = Math.hypot(bx - ax, by - ay, bz - az) || 1, dx = (bx - ax) / l, dy = (by - ay) / l, dz = (bz - az) / l, v = 260, t = Math.min(l / v, 0.4), h = Math.min(2.2, l * 0.25);
    this.part({ x: ax + dx * h, y: ay + dy * h, z: az + dz * h, vx: dx * v, vy: dy * v, vz: dz * v, s0: 0.022, s1: 0.022, life: Math.max(0.03, t - h / v), r: 6, g: 4, b: 1.6, shape: S.Square, add: true, sx: dx * h, sy: dy * h, sz: dz * h });
    this.part({ x: (ax + bx) / 2, y: (ay + by) / 2, z: (az + bz) / 2, s0: 0.012, s1: 0.004, life: 0.09, r: 0.9, g: 0.7, b: 0.5, a: 0.5, shape: S.Square, add: true, sx: (dx * l) / 2, sy: (dy * l) / 2, sz: (dz * l) / 2 });
  }
  explosion(x: number, y: number, z: number, k = 1): void {
    this.flash(x, y + 1.5, z, 34 * k, [7, 3.4, 1.1], 0.7);
    this.part({ x, y: y + 1, z, s0: 3 * k, s1: 7 * k, life: 0.12, r: 9, g: 7, b: 4, shape: S.Glow, add: true });
    for (let i = 0; i < 26 * k; i++) { const a = rand(0, 6.28), u = rand(0.1, 1), v = rand(2, 9) * k; this.part({ x, y: y + 0.7, z, vx: Math.cos(a) * v * u, vy: rand(1, 8) * k, vz: Math.sin(a) * v * u, s0: rand(0.6, 1.3) * k, s1: rand(1.6, 2.8) * k, life: rand(0.35, 0.85), r: 5, g: rand(1.2, 2.6), b: 0.35, a: 0.9, shape: S.Smoke, drag: 3.2, add: true }); }
    for (let i = 0; i < 22 * k; i++) { const v = 4 * k, d = rand(0.02, 0.09); this.part({ x: x + rand(-1, 1), y: y + rand(0.5, 2), z: z + rand(-1, 1), vx: rand(-v, v), vy: rand(1.5, 5), vz: rand(-v, v), s0: 0.8 * k, s1: rand(2.2, 4.2) * k, life: rand(1.4, 3.2), r: d, g: d, b: d * 1.1, a: 0.9, shape: S.Smoke, drag: 1.6 }); }
    for (let i = 0; i < 30 * k; i++) { const a = rand(0, 6.28), v = rand(6, 20); this.part({ x, y: y + 0.8, z, vx: Math.cos(a) * v, vy: rand(3, 14), vz: Math.sin(a) * v, s0: 0.07, s1: 0.02, life: rand(0.5, 1.2), r: 7, g: 3, b: 0.6, grav: 16, shape: S.Square, add: true }); }
    this.part({ x, y: y + 0.3, z, s0: 1, s1: 9 * k, life: 0.28, r: 2.2, g: 1.6, b: 1, a: 0.6, shape: S.Ring, add: true });
    this.chunk(x, y + 0.6, z, [0.03, 0.03, 0.035], 14, 8 * k, 0.5);
    for (let i = 0; i < 5; i++) this.decal(x + rand(-1, 1), y, z + rand(-1, 1), rand(1, 2.2), rand(1, 2.2), rand(0, 6), [0.01, 0.01, 0.012], 0.55);
  }
  fire(x: number, y: number, z: number, k: number): void {
    if (Math.random() < 0.7) this.part({ x: x + rand(-0.4, 0.4) * k, y, z: z + rand(-0.4, 0.4) * k, vx: rand(-0.3, 0.3), vy: rand(1.5, 3.2), vz: rand(-0.3, 0.3), s0: rand(0.3, 0.55) * k, s1: 0.08, life: rand(0.3, 0.6), r: 4.5, g: rand(1, 2), b: 0.25, a: 0.9, shape: S.Smoke, add: true });
    if (Math.random() < 0.3) this.smoke(x, y + 0.8, z, k, 0.03);
  }
  smoke(x: number, y: number, z: number, k: number, d: number): void {
    this.part({ x, y, z, vx: rand(-0.4, 0.4), vy: rand(1.2, 2.4), vz: rand(-0.4, 0.4), s0: 0.25 * k, s1: rand(0.9, 1.7) * k, life: rand(1, 2), r: d, g: d, b: d, a: 0.65, shape: S.Smoke });
  }
  jet(x: number, y: number, z: number): void {
    this.jets.push({ x, y, z, t: 25 });
  }
  corona(x: number, y: number, z: number, s: number, c: Col, k: number): void {
    this.add.push(x, y, z, s, 0, 0, 0, S.Glow, c[0] * k, c[1] * k, c[2] * k, 1);
  }

  update(dt: number, cam: THREE.Vector3, rain: number): void {
    for (const j of this.jets) { j.t -= dt; for (let i = 0; i < 3; i++) this.part({ x: j.x, y: j.y + 0.2, z: j.z, vx: rand(-0.7, 0.7), vy: rand(9, 12), vz: rand(-0.7, 0.7), s0: 0.1, s1: 0.35, life: 1.6, r: 0.75, g: 0.88, b: 1, a: 0.6, grav: 11, shape: S.Smoke }); }
    this.jets = this.jets.filter((j) => j.t > 0);
    if (rain > 0.15) for (let i = 0; i < 260 * rain; i++) {
      const x = cam.x + rand(-22, 22), z = cam.z + rand(-22, 22), y = cam.y + rand(-6, 12);
      this.add.push(x, y, z, 0.008, 0.04, 0.42, 0, S.Square, 0.25, 0.3, 0.42, 0.7 * rain);
      if (i % 4 === 0) { const g = this.city.groundY(x, z, 2); this.add.push(x, g + 0.03, z, rand(0.03, 0.09), 0, 0, 0, S.Ring, 0.3, 0.36, 0.5, 0.6); }
    }
    let n = 0;
    for (const p of this.ps) {
      p.t += dt;
      if (p.t >= p.life) continue;
      this.ps[n++] = p;
      const k = Math.max(0, 1 - p.drag * dt);
      p.vx *= k; p.vz *= k; p.vy = p.vy * k - p.grav * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      const u = p.t / p.life, s = p.s0 + (p.s1 - p.s0) * Math.sqrt(u), a = p.a * (1 - u * u);
      (p.add ? this.add : this.alpha).push(p.x, p.y, p.z, s, p.sx, p.sy, p.sz, p.shape, p.r, p.g, p.b, a);
    }
    this.ps.length = n;
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
    let c = 0;
    this.chunks = this.chunks.filter((h) => (h.t -= dt) > 0);
    for (const h of this.chunks) {
      if (h.wx || h.vy) {
        h.vy -= 18 * dt; h.x += h.vx * dt; h.y += h.vy * dt; h.z += h.vz * dt; h.ax += h.wx * dt; h.ay += h.wy * dt;
        const g = this.city.groundY(h.x, h.z, h.y + 0.3) + h.sy * 0.5;
        if (h.y < g) { h.y = g; if (Math.abs(h.vy) < 1.6) { h.vy = h.vx = h.vz = h.wx = h.wy = 0; h.ax = 0; } else { h.vy *= -0.35; h.vx *= 0.6; h.vz *= 0.6; h.wx *= 0.5; h.wy *= 0.5; } }
      }
      const k = Math.min(1, h.t);
      M.compose(v.set(h.x, h.y, h.z), q.setFromEuler(e.set(h.ax, h.ay, 0)), sc.set(h.sx * k, h.sy * k, h.sz * k));
      this.cm.setMatrixAt(c, M);
      this.cm.instanceColor!.setXYZ(c++, h.c[0], h.c[1], h.c[2]);
    }
    this.cm.count = c;
    this.cm.instanceMatrix.needsUpdate = true;
    this.cm.instanceColor!.needsUpdate = true;
    for (const f of this.flashes) { f.t += dt; const k = Math.max(0, 1 - f.t / f.life); this.light(f.x, f.y, f.z, f.r, f.c, k * k + 0.01); }
    this.flashes = this.flashes.filter((f) => f.t < f.life);
  }
  /** call once everything has queued its coronas and lights for this frame */
  flush(): void {
    this.add.flush();
    this.alpha.flush();
    const l = this.req.slice(0, this.nReq).sort((a, b) => b.w - a.w);
    for (let i = 0; i < MAXL; i++) {
      if (i < l.length) { U.uLP.value[i].copy(l[i].p); U.uLC.value[i].copy(l[i].c); U.uLD.value[i].copy(l[i].d); } else U.uLP.value[i].w = 0;
    }
    this.nReq = 0;
  }
  cityCoronas(cam: THREE.Vector3, fwd: THREE.Vector3): void {
    const n = U.uNight.value;
    if (n < 0.05) return;
    const b = Math.sin(U.uTime.value * 3) > 0 ? 1 : 0.1;
    for (const c of this.city.coronas) {
      if (c.owner && !c.owner.alive) continue;
      const dx = c.x - cam.x, dy = c.y - cam.y, dz = c.z - cam.z;
      if (dx * fwd.x + dy * fwd.y + dz * fwd.z < 0) continue;
      const d = Math.hypot(dx, dz);
      if (d > 420 && !c.blink) continue;
      this.add.push(c.x, c.y, c.z, c.s * (0.8 + Math.min(d, 260) * 0.004), 0, 0, 0, S.Glow, c.c[0], c.c[1], c.c[2], n * (c.blink ? b : 0.75));
    }
  }
}
export const chex = hex;
