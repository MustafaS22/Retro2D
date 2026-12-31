import * as THREE from 'three';

/** Uniforms shared (by reference) between every material so one write updates all. */
export const U = {
  uSunDir: { value: new THREE.Vector3(0.4, 0.8, 0.3) },
  uSunCol: { value: new THREE.Vector3(1.05, 1.0, 0.9) },
  uShadowCol: { value: new THREE.Vector3(0.45, 0.4, 0.72) },
  uGlow: { value: 0 },
  uTime: { value: 0 },
  uCamRight: { value: new THREE.Vector3(1, 0, 0) },
  uCamUp: { value: new THREE.Vector3(0, 1, 0) },
  uCamFwd: { value: new THREE.Vector3(0, 0, -1) },
  uPlayer: { value: new THREE.Vector3() },
  uAtlas: { value: null as THREE.Texture | null },
  uShadowTint: { value: new THREE.Vector3(0.18, 0.1, 0.4) },
  uShadowAlpha: { value: 0.42 },
};

const BAYER = /* glsl */ `
float bayer4(vec2 p){
  vec2 q = mod(floor(p), 4.0);
  float a = mod(q.x, 2.0), b = mod(q.y, 2.0);
  float c = floor(q.x * 0.5), d = floor(q.y * 0.5);
  float v = abs(a - b) * 8.0 + b * 4.0 + abs(c - d) * 2.0 + d;
  return (v + 0.5) / 16.0;
}`;

