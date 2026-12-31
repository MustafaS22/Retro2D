import * as THREE from 'three';
import { T, TILE_PARAMS, buildTiles } from './tiles';

export const MAXL = 14;
/** One set of uniforms shared by reference between every material and post pass. */
export const U = {
  uTiles: { value: null as THREE.DataArrayTexture | null },
  uTP: { value: TILE_PARAMS },
  uLamp: { value: null as THREE.Texture | null },
  uLampRect: { value: new THREE.Vector4(-400, -400, 800, 800) },
  uNight: { value: 0 },
  uWet: { value: 0 },
  uTime: { value: 0 },
  uSun: { value: new THREE.Vector3(0, 1, 0) },
  uZen: { value: new THREE.Color() },
  uHor: { value: new THREE.Color() },
  uGlow: { value: new THREE.Color() },
  uFog: { value: 0.002 },
  uCam: { value: new THREE.Vector3() },
  uBones: { value: null as THREE.DataTexture | null },
  uLP: { value: Array.from({ length: MAXL }, () => new THREE.Vector4()) },
  uLC: { value: Array.from({ length: MAXL }, () => new THREE.Vector4()) },
  uLD: { value: Array.from({ length: MAXL }, () => new THREE.Vector3()) },
};
export type UMap = Record<string, THREE.IUniform>;

export const SKY_GLSL = /* glsl */ `
uniform vec3 uSun, uZen, uHor, uGlow, uCam; uniform float uFog, uNight, uTime, uWet;
vec3 skyCol(vec3 d){
  float h = max(d.y, 0.0);
  vec3 c = mix(uHor, uZen, 1.0 - exp(-h * 4.2));
  float g = max(dot(normalize(d + vec3(0.0, 0.02, 0.0)), uSun), 0.0);
  return c + uGlow * (pow(g, 5.0) * 0.30 + pow(g, 48.0) * 0.55);
}
vec3 applyFog(vec3 c, vec3 wp){
  vec3 v = wp - uCam; float l = length(v); vec3 d = v / max(l, 0.001);
  float f = 1.0 - exp(-pow(l * uFog, 1.35));
  f *= mix(1.0, 0.55, smoothstep(10.0, 130.0, wp.y));
  d.y = max(d.y, 0.0) * 0.4;
  return mix(c, skyCol(normalize(d)), clamp(f, 0.0, 1.0));
}
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }`;

const LIGHT_GLSL = /* glsl */ `
uniform sampler2D uLamp; uniform vec4 uLampRect;
uniform vec4 uLP[${MAXL}]; uniform vec4 uLC[${MAXL}]; uniform vec3 uLD[${MAXL}];
vec3 cityLight(vec3 wp, vec3 n){
  vec2 luv = (wp.xz + n.xz * 0.6 - uLampRect.xy) / uLampRect.zw;
  vec3 lamp = texture2D(uLamp, luv).rgb; lamp *= lamp;
  float up = clamp(n.y, 0.0, 1.0);
  vec3 r = lamp * 5.0 * uNight * mix(0.62, 1.0, up) * (1.0 - smoothstep(1.5, 13.0, wp.y));
  for (int i = 0; i < ${MAXL}; i++) {
    float rad = uLP[i].w; if (rad <= 0.0) continue;
    vec3 L = uLP[i].xyz - wp; float d = length(L); if (d > rad) continue; L /= d;
    float a = 1.0 - d / rad; a *= a;
    if (uLC[i].w > -1.5) a *= smoothstep(uLC[i].w, mix(uLC[i].w, 1.0, 0.55), dot(-L, uLD[i]));
    r += uLC[i].rgb * a * (0.25 + 0.75 * max(dot(n, L), 0.0));
  }
  return r;
}`;

export interface MatOpt {
  car?: boolean;
  side?: THREE.Side;
  sway?: boolean;
  /** people and cars: outlined and lifted off the background in post */
  actor?: boolean;
  /** people: vertices follow two bones read from a texture row per person, colours come from the same row */
  skin?: boolean;
}

const SKIN_GLSL = /* glsl */ `
attribute vec4 aBone; attribute float iRow; uniform highp sampler2D uBones;
vec4 btx(int x){ return texelFetch(uBones, ivec2(x, int(iRow + 0.5)), 0); }
vec3 bmul(float b, vec4 p){ int i = int(b + 0.5) * 3; return vec3(dot(btx(i), p), dot(btx(i + 1), p), dot(btx(i + 2), p)); }
vec3 skinned(vec4 p){ vec3 a = bmul(aBone.x, p); return aBone.z > 0.999 ? a : mix(bmul(aBone.y, p), a, aBone.z); }`;
/** shadow pass for skinned people */
export function skinDepth(): THREE.MeshDepthMaterial {
  const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  m.onBeforeCompile = (s): void => { s.uniforms.uBones = U.uBones; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + SKIN_GLSL).replace('#include <begin_vertex>', 'vec3 transformed = skinned(vec4(position, 1.0));').replace('#include <project_vertex>', '#include <project_vertex>\ngl_Position.z -= 0.0010; // thin legs: undo the constant bias so shadows meet the shoes'); };
  return m;
}

