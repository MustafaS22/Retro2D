import * as THREE from 'three';
import { SKY_GLSL, SKY_U, U, pickU } from './mats';
import { clamp, lerp, smooth } from './util';

type K = [h: number, zen: number[], hor: number[], sun: number[], glow: number[], amb: number];
/** linear colours over the day; the look is warm vice sunset into violet neon night */
const KEYS: K[] = [
  [0, [0.008, 0.012, 0.045], [0.05, 0.032, 0.11], [0.16, 0.22, 0.5], [0.02, 0.02, 0.05], 0.55],
  [5, [0.012, 0.02, 0.07], [0.09, 0.05, 0.14], [0.16, 0.2, 0.42], [0.05, 0.02, 0.05], 0.55],
  [6.3, [0.09, 0.15, 0.4], [0.9, 0.42, 0.3], [2.2, 1.05, 0.55], [1.4, 0.6, 0.25], 0.8],
  [8, [0.1, 0.27, 0.68], [0.55, 0.66, 0.78], [3.4, 2.7, 1.9], [0.8, 0.6, 0.35], 1],
  [12, [0.07, 0.24, 0.68], [0.42, 0.62, 0.82], [4.0, 3.6, 3.0], [0.5, 0.45, 0.35], 1],
  [16, [0.09, 0.24, 0.62], [0.62, 0.62, 0.62], [4.0, 3.0, 1.9], [0.9, 0.6, 0.3], 1],
  [18, [0.08, 0.13, 0.5], [0.85, 0.46, 0.27], [3.7, 2.05, 1.1], [1.6, 0.7, 0.28], 0.9],
  [19, [0.05, 0.05, 0.3], [0.72, 0.25, 0.29], [1.6, 0.75, 0.55], [1.4, 0.42, 0.22], 0.75],
  [19.8, [0.025, 0.035, 0.15], [0.24, 0.1, 0.24], [0.22, 0.2, 0.45], [0.3, 0.06, 0.1], 0.65],
  [21, [0.01, 0.014, 0.055], [0.075, 0.04, 0.14], [0.16, 0.22, 0.5], [0.02, 0.02, 0.05], 0.55],
  [24, [0.008, 0.012, 0.045], [0.05, 0.032, 0.11], [0.16, 0.22, 0.5], [0.02, 0.02, 0.05], 0.55],
];

export class Sky {
  hour = 17.6;
  /** in-game hours per real second (one day = 24 min) */
  rate = 24 / (24 * 60);
  wetTarget = 0;
  rain = 0;
  private wxT = 150;
  exposure = 1;
  readonly sun = new THREE.DirectionalLight(0xffffff, 1);
  readonly hemi = new THREE.HemisphereLight(0xffffff, 0x554433, 1);
  readonly dome: THREE.Mesh;
  private envScene = new THREE.Scene();
  private pm: THREE.PMREMGenerator;
  private envRT: THREE.WebGLRenderTarget | null = null;
  private envHour = -9;
  private envT = 0;