const WORLD_VS = /* glsl */ `
attribute vec3 aFx; attribute float aCut;
varying float vCut;
varying vec3 vN; varying vec3 vCol; varying vec2 vUv; varying vec3 vFx; varying vec3 vW; varying vec3 vL; varying vec3 vInst;
void main(){
  vec4 p = vec4(position, 1.0);
  vec3 n = normal;
  vL = position;
  #ifdef USE_INSTANCING
    p = instanceMatrix * p;
    n = mat3(instanceMatrix) * n;
  #endif
  vec4 w = modelMatrix * p;
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * n);
  vCol = color;
  vUv = uv;
  vFx = aFx; vCut = aCut;
  #ifdef USE_INSTANCING_COLOR
    vInst = instanceColor;
  #else
    vInst = vec3(1.0);
  #endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const WORLD_FS = /* glsl */ `
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uShadowCol;
uniform float uGlow; uniform float uTime;
uniform vec3 uCamRight; uniform vec3 uCamUp; uniform vec3 uCamFwd; uniform vec3 uPlayer;
varying float vCut;
varying vec3 vN; varying vec3 vCol; varying vec2 vUv; varying vec3 vFx; varying vec3 vW; varying vec3 vL; varying vec3 vInst;
${BAYER}
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){
  #ifdef CUTAWAY
    // see-through only for surfaces that truly sit between camera and player, above head height
    if (vCut > 0.5 && vW.y > uPlayer.y + 1.3) {
      vec3 d = vW - uPlayer;
      float sx = dot(d, uCamRight);
      float sy = dot(d, uCamUp) - 0.9;
      float sd = -dot(d, uCamFwd);
      // tight ellipse around the character's screen position, soft dither falloff
      float r = length(vec2(sx / 2.5, sy / 3.0));
      float near = smoothstep(0.6, 2.4, sd);
      float k = (1.0 - smoothstep(0.35, 1.0, r)) * near;
      if (k > 0.0) {
        if (!gl_FrontFacing) discard;
        if (k > bayer4(gl_FragCoord.xy) * 0.92 + 0.04) discard;
      }
    }
  #endif
  vec3 n = normalize(vN);
  vec3 base = mix(vCol, vInst, clamp(vFx.z, 0.0, 1.0));
  vec3 emis = vec3(0.0);
  if (vFx.x > 0.5) {
    vec2 c = floor(vUv);
    vec2 f = fract(vUv);
    float win = step(0.2, f.x) * step(f.x, 0.8) * step(0.22, f.y) * step(f.y, 0.78);
    if (win > 0.5) {
      float r = h21(c);
      vec3 glass = mix(vec3(0.20, 0.28, 0.5), vec3(0.42, 0.62, 0.86), r);
      float lit = step(0.52, h21(c + 7.3));
      vec3 warm = mix(vec3(1.0, 0.84, 0.42), vec3(1.0, 0.58, 0.3), h21(c + 3.1));
      base = glass * (1.0 - 0.35 * uGlow * (1.0 - lit));
      emis = warm * lit * uGlow;
    }
  }
  if (vFx.y > 0.5) {
    if (vFx.y > 1.5) {
      float ph = step(0.5, fract(uTime * 3.2));
      float side = step(0.0, vL.x);
      base = mix(vec3(1.0, 0.12, 0.12), vec3(0.25, 0.45, 1.0), abs(side - ph));
      emis = base * 1.1;
    } else {
      emis = base * (0.28 + 0.9 * uGlow);
    }
  }
  float ndl = dot(n, uSunDir);
  float band = ndl > 0.5 ? 1.0 : (ndl > 0.12 ? 0.7 : (ndl > -0.3 ? 0.46 : 0.32));
  vec3 light = mix(uShadowCol, uSunCol, band);
  float ao = (abs(n.y) < 0.5 && vW.y < 1.0) ? 0.78 : 1.0;
  vec3 col = base * light * ao + emis;
  gl_FragColor = vec4(col, 1.0);
}`;

const WATER_VS = /* glsl */ `
varying vec3 vCol; varying vec3 vW;
void main(){
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vCol = color;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const WATER_FS = /* glsl */ `
uniform vec3 uSunCol; uniform vec3 uShadowCol; uniform float uGlow; uniform float uTime; uniform vec3 uSunDir;
varying vec3 vCol; varying vec3 vW;
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main(){
  vec2 p = vW.xz;
  float t = uTime;
  // two crossing stepped swells, domain-warped so the bands wobble like the reference's pixel water
  float w1 = sin(p.x * 0.42 + t * 0.9 + sin(p.y * 0.23 + t * 0.4) * 1.6);
  float w2 = sin(p.y * 0.55 - t * 0.7 + p.x * 0.11 + sin(p.x * 0.17 - t * 0.3) * 1.3);
  float w = (w1 + w2) * 0.5;
  vec3 col = vCol;
  col *= 1.0 + 0.13 * step(0.55, w);          // light crest bands
  col *= 1.0 - 0.14 * step(w, -0.62);         // darker troughs
  col = mix(col, vec3(0.85, 1.0, 1.0), 0.28 * step(0.93, w)); // thin foam-white crest lines
  // sun glitter: low sun => strong sparkles, high sun => sparse
  float low = clamp(1.0 - uSunDir.y * 1.25, 0.0, 1.0);
  vec2 cell = floor(p * 2.4);
  float tick = floor(t * 2.5 + h21(cell) * 6.0);
  float sp = h21(cell + tick * 1.7);
  float thr = 0.992 - 0.03 * low;
  float spark = step(thr, sp);
  vec3 light = mix(uShadowCol, uSunCol, 0.72) + 0.1 * uGlow;
  col = col * light;
  col += spark * mix(vec3(0.9, 0.97, 1.0), vec3(1.0, 0.78, 0.55), low) * (0.55 + 0.6 * low);
  // reflected warm tint toward sunset
  col += vec3(0.16, 0.05, 0.1) * low * step(0.2, w) * 0.5;
  gl_FragColor = vec4(col, 1.0);
}`;

const SPRITE_VS = /* glsl */ `
attribute vec4 aFrame; attribute vec4 aTint;
uniform vec3 uCamRight;
varying vec2 vUv; varying vec4 vTint;
void main(){
  vec3 c = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
  float sx = instanceMatrix[0][0];
  float sy = instanceMatrix[1][1];
  vec3 w = c + uCamRight * (position.x * sx) + vec3(0.0, 1.0, 0.0) * (position.y * sy);
  vUv = aFrame.xy + uv * aFrame.zw;
  vTint = aTint;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`;

const SPRITE_FS = /* glsl */ `
uniform sampler2D uAtlas; uniform vec3 uSunCol; uniform vec3 uShadowCol; uniform float uGlow;
varying vec2 vUv; varying vec4 vTint;
void main(){
  vec4 t = texture2D(uAtlas, vUv);
  if (t.a < 0.5) discard;
  vec3 col = mix(t.rgb, vTint.rgb, vTint.a);
  vec3 light = mix(uShadowCol, uSunCol, 0.72) + 0.12 * uGlow;
  gl_FragColor = vec4(col * light, 1.0);
}`;

const PART_VS = /* glsl */ `
attribute vec2 aP;
uniform vec3 uCamRight; uniform vec3 uCamUp;
varying vec3 vC; varying vec2 vP;
void main(){
  vec3 c = vec3(instanceMatrix[3][0], instanceMatrix[3][1], instanceMatrix[3][2]);
  float s = instanceMatrix[0][0];
  vec3 w = c + (uCamRight * position.x + uCamUp * position.y) * s;
  vC = instanceColor; vP = aP;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`;

const PART_FS = /* glsl */ `
uniform vec3 uSunCol; uniform vec3 uShadowCol;
varying vec3 vC; varying vec2 vP;
${BAYER}
void main(){
  if (vP.x < bayer4(gl_FragCoord.xy)) discard;
  vec3 light = mix(uShadowCol, uSunCol, 0.7);
  vec3 col = mix(vC * light, vC, vP.y);
  gl_FragColor = vec4(col, 1.0);
}`;

const SHADOW_VS = /* glsl */ `
void main(){ gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`;
const SHADOW_FS = /* glsl */ `
uniform vec3 uShadowTint; uniform float uShadowAlpha;
void main(){ gl_FragColor = vec4(uShadowTint, uShadowAlpha); }`;

const GLOW_VS = /* glsl */ `
attribute float aShape;
varying vec2 vUv; varying vec3 vC; varying float vS;
void main(){ vUv = uv; vC = instanceColor; vS = aShape; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`;
const GLOW_FS = /* glsl */ `
uniform float uGlow;
varying vec2 vUv; varying vec3 vC; varying float vS;
${BAYER}
void main(){
  float v;
  float x = vUv.x * 2.0 - 1.0;
  if (vS > 0.5) {
    // headlight cone: apex at uv.y = 1, widening and fading away from the car
    float t = 1.0 - vUv.y;
    float half_ = mix(0.10, 1.0, pow(t, 0.8));
    float side = 1.0 - smoothstep(0.35, 1.0, abs(x) / half_);
    float along = pow(1.0 - t, 1.5) * smoothstep(0.0, 0.06, t);
    v = side * along * 0.95;
  } else {
    // soft lamp pool: smooth falloff, tight core
    float d = length(vec2(x, vUv.y * 2.0 - 1.0));
    v = pow(clamp(1.0 - d, 0.0, 1.0), 1.7);
  }
  // 6-level ordered dither instead of hard bands
  float q = floor(v * 6.0 + bayer4(gl_FragCoord.xy)) / 6.0;
  if (q <= 0.0) discard;
  gl_FragColor = vec4(vC * q * uGlow, 1.0);
}`;

const BEAM_VS = /* glsl */ `
varying float vY; varying vec3 vC;
void main(){ vY = position.y; vC = instanceColor; gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`;
const BEAM_FS = /* glsl */ `
uniform float uTime;
varying float vY; varying vec3 vC;
${BAYER}
void main(){
  float stripe = step(0.5, fract(vY * 7.0 - uTime * 1.6));
  float a = (1.0 - vY) * (0.55 + 0.45 * stripe);
  if (a < bayer4(gl_FragCoord.xy)) discard;
  gl_FragColor = vec4(vC, 1.0);
}`;

const DECAL_VS = /* glsl */ `
void main(){ gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0); }`;
const DECAL_FS = /* glsl */ `
uniform vec3 uShadowTint;
void main(){ gl_FragColor = vec4(uShadowTint * 0.35, 0.62); }`;

/** flat dark tire-mark decals */
export function makeDecalMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: DECAL_VS,
    fragmentShader: DECAL_FS,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    uniforms: shared('uShadowTint'),
  });
}

