export const TAU = Math.PI * 2;
export const clamp = (v: number, a: number, b: number): number => (v < a ? a : v > b ? b : v);
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;
export const smooth = (a: number, b: number, v: number): number => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
/** frame-rate independent approach factor */
export const damp = (rate: number, dt: number): number => 1 - Math.exp(-rate * dt);
export const wrap = (a: number): number => {
  a = (a + Math.PI) % TAU;
  return a < 0 ? a + Math.PI : a - Math.PI;
};
export const rand = (a = 0, b = 1): number => a + Math.random() * (b - a);
export const pick = <T>(a: readonly T[]): T => a[(Math.random() * a.length) | 0];
export type Rng = () => number;
export function rng(seed: number): Rng {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const rpick = <T>(r: Rng, a: readonly T[]): T => a[(r() * a.length) | 0];
