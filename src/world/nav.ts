import { LANE_OFF, NODES, P } from '../config';
import { linked, nodeDeg, nodeOk } from './layout';

const DI = [1, -1, 0, 0];
const DJ = [0, 0, 1, -1];

/** nearest road node (optionally junctions only) to a world position */
export function nearestNode(x: number, z: number, junction = false): number {
  let best = -1;
  let bd = 1e12;
  for (let j = 0; j < NODES; j++) {
    for (let i = 0; i < NODES; i++) {
      if (junction ? nodeDeg(i, j) < 3 : !nodeOk(i, j)) continue;
      const d = (i * P - x) ** 2 + (j * P - z) ** 2;
      if (d < bd) {
        bd = d;
        best = j * NODES + i;
      }
    }
  }
  return best;
}

/** a point on a lane beside a node, with the heading that drives away from it: used to park mission cars */
export function carSpot(x: number, z: number): { x: number; z: number; yaw: number } {
  const n = nearestNode(x, z);
  const ni = n % NODES;
  const nj = (n / NODES) | 0;
  for (let k = 0; k < 4; k++) {
    if (!linked(ni, nj, ni + DI[k], nj + DJ[k])) continue;
    const dx = DI[k];
    const dz = DJ[k];
    return { x: ni * P + dx * 17 - dz * LANE_OFF, z: nj * P + dz * 17 + dx * LANE_OFF, yaw: Math.atan2(dx, dz) };
  }
  return { x: ni * P, z: nj * P, yaw: 0 };
}

/** Breadth-first shortest road route; the fewest-junction path is also the shortest because edges are equal length. */
export class Nav {
  /** flat x,z pairs: start, node centres..., destination */
  pts: number[] = [];
  private from = -2;
  private to = -2;
  private prev = new Int16Array(NODES * NODES);
  private queue = new Int16Array(NODES * NODES);
  length = 0;

  clear(): void {
    this.pts.length = 0;
    this.from = this.to = -2;
    this.length = 0;
  }

  /** recompute only when the start or end node changes */
  update(sx: number, sz: number, tx: number, tz: number): void {
    const a = nearestNode(sx, sz);
    const b = nearestNode(tx, tz);
    const key = a * 4096 + b;
    if (a < 0 || b < 0) {
      this.clear();
      return;
    }
    if (a !== this.from || b !== this.to) {
      this.from = a;
      this.to = b;
      this.solve(a, b);
    }
    // the first and last points track the live positions
    const p = this.pts;
    if (p.length >= 4) {
      p[0] = sx;
      p[1] = sz;
      p[p.length - 2] = tx;
      p[p.length - 1] = tz;
    }
    void key;
  }

  private solve(a: number, b: number): void {
    const prev = this.prev;
    prev.fill(-2);
    prev[a] = -1;
    let h = 0;
    let t = 0;
    this.queue[t++] = a;
    while (h < t && prev[b] === -2) {
      const n = this.queue[h++];
      const ni = n % NODES;
      const nj = (n / NODES) | 0;
      for (let k = 0; k < 4; k++) {
        const mi = ni + DI[k];
        const mj = nj + DJ[k];
        if (!linked(ni, nj, mi, mj)) continue;
        const m = mj * NODES + mi;
        if (prev[m] !== -2) continue;
        prev[m] = n;
        this.queue[t++] = m;
      }
    }
    const out: number[] = [0, 0];
    if (prev[b] !== -2) {
      const path: number[] = [];
      for (let n = b; n !== -1; n = prev[n]) path.push(n);
      for (let k = path.length - 1; k >= 0; k--) out.push((path[k] % NODES) * P, ((path[k] / NODES) | 0) * P);
    } else {
      out.push((a % NODES) * P, ((a / NODES) | 0) * P);
    }
    out.push(0, 0);
    this.pts = out;
    let len = 0;
    for (let k = 4; k < out.length - 2; k += 2) len += Math.hypot(out[k] - out[k - 2], out[k + 1] - out[k - 1]);
    this.length = len;
  }
}
