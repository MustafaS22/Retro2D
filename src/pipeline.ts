import * as THREE from 'three';
import { SKY_GLSL, SKY_U, pickU } from './mats';

/** fixed set of display colours in hue ramps: the whole game is drawn with these */
const PAL = `08060f 14101f 221c33 352d4a 4d4566 6d6685 9590a8 bdbacb e2e0e8 ffffff
0b1030 141d52 1e3380 2f55b5 4a84dd 7ab4f0 b0dcf8
1c0b38 34125c 55208a 7f35bb ab5ce0 d294f2
3a0a35 6b1250 a81c6c e0338a ff64ad ffa3cc
4a0d1a 7d1722 b8262c e8483a ff7a4a ffa86a ffd09a
3a2015 5f3820 8a5630 b57c48 d9a86c f0d29a fbeec8
6b4a08 b07c10 f0b01c ffe04a
0d2618 17462a 267038 459a40 7cc650 bfe880
062c33 0c5058 128088 1fb5b4 4fe6dc a8fbf0
5a5248 857a6a b0a492 d6ccb8
4a2a3a 7a4555 a8626e cc8a90 e8b4b0 f8d8d0
0a2038 123a58 24607c 5090a4 8cc0cc
2c2c34 44464e 62666e 868a90
3c1e1a 6c3826 94543a be7a54 dfa07a f3c6a2`.trim().split(/\s+/).map((h) => new THREE.Vector3(parseInt(h.slice(0, 2), 16) / 255, parseInt(h.slice(2, 4), 16) / 255, parseInt(h.slice(4, 6), 16) / 255));

const VS = 'varying vec2 vU; void main(){ vU = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const DEPTH = /* glsl */ `
uniform sampler2D tDepth; uniform mat4 uIP; uniform mat4 uP; uniform vec2 uRes;
vec3 vpos(vec2 u){ float z = texture2D(tDepth, u).r; vec4 p = uIP * vec4(vec3(u, z) * 2.0 - 1.0, 1.0); return p.xyz / p.w; }
float bayer(vec2 p){ vec2 q = mod(floor(p), 4.0); float a = mod(q.x, 2.0), b = mod(q.y, 2.0), c = floor(q.x * 0.5), d = floor(q.y * 0.5);
  return (abs(a - b) * 8.0 + b * 4.0 + abs(c - d) * 2.0 + d + 0.5) / 16.0; }`;

/** scene -> AO -> resolve (AO + wet reflections + ink edge) -> bloom -> composite with nearest upscale */
export class Pipeline {
  readonly renderer: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(62, 1, 0.25, 2600);
  /** target internal height in pixels: the size of a "pixel" */
  pixelH = 180;
  scale = 2;
  exposure = 1;
  hurt = 0;
  gray = 0;
  flash = 0;
  fade = 0;
  speed = 0;
  private rt!: THREE.WebGLRenderTarget;
  private ao!: THREE.WebGLRenderTarget;
  private res!: THREE.WebGLRenderTarget;
  private mips: THREE.WebGLRenderTarget[] = [];
  private quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  private qs = new THREE.Scene();
  private qc = new THREE.Camera();
  private mAO: THREE.ShaderMaterial;
  private mRes: THREE.ShaderMaterial;
  private mDown: THREE.ShaderMaterial;
  private mUp: THREE.ShaderMaterial;
  private mOut: THREE.ShaderMaterial;
  private mBlit: THREE.ShaderMaterial;
  private fin!: THREE.WebGLRenderTarget;
  samples = 0;
  /** 0 = posterise only, 1 = snap to the fixed palette */
  palette = 1;

  constructor(host: HTMLElement) {
    this.renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance', stencil: false, depth: false });
    const r = this.renderer;
    r.toneMapping = THREE.NoToneMapping;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.BasicShadowMap;
    r.info.autoReset = false;
    host.appendChild(r.domElement);
    this.quad.frustumCulled = false;
    this.qs.add(this.quad);
    const mk = (fs: string, u: Record<string, THREE.IUniform>, extra: Partial<THREE.ShaderMaterialParameters> = {}): THREE.ShaderMaterial =>
      new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: 'varying vec2 vU;\n' + fs, uniforms: u, depthTest: false, depthWrite: false, ...extra });
    const D = { tDepth: { value: null }, uIP: { value: new THREE.Matrix4() }, uP: { value: new THREE.Matrix4() }, uRes: { value: new THREE.Vector2() } };
    this.mAO = mk(`${DEPTH}
