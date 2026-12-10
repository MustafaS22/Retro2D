import { clamp, smoothstep } from '../util/math';
import { U } from '../render/materials';

/** Continuous day/night cycle driving shared lighting uniforms. */
export class DayNight {
  /** hours 0..24 */
  hour = 8;
  /** real seconds per game hour */
  secPerHour = 14;
  night = 0;
  elev = 1;

  // palette endpoints (display-space)
  private static readonly DAY_SUN = [1.08, 1.04, 0.9];
  private static readonly DAY_SHADOW = [0.5, 0.45, 0.8];
  private static readonly GOLD_SUN = [1.2, 0.78, 0.52];
  private static readonly GOLD_SHADOW = [0.55, 0.38, 0.66];
  private static readonly NIGHT_SUN = [0.3, 0.36, 0.64];
  private static readonly NIGHT_SHADOW = [0.15, 0.12, 0.32];

  update(dt: number): void {
    this.hour = (this.hour + dt / this.secPerHour) % 24;
    this.apply();
  }

  skip(hours: number): void {
    this.hour = (this.hour + hours) % 24;
    this.apply();
  }

  apply(): void {
    const ang = ((this.hour - 6) / 24) * Math.PI * 2;
    const e = Math.sin(ang); // sun elevation sine: +1 noon, -1 midnight
    this.elev = e;
    const dayF = smoothstep(-0.1, 0.32, e);
    const goldF = (1 - smoothstep(0.06, 0.5, e)) * smoothstep(-0.25, 0.04, e);
    this.night = 1 - smoothstep(-0.14, 0.16, e);

    const sc = U.uSunCol.value;
    const sh = U.uShadowCol.value;
    for (let i = 0; i < 3; i++) {
      let s = DayNight.NIGHT_SUN[i] + (DayNight.DAY_SUN[i] - DayNight.NIGHT_SUN[i]) * dayF;
      let d = DayNight.NIGHT_SHADOW[i] + (DayNight.DAY_SHADOW[i] - DayNight.NIGHT_SHADOW[i]) * dayF;
      s += (DayNight.GOLD_SUN[i] - s) * goldF * 0.85;
      d += (DayNight.GOLD_SHADOW[i] - d) * goldF * 0.8;
      if (i === 0) {
        sc.x = s;
        sh.x = d;
      } else if (i === 1) {
        sc.y = s;
        sh.y = d;
      } else {
        sc.z = s;
        sh.z = d;
      }
    }
    U.uGlow.value = this.night;

    // light direction: sun by day, a fixed cool moon at night
    const az = ((this.hour - 6) / 12) * Math.PI; // east -> west over the day
    const sunY = Math.max(0.12, e) * 0.95 + 0.05;
    const hx = Math.cos(az);
    const hz = -0.45;
    const hl = Math.hypot(hx, hz);
    const sx = (hx / hl) * Math.sqrt(Math.max(0.01, 1 - sunY * sunY));
    const sz = (hz / hl) * Math.sqrt(Math.max(0.01, 1 - sunY * sunY));
    const mx = -0.35;
    const my = 0.78;
    const mz = 0.52;
    const w = dayF;
    const dx = mx + (sx - mx) * w;
    const dy = my + (sunY - my) * w;
    const dz = mz + (sz - mz) * w;
    const l = Math.hypot(dx, dy, dz);
    U.uSunDir.value.set(dx / l, dy / l, dz / l);
    U.uShadowAlpha.value = 0.1 + 0.34 * dayF;
  }

  /** world-space shadow shear per unit of height */
  shear(out: { x: number; z: number }): void {
    const d = U.uSunDir.value;
    const y = Math.max(0.22, d.y);
    out.x = clamp(-d.x / y, -2.6, 2.6);
    out.z = clamp(-d.z / y, -2.6, 2.6);
  }

  clock(): string {
    const h = Math.floor(this.hour);
    const m = Math.floor((this.hour - h) * 60);
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
  }
}
