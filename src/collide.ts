/** Static world collision: boxes at any yaw in a uniform grid, with circle push-out and 3D raycasts. */
export interface Box { x0: number; z0: number; x1: number; z1: number; y0: number; y1: number; stamp: number; r?: Turn }
/** centre, half size and yaw (as sine and cosine) of a rotated box; x0..z1 then hold its bounds */
interface Turn { x: number; z: number; hx: number; hz: number; s: number; c: number }
export interface Hit { t: number; nx: number; ny: number; nz: number }

const CELL = 16, OFF = 640, N = (OFF * 2) / CELL;

export class Colliders {
  private grid: Box[][] = Array.from({ length: N * N }, () => []);
  private stamp = 0;
  count = 0;

  add(x0: number, z0: number, x1: number, z1: number, y0: number, y1: number): void {
    this.insert({ x0: Math.min(x0, x1), z0: Math.min(z0, z1), x1: Math.max(x0, x1), z1: Math.max(z0, z1), y0, y1, stamp: 0 });
  }
  /** a box turned by yaw about its own centre */
  addTurned(x: number, z: number, hx: number, hz: number, yaw: number, y0: number, y1: number): void {
    const s = Math.sin(yaw), c = Math.cos(yaw), ex = Math.abs(c) * hx + Math.abs(s) * hz, ez = Math.abs(s) * hx + Math.abs(c) * hz;
    this.insert({ x0: x - ex, z0: z - ez, x1: x + ex, z1: z + ez, y0, y1, stamp: 0, r: Math.min(Math.abs(s), Math.abs(c)) < 1e-3 ? undefined : { x, z, hx, hz, s, c } });
  }
  private insert(b: Box): void {
    this.count++;
    for (let j = this.c(b.z0); j <= this.c(b.z1); j++) for (let i = this.c(b.x0); i <= this.c(b.x1); i++) this.grid[j * N + i].push(b);
  }
  private c(v: number): number {
    return Math.max(0, Math.min(N - 1, Math.floor((v + OFF) / CELL)));
  }

  /** calls f for every box near the circle, once each */
  near(x: number, z: number, r: number, f: (b: Box) => void): void {
    const s = ++this.stamp;
    for (let j = this.c(z - r); j <= this.c(z + r); j++)
      for (let i = this.c(x - r); i <= this.c(x + r); i++)
        for (const b of this.grid[j * N + i]) {
          if (b.stamp === s) continue;
          b.stamp = s;
          if (b.x1 > x - r && b.x0 < x + r && b.z1 > z - r && b.z0 < z + r) f(b);
        }
  }

  /** push a standing circle out of walls; returns true if it touched one */
  push(p: { x: number; z: number }, r: number, y: number, h = 1.7): boolean {
    let hit = false;
    for (let it = 0; it < 2; it++)
      this.near(p.x, p.z, r, (b) => {
        if (y > b.y1 - 0.35 || y + h < b.y0) return;
        if (b.r) { if (this.pushTurned(p, r, b.r)) hit = true; return; }
        const cx = Math.max(b.x0, Math.min(b.x1, p.x)), cz = Math.max(b.z0, Math.min(b.z1, p.z));
        const dx = p.x - cx, dz = p.z - cz, d2 = dx * dx + dz * dz;
        if (d2 >= r * r) return;
        hit = true;
        if (d2 > 1e-8) {
          const d = Math.sqrt(d2);
          p.x = cx + (dx / d) * r;
          p.z = cz + (dz / d) * r;
        } else {
          const l = p.x - b.x0, ri = b.x1 - p.x, n = p.z - b.z0, s = b.z1 - p.z, m = Math.min(l, ri, n, s);
          if (m === l) p.x = b.x0 - r;
          else if (m === ri) p.x = b.x1 + r;
          else if (m === n) p.z = b.z0 - r;
          else p.z = b.z1 + r;
        }
      });
    return hit;
  }

