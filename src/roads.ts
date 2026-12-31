import { clamp, lerp, smooth } from './util';

/** pavement width beside every street */
export const SW = 4;
export type P2 = [number, number];
/** field raster: 2 m cells over an 800 m square */
export const FN = 401, FC = 2, FO = 400;

interface Def { name: string; hw: number; pts: P2[]; fast?: boolean }
export interface Road { name: string; hw: number; pts: P2[]; s: number[]; len: number; fast: boolean }
export interface Edge { id: number; road: Road; a: number; b: number; pts: P2[]; s: number[]; len: number; hw: number; fast: boolean; ta: number; tb: number; s0: number }
export interface Junction { x: number; z: number; out: { e: number; end: 0 | 1; ang: number; axis: number }[]; lights: boolean }

/** how far the shoreline sits from its straight-line position at x = 232 */
export const coast = (z: number): number => -62 * smooth(40, 330, -z) + 24 * smooth(40, 190, z) - 34 * smooth(190, 331, z);
/** the same curve for shaders */
export const COAST_GLSL = 'float coast(float z){ return -62.0 * smoothstep(40.0, 330.0, -z) + 24.0 * smoothstep(40.0, 190.0, z) - 34.0 * smoothstep(190.0, 331.0, z); }';

export const CIRCLE = { x: -40, z: 30, r: 44 };
const ring = (r: number, n: number): P2[] => Array.from({ length: n + 1 }, (_, i) => { const a = -Math.PI / 2 - (i / n) * Math.PI * 2; return [CIRCLE.x + Math.sin(a) * r, CIRCLE.z + Math.cos(a) * r]; });
const along = (off: number, k: number, z0: number, z1: number): P2[] => Array.from({ length: 13 }, (_, i) => { const z = lerp(z0, z1, i / 12); return [off + coast(z) * k, z]; });

const STREETS: Def[] = [
  // the coast road and the avenue behind the hotels bend with the shore
  { name: 'OCEAN DRIVE', hw: 8, pts: along(210, 1, -292, 298) },
  { name: 'BAYSHORE ROAD', hw: 8, pts: [[156, -292], [100, -304], [30, -308], [-60, -300], [-150, -306], [-235, -294], [-292, -256], [-312, -190], [-300, -105], [-316, -20], [-308, 60], [-314, 130], [-306, 210], [-316, 275], [-288, 311], [-200, 312], [-66, 312], [50, 312], [140, 310], [199, 298]] },
  { name: 'COLLINS AVENUE', hw: 8, pts: along(113, 0.94, -303, 311) },
  { name: 'COLUMBUS CIRCLE', hw: 8, pts: ring(CIRCLE.r, 24) },
  { name: 'INNER LOOP', hw: 8, pts: ring(118, 30) },
  { name: 'FLAGLER STREET', hw: 8, pts: [[4, 28], [50, 18], [90, 4], [150, -3], [210, 0]] },
  { name: 'FLAGLER WEST', hw: 8, pts: [[-84, 30], [-130, 33], [-180, 24], [-240, 6], [-315, -14]] },
  { name: 'MARLIN WAY', hw: 8, pts: [[-71, -1], [-112, -44], [-162, -92], [-212, -148], [-262, -196], [-298, -248]] },
  { name: 'BISCAYNE DIAGONAL', hw: 8, pts: [[-8, 60], [32, 98], [84, 138], [150, 178], [222, 216]] },
  { name: 'CENTRAL AVENUE', hw: 8, pts: [[-38, -14], [-26, -70], [0, -130], [22, -190], [22, -250], [30, -308]] },
  { name: 'PORT AVENUE', hw: 8, pts: [[-44, 74], [-54, 130], [-70, 190], [-64, 250], [-66, 312]] },
  { name: 'OUTER ARC', hw: 8, pts: [[-252, 3], [-238, -58], [-196, -128], [-140, -164], [-70, -178], [0, -166], [58, -138], [112, -108], [150, -98], [203, -96]] },
  { name: 'SIXTH STREET', hw: 7, pts: [[63, -32], [118, -48], [207, -50]] },
  { name: 'NORTH STREET', hw: 7, pts: [[22, -226], [60, -222], [104, -228], [168, -236]] },
  { name: 'TWELFTH STREET', hw: 7, pts: [[96, -172], [140, -166], [187, -168]] },
  { name: 'FOURTH STREET', hw: 7, pts: [[76, 62], [124, 72], [212, 68]] },
  { name: 'ESPANOLA', hw: 6, pts: [[72, 129], [70, 172], [98, 212], [142, 232]] },
  { name: 'DOCK STREET', hw: 8, pts: [[-309, 224], [-240, 218], [-160, 232], [-66, 240], [10, 244], [80, 240], [144, 256], [220, 262]] },
  { name: 'MIRAMAR', hw: 7, pts: [[-246, 4], [-256, 60], [-246, 130], [-240, 218]] },
  { name: 'FOUNDRY', hw: 7, pts: [[-200, 224], [-192, 268], [-200, 312]] },
  { name: 'BAY STREET', hw: 7, pts: [[-308, 66], [-256, 64], [-200, 82], [-147, 78]] },
  { name: 'PALM DRIVE', hw: 6, pts: [[-222, -158], [-196, -196], [-160, -228], [-110, -222], [-70, -238], [-20, -232], [22, -218]] },
  { name: 'HERON LANE', hw: 6, pts: [[-150, -229], [-168, -262], [-150, -306]] },
  { name: 'ORCHID LANE', hw: 6, pts: [[-128, -168], [-116, -196], [-122, -224]] },
  { name: 'IBIS LANE', hw: 6, pts: [[-240, -172], [-262, -138], [-256, -104], [-228, -80]] },
  { name: 'EGRET LANE', hw: 6, pts: [[-260, -118], [-280, -100], [-300, -104]] },
  { name: 'SKYWAY', hw: 8, fast: true, pts: [[-52, -300], [-50, -240], [-62, -180], [-100, -132], [-158, -88], [-190, -30], [-198, 40], [-184, 110], [-160, 170], [-136, 236]] },
];
const CANAL: P2[] = [[-420, 108], [-330, 100], [-262, 106], [-190, 138], [-120, 178], [-40, 200], [20, 206], [62, 256], [66, 330], [66, 420]];
const CANAL_W = 13;