void main(){
  vec3 p = vpos(vU); if (-p.z > 160.0) { gl_FragColor = vec4(1.0); return; }
  vec3 n = normalize(cross(dFdx(p), dFdy(p)));
  float a0 = bayer(gl_FragCoord.xy) * 6.283, o = 0.0;
  float rad = 1.15;
  for (int i = 0; i < 9; i++) {
    float f = (float(i) + 0.6) / 9.0; float a = a0 + float(i) * 2.4;
    vec2 off = vec2(cos(a), sin(a)) * f * rad * uP[1][1] * 0.5 / max(-p.z, 1.2); off.x *= uRes.y / uRes.x;
    vec3 v = vpos(vU + off) - p; float l = length(v);
    o += max(dot(n, v / max(l, 0.001)) - 0.12, 0.0) * smoothstep(rad * 1.8, rad * 0.4, l);
  }
  gl_FragColor = vec4(clamp(1.0 - o / 9.0 * 2.3, 0.0, 1.0));
}`, D);
    this.mRes = mk(`${DEPTH} ${SKY_GLSL}
uniform sampler2D tCol; uniform sampler2D tAO; uniform mat4 uVInv; uniform mat4 uV; uniform float uInk;
void main(){
  vec4 c = texture2D(tCol, vU); vec3 p = vpos(vU); float dist = -p.z;
  vec2 h = 1.0 / uRes;
  float ao = (texture2D(tAO, vU + h * vec2(-1.5, -1.5)).r + texture2D(tAO, vU + h * vec2(1.5, -1.5)).r + texture2D(tAO, vU + h * vec2(-1.5, 1.5)).r + texture2D(tAO, vU + h * 1.5).r) * 0.25;
  vec3 col = c.rgb * mix(1.0, mix(0.34, 1.0, ao), smoothstep(160.0, 60.0, dist));
  // ink line where the surface behind is clearly further away: crisp pixel-art contours up close
  float zf = max(max(-vpos(vU + vec2(h.x, 0.0)).z, -vpos(vU - vec2(h.x, 0.0)).z), max(-vpos(vU + vec2(0.0, h.y)).z, -vpos(vU - vec2(0.0, h.y)).z));
  float e = step(0.6, (zf - dist) / (0.22 + dist * 0.055)) * step(dist, 60.0) * uInk;
  vec3 nc = cross(vpos(vU + vec2(h.x, 0.0)) - p, vpos(vU + vec2(0.0, h.y)) - p), nd = cross(p - vpos(vU - vec2(h.x, 0.0)), p - vpos(vU - vec2(0.0, h.y)));
  float cr = step(dot(normalize(nc), normalize(nd)), 0.72) * step(dist, 26.0) * (1.0 - e) * uInk;
  // people and cars are marked with alpha -1: lift them, and ring them with a solid line
  float act = step(c.a, -0.5), ring = 0.0;
  if (act < 0.5) for (int i = 0; i < 4; i++) { vec2 o = i == 0 ? vec2(h.x, 0.0) : i == 1 ? vec2(-h.x, 0.0) : i == 2 ? vec2(0.0, h.y) : vec2(0.0, -h.y); float nd2 = -vpos(vU + o).z; if (texture2D(tCol, vU + o).a < -0.5 && nd2 < dist + 0.3 && nd2 < 55.0) ring = 1.0; }
  e *= 1.0 - act; cr *= 1.0 - act * 0.5;
  col *= mix(1.0, 1.28, act * smoothstep(60.0, 20.0, dist));
  col *= (1.0 - 0.6 * e) * (1.0 - 0.22 * cr);
  float refl = c.a;
  if (refl > 0.02 && dist < 220.0) {
    vec3 wp = (uVInv * vec4(p, 1.0)).xyz;
    vec3 v = normalize(wp - uCam);
    float rip = uWet * 0.035 + 0.012;
    vec3 n = normalize(vec3((vn(wp.xz * 7.0 + uTime * 1.5) - 0.5) * rip, 1.0, (vn(wp.xz * 7.0 + 31.0 - uTime * 1.3) - 0.5) * rip));
    vec3 rd = reflect(v, n); rd.y = max(rd.y, 0.02);
    float fr = refl * mix(0.35, 1.0, pow(1.0 - max(dot(-v, n), 0.0), 3.0));
    vec3 vd = (uV * vec4(rd, 0.0)).xyz;
    float jit = bayer(gl_FragCoord.xy), t = 0.25 + dist * 0.015; vec3 hit = vec3(0.0); float ok = 0.0;
    float st = 0.35 + dist * 0.03; t += st * (0.3 + jit * 0.4);
    for (int i = 0; i < 26; i++) {
      vec3 q = p + vd * t; vec4 s = uP * vec4(q, 1.0); vec2 u = s.xy / s.w * 0.5 + 0.5;
      if (s.w < 0.1 || u.x < 0.0 || u.x > 1.0 || u.y > 1.0 || u.y < 0.0) break;
      float dz = -q.z + vpos(u).z;
      if (dz > 0.0 && dz < st * 2.2 + 0.6) {
        hit = texture2D(tCol, u).rgb; ok = smoothstep(0.0, 0.08, u.x) * smoothstep(1.0, 0.92, u.x) * smoothstep(1.0, 0.9, u.y); break;
      }
      t += st; st *= 1.16;
    }
    vec3 sky = skyCol(rd) * 0.85;
    col = mix(col, mix(sky, min(hit, vec3(6.0)), ok), clamp(fr, 0.0, 0.92));
  }
  col = mix(col, vec3(0.004, 0.003, 0.010), ring);
  gl_FragColor = vec4(col, step(900.0, dist));
}`, { ...D, ...pickU(...SKY_U), tCol: { value: null }, tAO: { value: null }, uVInv: { value: new THREE.Matrix4() }, uV: { value: new THREE.Matrix4() }, uInk: { value: 1 } });
    this.mDown = mk(`uniform sampler2D t; uniform vec2 h; uniform float first;