  private pushTurned(p: { x: number; z: number }, r: number, o: Turn): boolean {
    const wx = p.x - o.x, wz = p.z - o.z;
    let lx = wx * o.c - wz * o.s, lz = wx * o.s + wz * o.c;
    const cx = Math.max(-o.hx, Math.min(o.hx, lx)), cz = Math.max(-o.hz, Math.min(o.hz, lz)), dx = lx - cx, dz = lz - cz, d2 = dx * dx + dz * dz;
    if (d2 >= r * r) return false;
    if (d2 > 1e-8) { const d = Math.sqrt(d2); lx = cx + (dx / d) * r; lz = cz + (dz / d) * r; }
    else if (o.hx - Math.abs(lx) < o.hz - Math.abs(lz)) lx = (lx < 0 ? -1 : 1) * (o.hx + r); else lz = (lz < 0 ? -1 : 1) * (o.hz + r);
    p.x = o.x + lx * o.c + lz * o.s;
    p.z = o.z - lx * o.s + lz * o.c;
    return true;
  }

  /** highest walkable box top under a point (crates, roofs), or -Infinity */
  top(x: number, z: number, y: number): number {
    let t = -Infinity;
    for (const b of this.grid[this.c(z) * N + this.c(x)]) if (x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1 && b.y1 <= y + 0.45 && b.y1 > t && (!b.r || (Math.abs((x - b.r.x) * b.r.c - (z - b.r.z) * b.r.s) < b.r.hx && Math.abs((x - b.r.x) * b.r.s + (z - b.r.z) * b.r.c) < b.r.hz))) t = b.y1;
    return t;
  }

  ray(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, max: number, out?: Hit): number {
    let best = max;
    const s = ++this.stamp;
    let i = this.c(ox), j = this.c(oz);
    const si = dx > 0 ? 1 : -1, sj = dz > 0 ? 1 : -1;
    const ix = 1 / (dx || 1e-9), iy = 1 / (dy || 1e-9), iz = 1 / (dz || 1e-9);
    let tx = ((i + (dx > 0 ? 1 : 0)) * CELL - OFF - ox) * ix, tz = ((j + (dz > 0 ? 1 : 0)) * CELL - OFF - oz) * iz;
    const ddx = Math.abs(CELL * ix), ddz = Math.abs(CELL * iz);
    for (let t = 0; t < best; ) {
      for (const b of this.grid[j * N + i]) {
        if (b.stamp === s) continue;
        b.stamp = s;
        let ax = (b.x0 - ox) * ix, bx = (b.x1 - ox) * ix, az = (b.z0 - oz) * iz, bz = (b.z1 - oz) * iz, lx = dx, lz = dz;
        const ay = (b.y0 - oy) * iy, by = (b.y1 - oy) * iy, o = b.r;
        if (o) {
          const wx = ox - o.x, wz = oz - o.z, qx = wx * o.c - wz * o.s, qz = wx * o.s + wz * o.c;
          lx = dx * o.c - dz * o.s; lz = dx * o.s + dz * o.c;
          const jx = 1 / (lx || 1e-9), jz = 1 / (lz || 1e-9);
          ax = (-o.hx - qx) * jx; bx = (o.hx - qx) * jx; az = (-o.hz - qz) * jz; bz = (o.hz - qz) * jz;
        }
        const nx = Math.min(ax, bx), ny = Math.min(ay, by), nz = Math.min(az, bz);
        const t0 = Math.max(nx, ny, nz), t1 = Math.min(Math.max(ax, bx), Math.max(ay, by), Math.max(az, bz));
        if (t1 < 0 || t0 > t1 || t0 < 0 || t0 >= best) continue;
        best = t0;
        if (out) {
          out.nx = t0 === nx ? -Math.sign(lx) : 0;
          out.ny = t0 === ny && t0 !== nx ? -Math.sign(dy) : 0;
          out.nz = t0 === nz && t0 !== nx && t0 !== ny ? -Math.sign(lz) : 0;
          if (o) { const a = out.nx, c = out.nz; out.nx = a * o.c + c * o.s; out.nz = -a * o.s + c * o.c; }
        }
      }
      if (tx < tz) { t = tx; tx += ddx; i += si; } else { t = tz; tz += ddz; j += sj; }
      if (i < 0 || j < 0 || i >= N || j >= N) break;
    }
    if (out) out.t = best;
    return best;
  }
  /** true when nothing solid is between two points */
  clear(ax: number, ay: number, az: number, bx: number, by: number, bz: number): boolean {
    const dx = bx - ax, dy = by - ay, dz = bz - az, l = Math.hypot(dx, dy, dz) || 1;
    return this.ray(ax, ay, az, dx / l, dy / l, dz / l, l) >= l - 0.01;
  }
}