export const BLIT_VS = /* glsl */ `
void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }`;
export const BLIT_FS = /* glsl */ `
uniform sampler2D tColor; uniform sampler2D tDepth;
uniform vec2 uRes; uniform float uScale; uniform float uEdge; uniform float uEdgeSoft; uniform float uLevels;
${BAYER}
void main(){
  vec2 px = floor(gl_FragCoord.xy / uScale);
  vec2 t = 1.0 / uRes;
  vec2 u0 = (px + 0.5) * t;
  vec3 c = texture2D(tColor, u0).rgb;
  float d = texture2D(tDepth, u0).r;
  float dn = min(min(texture2D(tDepth, u0 + vec2(t.x, 0.0)).r, texture2D(tDepth, u0 - vec2(t.x, 0.0)).r),
                 min(texture2D(tDepth, u0 + vec2(0.0, t.y)).r, texture2D(tDepth, u0 - vec2(0.0, t.y)).r));
  float dd = d - dn;
  float edge = step(uEdge, dd);
  // soft outline: low steps such as curbs and road edges, so the street grid reads clearly
  float soft = step(uEdgeSoft, dd) * (1.0 - edge);
  c = mix(c, c * vec3(0.30, 0.22, 0.50), edge * 0.94);
  c = mix(c, c * vec3(0.55, 0.45, 0.72), soft * 0.85);
  // gentle grade: slightly richer colour, soft vignette; much lighter dither so flat areas stay clean
  float lum = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(vec3(lum), c, 1.2);
  // filmic contrast + split tone: warm highlights, cool shadows
  c = c * c * (3.0 - 2.0 * c) * 0.35 + c * 0.65;
  c += vec3(0.035, 0.012, -0.03) * smoothstep(0.45, 1.0, lum) + vec3(-0.015, 0.0, 0.03) * (1.0 - smoothstep(0.0, 0.4, lum));
  vec2 q = (gl_FragCoord.xy / (uRes * uScale)) - 0.5;
  c *= 1.0 - 0.34 * dot(q, q) * 1.6;
  c += (bayer4(px) - 0.5) / uLevels * 0.4;
  c = floor(c * uLevels + 0.5) / uLevels;
  gl_FragColor = vec4(c, 1.0);
}`;