  constructor(private scene: THREE.Scene, r: THREE.WebGLRenderer) {
    const mk = (dome: boolean): THREE.ShaderMaterial =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide, depthWrite: false, depthTest: dome,
        uniforms: pickU(...SKY_U),
        vertexShader: `varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0); gl_Position = ${dome ? 'p.xyww' : 'p'}; }`,
        fragmentShader: /* glsl */ `${SKY_GLSL} varying vec3 vD;
float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++){ s += a * vn(p); p = p * 2.03 + 17.0; a *= 0.5; } return s; }
void main(){
  vec3 d = normalize(vD); vec3 c = skyCol(d);
  if (d.y < 0.0) c = mix(c, c * 0.35, smoothstep(0.0, -0.25, d.y));
  ${dome ? `
  if (d.y > 0.0) {
    vec2 sp = d.xz / (d.y + 0.25);
    vec2 cell = floor(sp * 210.0); float st = h21(cell);
    c += vec3(0.8, 0.9, 1.0) * step(0.9974, st) * uNight * smoothstep(0.03, 0.3, d.y) * (0.5 + 0.5 * sin(uTime * 2.0 + st * 900.0)) * 0.9;
    vec2 cp = d.xz / (d.y + 0.16) * 1.15 + uTime * 0.0035;
    float n = fbm(cp * 1.6 + fbm(cp * 0.8) * 1.2);
    float cov = mix(0.50, 0.30, uWet);
    float cl = smoothstep(cov, cov + 0.17, n) * smoothstep(0.0, 0.14, d.y);
    float lit = smoothstep(cov + 0.02, cov + 0.26, fbm(cp * 1.6 + uSun.xz * 0.16 + fbm(cp * 0.8) * 1.2));
    float g = pow(max(dot(d, uSun), 0.0), 3.0);
    float dayl = smoothstep(0.15, 0.5, uSun.y) * (1.0 - uNight);
    vec3 cc = mix(uHor * 0.95 + uGlow * (0.18 + g * 0.8) + uZen * 0.4, uZen * 0.75 + uHor * 0.24, lit);
    cc = mix(cc, mix(vec3(1.5, 1.48, 1.44), vec3(0.72, 0.8, 0.94), lit) * mix(1.0, 0.45, uWet), dayl);
    cc = floor(cc * 28.0) / 28.0 * 0.35 + cc * 0.65;
    c = mix(c, cc, cl * 0.85);
    float sd = dot(d, uSun);
    float disc = smoothstep(0.9990, 0.9993, sd);
    c += (uNight > 0.6 ? vec3(0.8, 0.88, 1.0) * 1.3 : uGlow * 7.0 + vec3(1.2)) * disc * (1.0 - cl * 0.8);
  }` : ''}
  gl_FragColor = vec4(c, 0.0);
}`,
      });
    const g = new THREE.SphereGeometry(1, 48, 24);
    this.dome = new THREE.Mesh(g, mk(true));
    this.dome.frustumCulled = false;
    this.dome.renderOrder = 50; // after opaque: only fills empty pixels
    scene.add(this.dome);
    this.envScene.add(new THREE.Mesh(g, mk(false)));
    this.pm = new THREE.PMREMGenerator(r);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.06;
    scene.add(this.sun, this.sun.target, this.hemi);
  }

  get night(): number {
    return U.uNight.value;
  }

  update(dt: number, cam: THREE.Vector3, fwd: THREE.Vector3, shadowR: number): void {
    this.hour = (this.hour + this.rate * dt + 24) % 24;
    this.wxT -= dt;
    if (this.wxT < 0) {
      this.wetTarget = this.wetTarget > 0 ? 0 : 1;
      this.wxT = this.wetTarget ? 100 + Math.random() * 70 : 220 + Math.random() * 200;
    }
    this.rain += (this.wetTarget - this.rain) * Math.min(1, dt * 0.25);
    // streets dry far slower than the rain stops
    const w = U.uWet;
    w.value = clamp(w.value + (this.rain > 0.3 ? dt / 14 : -dt / 110), 0, 1);
    this.apply(cam, fwd, shadowR);
    this.envT -= dt;
    if (this.envT <= 0 || Math.abs(this.hour - this.envHour) > 0.5) {
      this.envT = 12;
      this.bakeEnv();
    }
  }

  apply(cam: THREE.Vector3, fwd: THREE.Vector3, R: number): void {
    const h = this.hour;
    let i = 0;
    while (i < KEYS.length - 2 && KEYS[i + 1][0] <= h) i++;
    const a = KEYS[i], b = KEYS[i + 1], t = clamp((h - a[0]) / (b[0] - a[0]), 0, 1);
    const mix = (k: 1 | 2 | 3 | 4, o: THREE.Color, s = 1): void => void o.setRGB(lerp(a[k][0], b[k][0], t) * s, lerp(a[k][1], b[k][1], t) * s, lerp(a[k][2], b[k][2], t) * s, THREE.LinearSRGBColorSpace);
    const gray = 1 - this.rain * 0.45;
    mix(1, U.uZen.value, gray);
    mix(2, U.uHor.value, gray);
    mix(4, U.uGlow.value, 1 - this.rain * 0.8);
    const night = 1 - smooth(5.6, 6.8, h) + smooth(18.2, 19.7, h);
    U.uNight.value = clamp(night, 0, 1);
    // sun arcs from the ocean (east) to the bay (west); at night the moon takes over the light
    const day = h > 5.9 && h < 19.35;
    const k = (h - 5.9) / 13.45;
    const el = day ? Math.sin(k * Math.PI) * 1.0 + 0.045 : 0.8;
    const az = day ? lerp(0.25, Math.PI + 0.35, k) : 2.2;
    const s = U.uSun.value.set(Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el) * 0.8 + 0.15).normalize();
    mix(3, this.sun.color);
    // cross-fade through the sunset hand-over so the light never pops
    const edge = clamp(Math.min(Math.abs(h - 5.9), Math.abs(h - 19.35)) * 5, 0, 1);
    this.sun.intensity = edge * (1 - this.rain * 0.75);
    const am = lerp(a[5], b[5], t);
    this.hemi.color.copy(U.uZen.value).multiplyScalar(0.9).add(new THREE.Color(U.uHor.value.r * 0.3, U.uHor.value.g * 0.3, U.uHor.value.b * 0.36));
    this.hemi.groundColor.copy(U.uHor.value).multiplyScalar(0.3);
    this.hemi.intensity = 1.5 * am + U.uNight.value * 1.6;
    U.uFog.value = 0.00085 + this.rain * 0.0022 + U.uNight.value * 0.0006;
    this.exposure = lerp(0.9, 1.5, U.uNight.value) * (1 + 0.15 * Math.max(0, 1 - Math.abs(h - 18.7) / 1.3));
    // shadow box ahead of the camera, snapped to texels so edges never crawl
    const f = new THREE.Vector3(fwd.x, 0, fwd.z).normalize().multiplyScalar(R * 0.62);
    const c = new THREE.Vector3(cam.x + f.x, 0, cam.z + f.z);
    const sc = this.sun.shadow.camera;
    if (sc.right !== R) {
      sc.left = sc.bottom = -R;
      sc.right = sc.top = R;
      sc.near = 1;
      sc.far = 700;
      sc.updateProjectionMatrix();
    }
    const q = new THREE.Matrix4().lookAt(s, new THREE.Vector3(), new THREE.Vector3(0, 1, 0));
    const inv = q.clone().invert(), tex = (2 * R) / 2048;
    c.applyMatrix4(inv);
    c.x = Math.round(c.x / tex) * tex;
    c.y = Math.round(c.y / tex) * tex;
    c.applyMatrix4(q);
    this.sun.target.position.copy(c);
    this.sun.position.copy(c).addScaledVector(s, 330);
    this.sun.target.updateMatrixWorld();
    this.dome.position.copy(cam);
  }

  private bakeEnv(): void {
    this.envHour = this.hour;
    const old = this.envRT;
    this.envRT = this.pm.fromScene(this.envScene, 0, 0.1, 10);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.75;
    old?.dispose();
  }
  clock(): string {
    const h = Math.floor(this.hour), m = Math.floor((this.hour - h) * 60);
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  }
}