void main(){ vec3 c = vec3(0.0); 
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) { vec3 s = min(texture2D(t, vU + vec2(float(x), float(y)) * h).rgb, vec3(14.0)); 
    if (first > 0.5) { float l = max(s.r, max(s.g, s.b)); s *= smoothstep(0.85, 1.9, l); }
    c += s * (x == 0 ? 2.0 : 1.0) * (y == 0 ? 2.0 : 1.0); }
  gl_FragColor = vec4(c / 16.0, 1.0); }`, { t: { value: null }, h: { value: new THREE.Vector2() }, first: { value: 0 } });
    this.mUp = mk(`uniform sampler2D t; uniform vec2 h; uniform float k;
void main(){ vec3 c = vec3(0.0); for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) c += texture2D(t, vU + vec2(float(x), float(y)) * h).rgb * (x == 0 ? 2.0 : 1.0) * (y == 0 ? 2.0 : 1.0);
  gl_FragColor = vec4(c / 16.0 * k, 1.0); }`, { t: { value: null }, h: { value: new THREE.Vector2() }, k: { value: 1 } }, { blending: THREE.AdditiveBlending, transparent: true });
    this.mBlit = mk('uniform sampler2D t; void main(){ gl_FragColor = vec4(texture2D(t, vU).rgb, 1.0); }', { t: { value: null } });
    this.mOut = mk(`#define NPAL ${PAL.length}