export function worldMat(o: MatOpt = {}): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, side: o.side ?? THREE.FrontSide, envMapIntensity: 1 });
  m.onBeforeCompile = (s): void => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>
${o.skin ? SKIN_GLSL + '\nvarying vec3 vRest; varying vec4 vAcc; varying float vSkin;' : 'attribute float aLayer; attribute float aEx;'} varying float vLayer; varying float vEx; varying vec2 vT; varying vec3 vWP; uniform float uTime;
${o.car ? 'attribute vec3 iPaint; attribute vec4 iState; varying vec3 vPaint; varying vec4 vState;' : ''}`)
      .replace('#include <beginnormal_vertex>', o.skin ? 'vec3 objectNormal = normalize(skinned(vec4(normal, 0.0)));' : '#include <beginnormal_vertex>')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
${o.skin ? `transformed = skinned(vec4(position, 1.0)); vLayer = ${T.white}.0; vEx = 0.0; vT = vec2(0.37); vRest = position; vAcc = btx(47); vSkin = abs(aBone.w) < 0.1 ? 1.0 : 0.0;
if (abs(aBone.w - 1.0) > 0.1) vAcc.w = 0.0;
if (aBone.w > -0.5) vColor.rgb *= btx(45 + int(aBone.w + 0.5)).rgb;` : 'vLayer = aLayer; vEx = aEx; vT = uv;'}
${o.car ? 'vPaint = iPaint; vState = iState;' : ''}
${o.sway ? `{ vec3 ip = vec3(0.0);
#ifdef USE_INSTANCING
 ip = instanceMatrix[3].xyz;
#endif
 float sw = sin(uTime * 1.3 + ip.x * 0.7 + ip.z * 0.4 + position.x * 0.4) * 0.018 * aEx; transformed.x += sw; transformed.z += sw * 0.6; }` : ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>
{ vec4 wq = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
wq = instanceMatrix * wq;
#endif
vWP = (modelMatrix * wq).xyz; }`);
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>
precision highp sampler2DArray;
uniform sampler2DArray uTiles; uniform vec4 uTP[${TILE_PARAMS.length}];
varying float vLayer; varying float vEx; varying vec2 vT; varying vec3 vWP;
${o.car ? 'varying vec3 vPaint; varying vec4 vState;' : ''}${o.skin ? 'varying vec3 vRest; varying vec4 vAcc; varying float vSkin;' : ''}
float gRef = 0.0; vec3 gEm = vec3(0.0); float gRough = 0.9; float gMetal = 0.0;
${SKY_GLSL}
${LIGHT_GLSL}
float ln(float d, float w, float f){ return (1.0 - smoothstep(w, w + f, abs(d))) * min(1.0, w * 2.0 / f + 0.25); }`)
      .replace('#include <map_fragment>', `
{
  int L = int(vLayer + 0.5);
  vec4 P = uTP[L];
  vec2 tuv = vT; bool isRoad = L == ${T.road}, isCross = L == ${T.cross};
  if (isRoad || isCross) tuv *= 0.25;
  vec4 tx = texture(uTiles, vec3(tuv, float(L)), 0.9); // softer mip: fine grain only reads as noise at this pixel size
  vec3 alb = tx.rgb;
  gRough = P.x; gMetal = P.y;
  if (isRoad || isCross) {
    float hw = vColor.r * 16.0; float u = vT.x, v = vT.y;
    float fu = fwidth(u) + 0.001;
    float worn = 0.62 + 0.5 * vn(vWP.xz * 1.7);
    alb *= 1.0 - 0.16 * (1.0 - smoothstep(0.0, 0.9, abs(abs(abs(u) - 3.6) - 1.65)));
    alb *= 0.94 + 0.12 * vn(vWP.xz * 0.12);
    if (isRoad) {
      float y = max(ln(u - 0.17, 0.06, fu), ln(u + 0.17, 0.06, fu));
      float fv = fwidth(v) + 0.001;
      float dash = smoothstep(0.0, fv, 1.5 - abs(mod(v, 6.0) - 3.0)) ;
      float w = ln(abs(u) - 3.55, 0.07, fu) * mix(dash, 0.5, smoothstep(1.0, 4.0, fv));
      w = max(w, ln(abs(u) - (hw - 0.75), 0.06, fu));
      alb = mix(alb, vec3(0.80, 0.52, 0.08), y * worn); alb = mix(alb, vec3(0.75), w * worn);
    } else {
      float k = abs(fract(u / 1.3) - 0.5) * 1.3;
      float s = smoothstep(0.32 - fu, 0.32, k) * step(abs(u), hw - 0.6);
      alb = mix(alb, vec3(0.75), s * worn * 0.95);
    }
    diffuseColor.rgb = alb;
  } else diffuseColor.rgb *= alb;
  if (tx.a > 0.75) {
    vec2 cell = floor(vT) + float(L) * 7.0;
    float r = h21(cell), q = h21(cell + 11.7);
    float lit = step(0.64, r) * uNight;
    vec3 wc = mix(vec3(1.0, 0.62, 0.28), q > 0.78 ? vec3(0.55, 0.8, 1.0) : vec3(1.0, 0.82, 0.55), q);
    gEm += wc * lit * (0.2 + 2.2 * dot(tx.rgb, vec3(0.33))) * (0.25 + 0.9 * q);
    gRough = 0.12; gMetal = 0.0; diffuseColor.rgb *= 0.75;
  } else if (tx.a > 0.25) {
    vec2 cell = floor(vT) + float(L) * 3.0; float q = h21(cell);
    vec3 wc = q < 0.6 ? vec3(1.0, 0.72, 0.42) : (q < 0.8 ? vec3(0.6, 0.9, 1.0) : vec3(1.0, 0.45, 0.7));
    gEm += wc * (0.12 + 3.0 * tx.rgb) * (0.10 + 0.95 * uNight);
    gRough = 0.15; gMetal = 0.0;
  }
  if (P.w > 0.5) { gEm += diffuseColor.rgb * mix(0.55, 2.3, uNight); diffuseColor.rgb *= 0.4; }
  ${o.car ? `
  if (vEx > 0.5) {
    if (vEx < 1.5) { diffuseColor.rgb *= vPaint * vState.w; gRough = 0.28; gMetal = 0.25; }
    else if (vEx < 2.5) { gEm += vec3(1.0, 0.93, 0.78) * vState.x * 5.0; gRough = 0.15; }
    else if (vEx < 3.5) { gEm += vec3(1.0, 0.05, 0.03) * (vState.x * 0.7 + vState.y * 4.5); gRough = 0.2; }
    else if (vEx < 4.5) gEm += vec3(1.0, 0.03, 0.05) * 9.0 * step(0.5, vState.z) * step(0.5, fract(uTime * 2.6));
    else if (vEx < 5.5) gEm += vec3(0.05, 0.15, 1.0) * 11.0 * step(0.5, vState.z) * step(fract(uTime * 2.6), 0.5);
  } else diffuseColor.rgb *= mix(0.35, 1.0, vState.w);` : ''}
  ${o.skin ? `
  if (vAcc.w > 0.5) {
    float k = vAcc.w < 1.5 ? smoothstep(0.56, 0.6, vn(vec2(vRest.x + vRest.z * 0.8, vRest.y) * 17.0 + 3.0)) : vAcc.w < 2.5 ? step(0.5, fract(vRest.y * 12.0)) : vAcc.w < 3.5 ? step(0.78, fract(vRest.x * 22.0)) : step(abs(vRest.y - 1.25), 0.045);
    diffuseColor.rgb = mix(diffuseColor.rgb, vAcc.rgb, k * 0.92);
  }` : ''}
  vec3 wn = normalize(cross(dFdx(vWP), dFdy(vWP)));
  if (P.z > 0.0 && abs(wn.y) > 0.7) {
    float pud = smoothstep(0.42, 0.62, vn(vWP.xz * 0.16) * 0.7 + vn(vWP.xz * 0.7) * 0.3);
    gRef = P.z * (0.07 + 0.10 * uNight + uWet * (0.30 + 0.55 * pud));
    diffuseColor.rgb *= mix(1.0, 0.55, uWet * P.z);
    gRough = mix(gRough, 0.35, uWet * 0.8);
  }
}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gRough;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = gMetal;')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance = gEm;')
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
reflectedLight.directDiffuse += material.diffuseColor * cityLight(vWP, inverseTransformDirection(normal, viewMatrix));`)
      // colour is multiplied inside the road branch, so road data stored in vertex colour never tints it
      .replace('#include <fog_fragment>', (o.skin ? '{ // skin keeps its own warm hue under a blue sky\nconst vec3 LW = vec3(0.2126, 0.7152, 0.0722); vec3 hue = vColor.rgb / max(dot(vColor.rgb, LW), 0.02); gl_FragColor.rgb = mix(gl_FragColor.rgb, hue * dot(gl_FragColor.rgb, LW) * 1.12, vSkin * 0.8); }\n' : '') + 'gl_FragColor.rgb = applyFog(gl_FragColor.rgb, vWP); gl_FragColor.a = ' + (o.car || o.actor ? '-1.0' : 'gRef') + ';');
    // vertex colour must be applied before the tile block, not after
    s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '').replace('{\n  int L', 'diffuseColor.rgb *= vColor.rgb;\n{\n  int L');
  };
  m.customProgramCacheKey = (): string => `w${o.car ? 1 : 0}${o.sway ? 1 : 0}${o.actor ? 1 : 0}${o.skin ? 1 : 0}`;
  return m;
}

/** depth material that follows the same sway, so palm shadows match */
export function initTiles(r: THREE.WebGLRenderer): void {
  U.uTiles.value = buildTiles(Math.min(8, r.capabilities.getMaxAnisotropy()));
}

export const pickU = (...k: (keyof typeof U)[]): UMap => Object.fromEntries(k.map((n) => [n, U[n]])) as UMap;
export const SKY_U: (keyof typeof U)[] = ['uSun', 'uZen', 'uHor', 'uGlow', 'uCam', 'uFog', 'uNight', 'uTime', 'uWet'];