function spline(c: P2[], closed: boolean): P2[] {
  const out: P2[] = [], n = c.length - 1, at = (i: number): P2 => {
    if (closed) return c[((i % n) + n) % n];
    if (i < 0) return [2 * c[0][0] - c[1][0], 2 * c[0][1] - c[1][1]];
    if (i > n) return [2 * c[n][0] - c[n - 1][0], 2 * c[n][1] - c[n - 1][1]];
    return c[i];
  };
  for (let i = 0; i < n; i++) {
    const a = at(i - 1), b = at(i), d = at(i + 1), e = at(i + 2), m = Math.max(2, Math.round(Math.hypot(d[0] - b[0], d[1] - b[1]) / 3));
    for (let k = 0; k < m; k++) {
      const t = k / m, f = (q: 0 | 1): number => 0.5 * (2 * b[q] + (d[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * d[q] - e[q]) * t * t + (3 * b[q] - a[q] - 3 * d[q] + e[q]) * t * t * t);
      out.push([f(0), f(1)]);
    }
  }
  out.push([...c[n]] as P2);
  return out;
}
const lens = (p: P2[]): number[] => { const s = [0]; for (let i = 1; i < p.length; i++) s.push(s[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return s; };
/** closest point on a polyline: arc length, distance, side (+1 = right of travel) */
export function project(p: P2[], s: number[], x: number, z: number): { s: number; d: number; x: number; z: number; side: number } {
  let b = { s: 0, d: 1e9, x: 0, z: 0, side: 1 };
  for (let i = 1; i < p.length; i++) {
    const [ax, az] = p[i - 1], ux = p[i][0] - ax, uz = p[i][1] - az, l = ux * ux + uz * uz || 1, t = clamp(((x - ax) * ux + (z - az) * uz) / l, 0, 1), qx = ax + ux * t, qz = az + uz * t, d = Math.hypot(x - qx, z - qz);
    if (d < b.d) b = { s: lerp(s[i - 1], s[i], t), d, x: qx, z: qz, side: (x - qx) * -uz + (z - qz) * ux >= 0 ? 1 : -1 };
  }
  return b;
}

/** streets as splines, junctions where they meet, and distance fields every ground query reads */
export class Roads {
  readonly roads: Road[] = [];
  readonly nodes: Junction[] = [];
  readonly edges: Edge[] = [];
  /** signed distance to the nearest kerb (negative on the road) */
  readonly rd = new Float32Array(FN * FN).fill(60);
  /** signed distance to the shore (positive on land) */
  readonly land = new Float32Array(FN * FN);
  /** distance to the freeway centre line, and its deck height there */
  readonly fd = new Float32Array(FN * FN).fill(60);
  readonly fh = new Float32Array(FN * FN);
  private hop: Int16Array = new Int16Array(0);
  private far: Float32Array = new Float32Array(0);

  constructor() {
    for (const d of STREETS) {
      const pts = spline(d.pts, Math.hypot(d.pts[0][0] - d.pts[d.pts.length - 1][0], d.pts[0][1] - d.pts[d.pts.length - 1][1]) < 0.1);
      this.roads.push({ name: d.name, hw: d.hw, pts, s: lens(pts), len: 0, fast: !!d.fast });
    }
    // ends land exactly on the street they meet
    for (const r of this.roads) for (const end of [0, r.pts.length - 1]) {
      let b: { d: number; x: number; z: number } = { d: 26, x: 0, z: 0 };
      for (const o of this.roads) if (o !== r && !o.fast) { const q = project(o.pts, o.s, r.pts[end][0], r.pts[end][1]); if (q.d < b.d) b = q; }
      if (b.d < 26) r.pts[end] = [b.x, b.z];
    }
    for (const r of this.roads) { r.s = lens(r.pts); r.len = r.s[r.s.length - 1]; }
    this.split();
    this.fields();
    this.trims();
    this.routes();
  }

  /** deck height of the freeway: street level at both ends, up and over in between */
  static deck(s: number, len: number): number { return 7 * smooth(14, 84, s) * smooth(14, 84, len - s); }

  private node(x: number, z: number): number {
    for (let i = 0; i < this.nodes.length; i++) if (Math.hypot(this.nodes[i].x - x, this.nodes[i].z - z) < 15) return i;
    this.nodes.push({ x, z, out: [], lights: false });
    return this.nodes.length - 1;
  }
  private split(): void {
    const cuts = this.roads.map((): { s: number; n: number }[] => []);
    const cut = (r: number, s: number, n: number): void => { if (!cuts[r].some((c) => c.n === n && Math.abs(c.s - s) < 30)) cuts[r].push({ s, n }); };
    this.roads.forEach((r, i) => [0, r.pts.length - 1].forEach((e) => {
      const [x, z] = r.pts[e], n = this.node(x, z);
      cut(i, r.s[e], n);
      this.roads.forEach((o, j) => { if (j === i || o.fast) return; const q = project(o.pts, o.s, x, z); if (q.d < 1) cut(j, q.s, n); });
    }));
    for (let i = 0; i < this.roads.length; i++) for (let j = i + 1; j < this.roads.length; j++) {
      const A = this.roads[i], B = this.roads[j];
      if (A.fast || B.fast) continue; // the freeway only joins streets at its ends
      for (let a = 1; a < A.pts.length; a++) for (let b = 1; b < B.pts.length; b++) {
        const [px, pz] = A.pts[a - 1], rx = A.pts[a][0] - px, rz = A.pts[a][1] - pz, [qx, qz] = B.pts[b - 1], sx = B.pts[b][0] - qx, sz = B.pts[b][1] - qz, c = rx * sz - rz * sx;
        if (Math.abs(qx - px) > 12 || Math.abs(qz - pz) > 12 || Math.abs(c) < 1e-6) continue;
        const t = ((qx - px) * sz - (qz - pz) * sx) / c, u = ((qx - px) * rz - (qz - pz) * rx) / c;
        if (t < 0 || t > 1 || u < 0 || u > 1) continue;
        const n = this.node(px + rx * t, pz + rz * t);
        cut(i, A.s[a - 1] + t * (A.s[a] - A.s[a - 1]), n);
        cut(j, B.s[b - 1] + u * (B.s[b] - B.s[b - 1]), n);
      }
    }
    this.roads.forEach((r, i) => {
      const c = cuts[i].sort((a, b) => a.s - b.s);
      for (let k = 1; k < c.length; k++) {
        if (c[k].s - c[k - 1].s < 8) continue;
        const N = this.nodes[c[k - 1].n], M = this.nodes[c[k].n], pts: P2[] = [[N.x, N.z]];
        r.pts.forEach((p, q) => { if (r.s[q] > c[k - 1].s + 1.5 && r.s[q] < c[k].s - 1.5) pts.push(p); });
        pts.push([M.x, M.z]);
        const s = lens(pts), id = this.edges.length;
        this.edges.push({ id, road: r, a: c[k - 1].n, b: c[k].n, pts, s, len: s[s.length - 1], hw: r.hw, fast: r.fast, ta: 0, tb: 0, s0: c[k - 1].s });
      }
    });
    for (const e of this.edges) for (const end of [0, 1] as const) {
      const p = this.at(e, end ? e.len - 12 : 12), n = this.nodes[end ? e.b : e.a];
      n.out.push({ e: e.id, end, ang: Math.atan2(p.x - n.x, p.z - n.z), axis: 0 });
    }
    // the two streets through a junction take turns, so each approach belongs to one of two signal phases
    for (const n of this.nodes) { n.out.sort((a, b) => a.ang - b.ang); for (const o of n.out) o.axis = Math.abs(Math.sin(o.ang - n.out[0].ang)) > 0.7 ? 1 : 0; n.lights = n.out.length > 2 && n.out.filter((o) => this.edges[o.e].hw >= 7).length > 2; }
  }

  /** point and unit tangent at an arc length */
  at(e: { pts: P2[]; s: number[] }, s: number): { x: number; z: number; tx: number; tz: number } {
    let lo = 1, hi = e.s.length - 1;
    while (lo < hi) { const m = (lo + hi) >> 1; if (e.s[m] < s) lo = m + 1; else hi = m; }
    const [ax, az] = e.pts[lo - 1], dx = e.pts[lo][0] - ax, dz = e.pts[lo][1] - az, l = Math.hypot(dx, dz) || 1, t = (s - e.s[lo - 1]) / l;
    return { x: ax + dx * t, z: az + dz * t, tx: dx / l, tz: dz / l };
  }
  deckAt(e: Edge, s: number): number { return e.fast ? Roads.deck(e.s0 + s, e.road.len) : 0; }

  private fields(): void {
    const d1 = new Float32Array(FN * FN).fill(60), d2 = new Float32Array(FN * FN).fill(60), tmp = new Float32Array(FN * FN);
    const stamp = (pts: P2[], R: number, f: (k: number, perp: number, over: number, i: number, t: number) => void): void => {
      for (let i = 1; i < pts.length; i++) {
        const [ax, az] = pts[i - 1], [bx, bz] = pts[i], ux = bx - ax, uz = bz - az, l = Math.hypot(ux, uz) || 1;
        const i0 = Math.max(0, Math.floor((Math.min(ax, bx) - R + FO) / FC)), i1 = Math.min(FN - 1, Math.ceil((Math.max(ax, bx) + R + FO) / FC)), j0 = Math.max(0, Math.floor((Math.min(az, bz) - R + FO) / FC)), j1 = Math.min(FN - 1, Math.ceil((Math.max(az, bz) + R + FO) / FC));
        for (let j = j0; j <= j1; j++) for (let q = i0; q <= i1; q++) {
          const x = q * FC - FO - ax, z = j * FC - FO - az, raw = (x * ux + z * uz) / l, t = clamp(raw / l, 0, 1), over = i === 1 && raw < 0 ? -raw : i === pts.length - 1 && raw > l ? raw - l : 0;
          f(j * FN + q, over ? Math.abs((x * uz - z * ux) / l) : Math.hypot(x - ux * t, z - uz * t), over, i, t);
        }
      }
    };
    for (const r of this.roads) {
      const seen: number[] = [], closed = Math.hypot(r.pts[0][0] - r.pts[r.pts.length - 1][0], r.pts[0][1] - r.pts[r.pts.length - 1][1]) < 1;
      if (r.fast) {
        stamp(r.pts, 30, (k, d, over, i, t) => { const v = Math.max(d, over + (over ? r.hw : 0)); if (v < this.fd[k]) { this.fd[k] = v; this.fh[k] = Roads.deck(lerp(r.s[i - 1], r.s[i], t), r.len); } });
      }
      tmp.fill(60);
      stamp(r.pts, 34, (k, d, over, i, t) => {
        // only the ramps' street-level feet belong to the ground
        if (r.fast && Roads.deck(lerp(r.s[i - 1], r.s[i], t), r.len) > 0.25) return;
        const v = over && !closed ? Math.max(d - r.hw, over) : Math.hypot(d, over) - r.hw;
        if (v < tmp[k]) { if (tmp[k] === 60) seen.push(k); tmp[k] = v; }
      });
      for (const k of seen) { const v = tmp[k]; if (v < d1[k]) { d2[k] = d1[k]; d1[k] = v; } else if (v < d2[k]) d2[k] = v; }
    }
    // smooth union rounds the kerbs at every corner
    const K = 10;
    for (let k = 0; k < FN * FN; k++) { const h = Math.max(K - Math.abs(d1[k] - d2[k]), 0) / K; this.rd[k] = d1[k] - (h * h * K) / 4; }
    // land: everything inside the coast road and bay road, plus a promenade, minus the canal
    const loop: P2[] = [...this.roads[1].pts, ...[...this.roads[0].pts].reverse()];
    const dl = new Float32Array(FN * FN).fill(60), dc = new Float32Array(FN * FN).fill(60);
    stamp([...loop, loop[0]], 40, (k, d, over) => { dl[k] = Math.min(dl[k], Math.hypot(d, over)); });
    stamp(spline(CANAL, false), 40, (k, d, over) => { dc[k] = Math.min(dc[k], Math.hypot(d, over)); });
    for (let j = 0; j < FN; j++) {
      const z = j * FC - FO, xs: number[] = [];
      for (let i = 0; i < loop.length; i++) { const a = loop[i], b = loop[(i + 1) % loop.length]; if (a[1] > z !== b[1] > z) xs.push(a[0] + ((z - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      for (let i = 0; i < FN; i++) { const x = i * FC - FO, k = j * FN + i, inside = xs.filter((v) => v > x).length % 2 === 1; this.land[k] = Math.min((inside ? dl[k] : -dl[k]) + 23, dc[k] - CANAL_W); }
    }
  }
  sample(f: Float32Array, x: number, z: number): number {
    const u = clamp((x + FO) / FC, 0, FN - 1.001), v = clamp((z + FO) / FC, 0, FN - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * FN + i;
    return (f[k] * (1 - a) + f[k + 1] * a) * (1 - b) + (f[k + FN] * (1 - a) + f[k + FN + 1] * a) * b;
  }
  /** kerb distance at a point */
  kerb(x: number, z: number): number { return this.sample(this.rd, x, z); }

  /** where each street stops short of its junctions */
  private trims(): void {
    for (const e of this.edges) for (const end of [0, 1] as const) {
      const n = this.nodes[end ? e.b : e.a], others = n.out.filter((o) => o.e !== e.id || o.end !== end).map((o) => this.edges[o.e]);
      let t = 4;
      for (; t < Math.min(34, e.len * 0.45); t += 0.5) {
        const p = this.at(e, end ? e.len - t : t);
        let ok = true;
        for (const w of [-e.hw, 0, e.hw]) {
          const x = p.x - p.tz * w, z = p.z + p.tx * w;
          for (const o of others) { if (o === e) continue; const q = project(o.pts, o.s, x, z); if (q.d < o.hw + 1) { ok = false; break; } }
          if (!ok) break;
        }
        if (ok) break;
      }
      if (end) e.tb = t; else e.ta = t;
    }
  }

  private routes(): void {
    const N = this.nodes.length;
    this.hop = new Int16Array(N * N).fill(-1);
    this.far = new Float32Array(N * N).fill(1e9);
    for (let t = 0; t < N; t++) {
      const D = new Float32Array(N).fill(1e9), done = new Uint8Array(N);
      D[t] = 0;
      for (;;) {
        let b = -1;
        for (let i = 0; i < N; i++) if (!done[i] && D[i] < 1e8 && (b < 0 || D[i] < D[b])) b = i;
        if (b < 0) break;
        done[b] = 1;
        for (const o of this.nodes[b].out) { const e = this.edges[o.e], m = o.end ? e.a : e.b, d = D[b] + e.len * (e.fast ? 0.8 : 1); if (d < D[m]) { D[m] = d; this.hop[m * N + t] = e.id; } }
      }
      for (let i = 0; i < N; i++) this.far[i * N + t] = D[i];
    }
  }
  /** the street to take from node a toward node b, or -1 when already there */
  next(a: number, b: number): number { return a === b ? -1 : this.hop[a * this.nodes.length + b]; }
  dist(a: number, b: number): number { return this.far[a * this.nodes.length + b]; }
  nearNode(x: number, z: number, big = false): number { let b = 0, m = 1e9; this.nodes.forEach((n, i) => { const d = Math.hypot(n.x - x, n.z - z); if (d < m && (!big || n.lights)) { m = d; b = i; } }); return b; }
  /** arc length of the closest point on one street */
  on(e: Edge, x: number, z: number): number { return project(e.pts, e.s, x, z).s; }
  /** nearest street, telling the freeway from the ground below it by height */
  near(x: number, z: number, y = 0): { e: Edge; s: number; d: number; x: number; z: number; side: number } {
    let b = { e: this.edges[0], s: 0, d: 1e9, x: 0, z: 0, side: 1 };
    for (const e of this.edges) {
      if (!e.fast && y > 4) continue;
      const q = project(e.pts, e.s, x, z);
      if (q.d < b.d && (!e.fast || Math.abs(this.deckAt(e, q.s) - y) < 2.5)) b = { e, ...q };
    }
    return b;
  }
  /** cost of driving from a node to a point already placed on the network */
  toward(n: number, to: { e: Edge; s: number }): number { return Math.min(this.dist(n, to.e.a) + to.s, this.dist(n, to.e.b) + to.e.len - to.s); }
  /** leaving a node along the street that carries on straightest */
  onward(n: number, from: number, yaw: number): { e: Edge; dir: 1 | -1 } | null {
    let b: { e: Edge; dir: 1 | -1 } | null = null, m = -2;
    for (const o of this.nodes[n].out) { if (o.e === from) continue; const k = Math.cos(o.ang - yaw); if (k > m) { m = k; b = { e: this.edges[o.e], dir: o.end ? -1 : 1 }; } }
    return b;
  }
  /** the road position some way ahead of a point, carrying straight on at junctions */
  ahead(x: number, z: number, yaw: number, dist: number, y = 0): { x: number; z: number; yaw: number; e: Edge; y: number } {
    const n = this.near(x, z, y);
    let e = n.e, s = n.s, p = this.at(e, s), dir: 1 | -1 = p.tx * Math.sin(yaw) + p.tz * Math.cos(yaw) >= 0 ? 1 : -1;
    for (let k = 0; k < 20; k++) {
      const left = dir > 0 ? e.len - s : s;
      if (dist <= left) break;
      dist -= left;
      p = this.at(e, dir > 0 ? e.len : 0);
      const q = this.onward(dir > 0 ? e.b : e.a, e.id, Math.atan2(p.tx * dir, p.tz * dir));
      if (!q) { dist = 0; s = dir > 0 ? e.len : 0; break; }
      e = q.e; dir = q.dir; s = dir > 0 ? 0 : e.len;
    }
    s = clamp(s + dir * dist, 0, e.len);
    p = this.at(e, s);
    return { x: p.x, z: p.z, yaw: Math.atan2(p.tx * dir, p.tz * dir), e, y: this.deckAt(e, s) };
  }
  /** driving directions as a line on the map */
  path(ax: number, az: number, bx: number, bz: number, y = 0): P2[] {
    const A = this.near(ax, az, y), B = this.near(bx, bz), out: P2[] = [[ax, az], [A.x, A.z]];
    if (A.e !== B.e) {
      let m = 1e9, na = 0, nb = 0;
      for (const [a, da] of [[A.e.a, A.s], [A.e.b, A.e.len - A.s]]) for (const [b, db] of [[B.e.a, B.s], [B.e.b, B.e.len - B.s]]) { const d = da + this.dist(a, b) + db; if (d < m) { m = d; na = a; nb = b; } }
      const part = (e: Edge, s0: number, s1: number): void => { const n = Math.max(1, Math.ceil(Math.abs(s1 - s0) / 8)); for (let i = 1; i <= n; i++) { const p = this.at(e, lerp(s0, s1, i / n)); out.push([p.x, p.z]); } };
      part(A.e, A.s, na === A.e.a ? 0 : A.e.len);
      for (let n = na, k = 0; n !== nb && k < 60; k++) { const e = this.edges[this.next(n, nb)], f = e.a === n; part(e, f ? 0 : e.len, f ? e.len : 0); n = f ? e.b : e.a; }
      part(B.e, nb === B.e.a ? 0 : B.e.len, B.s);
    } else { const n = Math.ceil(Math.abs(B.s - A.s) / 8); for (let i = 1; i <= n; i++) { const p = this.at(A.e, lerp(A.s, B.s, i / n)); out.push([p.x, p.z]); } }
    out.push([bx, bz]);
    return out;
  }
}