uniform vec3 uPalC[NPAL]; uniform float uPal; uniform sampler2D tCol; uniform sampler2D tBloom; uniform vec2 uRes; uniform float uExp, uHurt, uGray, uFlash, uFade, uSpeed, uTime;
float bayer(vec2 p){ vec2 q = mod(floor(p), 4.0); float a = mod(q.x, 2.0), b = mod(q.y, 2.0), c = floor(q.x * 0.5), d = floor(q.y * 0.5);
  return (abs(a - b) * 8.0 + b * 4.0 + abs(c - d) * 2.0 + d + 0.5) / 16.0; }
vec3 aces(vec3 x){ return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0); }
void main(){
  vec2 px = floor(vU * uRes); vec2 u = (px + 0.5) / uRes; vec2 q = u - 0.5; float r2 = dot(q, q);
  vec3 c = texture2D(tCol, u).rgb; float sky = texture2D(tCol, u).a;
  // radial smear at the edges when moving very fast
  if (uSpeed > 0.01) { vec3 s = c; for (int i = 1; i < 6; i++) s += texture2D(tCol, u - q * r2 * uSpeed * float(i) * 0.055).rgb; c = s / 6.0; }
  c += texture2D(tBloom, u).rgb * 0.5;
  c *= uExp;
  // compress brightness by the strongest channel so neon keeps its hue instead of clipping to white
  c *= 0.92; float mx = max(max(c.r, c.g), max(c.b, 1e-4)); c = mix(aces(c), c / mx * aces(vec3(mx)), 0.72);
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(l), c, 1.16);
  c += vec3(-0.012, 0.0, 0.022) * (1.0 - smoothstep(0.0, 0.35, l)) + vec3(0.02, 0.006, -0.016) * smoothstep(0.5, 1.0, l);
  c = mix(c, vec3(l) * vec3(1.0, 0.86, 0.9), uGray);
  c *= 1.0 - r2 * 0.62;
  c = mix(c, vec3(0.75, 0.02, 0.05), clamp(uHurt * smoothstep(0.12, 0.55, r2), 0.0, 0.6));
  c = mix(c, vec3(1.0, 0.95, 0.85), uFlash);
  c = pow(max(c, 0.0), vec3(1.0 / 2.2));
  float b = bayer(px) - 0.5;
  if (uPal > 0.5) {
    // nearest palette entry in a luma-weighted space, with an ordered dither pushing between neighbours
    vec3 t = clamp(c + b * mix(0.014, 0.045, sky), 0.0, 1.0); float best = 9.0; vec3 o = t;
    for (int i = 0; i < NPAL; i++) { vec3 d = t - uPalC[i]; float m = dot(d * d, vec3(0.9, 1.5, 0.7)); float ld = dot(d, vec3(0.3, 0.59, 0.11)); m += ld * ld * 1.6; if (m < best) { best = m; o = uPalC[i]; } }
    c = o;
  } else c = floor(c * 11.0 + b + 0.5) / 11.0;
  gl_FragColor = vec4(c * (1.0 - uFade), 1.0);
}`, { uPalC: { value: PAL }, uPal: { value: 1 }, tCol: { value: null }, tBloom: { value: null }, uRes: { value: new THREE.Vector2() }, uExp: { value: 1 }, uHurt: { value: 0 }, uGray: { value: 0 }, uFlash: { value: 0 }, uFade: { value: 0 }, uSpeed: { value: 0 }, uTime: { value: 0 } });
  }

  resize(w = window.innerWidth, h = window.innerHeight): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    const W = Math.round(w * dpr), H = Math.round(h * dpr);
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(W, H, false);
    const el = this.renderer.domElement;
    el.style.width = w + 'px';
    el.style.height = h + 'px';
    this.scale = Math.max(1, Math.round(Math.min(H / this.pixelH, W / (this.pixelH * 0.9))));
    const rw = Math.max(2, Math.ceil(W / this.scale)), rh = Math.max(2, Math.ceil(H / this.scale));
    [this.rt, this.ao, this.res, this.fin, ...this.mips].forEach((t) => t?.dispose());
    this.rt?.depthTexture?.dispose();
    const hf = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false };
    const dt = new THREE.DepthTexture(rw, rh, THREE.UnsignedIntType);
    this.rt = new THREE.WebGLRenderTarget(rw, rh, { ...hf, minFilter: THREE.LinearFilter, depthBuffer: true, depthTexture: dt, samples: this.samples });
    this.ao = new THREE.WebGLRenderTarget(rw >> 1, rh >> 1, { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    this.res = new THREE.WebGLRenderTarget(rw, rh, hf);
    this.fin = new THREE.WebGLRenderTarget(rw, rh, { depthBuffer: false, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter });
    this.mips = [];
    for (let i = 1; i <= 6; i++) this.mips.push(new THREE.WebGLRenderTarget(Math.max(2, rw >> i), Math.max(2, rh >> i), hf));
    this.camera.aspect = W / H;
    this.camera.updateProjectionMatrix();
  }
  get height(): number {
    return this.rt.height;
  }

  private pass(m: THREE.ShaderMaterial, t: THREE.WebGLRenderTarget | null): void {
    this.quad.material = m;
    this.renderer.setRenderTarget(t);
    this.renderer.render(this.qs, this.qc);
  }

  render(): void {
    const r = this.renderer, cam = this.camera;
    r.info.reset();
    r.autoClear = true;
    r.setRenderTarget(this.rt);
    r.render(this.scene, cam);
    r.shadowMap.autoUpdate = true;
    r.autoClear = false;
    const dt = this.rt.depthTexture;
    for (const m of [this.mAO, this.mRes]) {
      m.uniforms.tDepth.value = dt;
      m.uniforms.uIP.value.copy(cam.projectionMatrixInverse);
      m.uniforms.uP.value.copy(cam.projectionMatrix);
      m.uniforms.uRes.value.set(this.rt.width, this.rt.height);
    }
    this.pass(this.mAO, this.ao);
    const u = this.mRes.uniforms;
    u.tCol.value = this.rt.texture;
    u.tAO.value = this.ao.texture;
    u.uVInv.value.copy(cam.matrixWorld);
    u.uV.value.copy(cam.matrixWorldInverse);
    this.pass(this.mRes, this.res);
    let src = this.res;
    this.mips.forEach((m, i) => {
      this.mDown.uniforms.t.value = src.texture;
      this.mDown.uniforms.h.value.set(1 / src.width, 1 / src.height);
      this.mDown.uniforms.first.value = i === 0 ? 1 : 0;
      this.pass(this.mDown, m);
      src = m;
    });
    for (let i = this.mips.length - 1; i > 0; i--) {
      const a = this.mips[i];
      this.mUp.uniforms.t.value = a.texture;
      this.mUp.uniforms.h.value.set(1 / a.width, 1 / a.height);
      this.mUp.uniforms.k.value = 0.85;
      this.pass(this.mUp, this.mips[i - 1]);
    }
    const o = this.mOut.uniforms;
    o.tCol.value = this.res.texture;
    o.tBloom.value = this.mips[0].texture;
    o.uRes.value.set(this.rt.width, this.rt.height);
    o.uExp.value = this.exposure;
    o.uHurt.value = this.hurt;
    o.uGray.value = this.gray;
    o.uFlash.value = this.flash;
    o.uFade.value = this.fade;
    o.uSpeed.value = this.speed;
    o.uPal.value = this.palette;
    // grade at the pixel-art resolution, then enlarge with hard edges
    this.pass(this.mOut, this.fin);
    this.mBlit.uniforms.t.value = this.fin.texture;
    this.pass(this.mBlit, null);
  }
}