const shared = (...names: (keyof typeof U)[]): Record<string, THREE.IUniform> => {
  const o: Record<string, THREE.IUniform> = {};
  for (const n of names) o[n] = U[n] as THREE.IUniform;
  return o;
};

const worldCache: Record<string, THREE.ShaderMaterial> = {};
/** One shared program/material per variant: every instanced mesh reuses it. */
export function makeWorldMaterial(cutaway: boolean): THREE.ShaderMaterial {
  const key = cutaway ? 'cut' : 'plain';
  return (worldCache[key] ??= buildWorldMaterial(cutaway));
}

function buildWorldMaterial(cutaway: boolean): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: WORLD_VS,
    fragmentShader: WORLD_FS,
    vertexColors: true,
    side: THREE.DoubleSide,
    defines: cutaway ? { CUTAWAY: 1 } : {},
    uniforms: shared('uSunDir', 'uSunCol', 'uShadowCol', 'uGlow', 'uTime', 'uCamRight', 'uCamUp', 'uCamFwd', 'uPlayer'),
  });
}

export function makeWaterMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: WATER_VS,
    fragmentShader: WATER_FS,
    vertexColors: true,
    side: THREE.DoubleSide,
    uniforms: shared('uSunCol', 'uShadowCol', 'uGlow', 'uTime', 'uSunDir'),
  });
}

export function makeSpriteMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: SPRITE_VS,
    fragmentShader: SPRITE_FS,
    side: THREE.DoubleSide,
    uniforms: shared('uCamRight', 'uAtlas', 'uSunCol', 'uShadowCol', 'uGlow'),
  });
}

export function makeParticleMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: PART_VS,
    fragmentShader: PART_FS,
    side: THREE.DoubleSide,
    uniforms: shared('uCamRight', 'uCamUp', 'uSunCol', 'uShadowCol'),
  });
}

export function makeShadowMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: SHADOW_VS,
    fragmentShader: SHADOW_FS,
    transparent: true,
    depthWrite: false,
    side: THREE.FrontSide,
    uniforms: shared('uShadowTint', 'uShadowAlpha'),
  });
}

export function makeGlowMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: GLOW_VS,
    fragmentShader: GLOW_FS,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: shared('uGlow'),
  });
}

export function makeBeamMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: BEAM_VS,
    fragmentShader: BEAM_FS,
    side: THREE.DoubleSide,
    uniforms: shared('uTime'),
  });
}
