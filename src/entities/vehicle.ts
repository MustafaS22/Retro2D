import { VTYPES, type VType } from './vehicleModels';
import { clamp } from '../util/math';

export const enum Drv {
  None = 0,
  Ai = 1,
  Player = 2,
  Police = 3,
}

/** A drivable car. Plain numeric fields only so pools never allocate in the loop. */
export class Vehicle {
  id = 0;
  active = false;
  type = 0;
  drv: Drv = Drv.None;
  x = 0;
  y = 0;
  z = 0;
  yaw = 0;
  pitch = 0;
  roll = 0;
  vx = 0;
  vz = 0;
  vy = 0;
  vF = 0; // forward speed (derived each step)
  steer = 0;
  throttle = 0;
  brake = 0;
  handbrake = false;
  grounded = true;
  airTime = 0;
  lastAir = 0; // length of the previous flight
  lastVy = 0;
  hp = 100;
  maxHp = 100;
  burning = false;
  burnT = 0;
  wreck = false;
  wreckT = 0;
  smokeT = 0;
  hitCool = 0;
  lastHitPlayer = -99;
  // paint
  cr = 1;
  cg = 1;
  cb = 1;
  wheelSpin = 0;
  wheelSteer = 0;
  // AI route state (grid nodes)
  fi = 0;
  fj = 0;
  ti = 0;
  tj = 0;
  ni = 0;
  nj = 0;
  hasNext = false;
  cruise = 12;
  stuckT = 0;
  revT = 0;
  panic = 0;
  deployed = false;
  isTarget = false;
  parked = false;
  seen = false;
  flip = 0;
  /** lateral slip speed measured before grip is applied (drives skid marks) */
  slip = 0;
  skidX = 0;
  skidZ = 0;
  fxT = 0;

  get t(): VType {
    return VTYPES[this.type];
  }
  get speed(): number {
    return Math.hypot(this.vx, this.vz);
  }

  reset(type: number, x: number, z: number, yaw: number, y: number): void {
    this.active = true;
    this.type = type;
    this.drv = Drv.None;
    this.x = x;
    this.z = z;
    this.y = y;
    this.yaw = yaw;
    this.pitch = 0;
    this.roll = 0;
    this.vx = 0;
    this.vz = 0;
    this.vy = 0;
    this.vF = 0;
    this.steer = 0;
    this.throttle = 0;
    this.brake = 0;
    this.handbrake = false;
    this.grounded = true;
    this.airTime = 0;
    this.lastAir = 0;
    this.lastVy = 0;
    this.maxHp = VTYPES[type].hp;
    this.hp = this.maxHp;
    this.burning = false;
    this.burnT = 0;
    this.wreck = false;
    this.wreckT = 0;
    this.smokeT = 0;
    this.hitCool = 0;
    this.lastHitPlayer = -99;
    this.wheelSpin = 0;
    this.wheelSteer = 0;
    this.hasNext = false;
    this.stuckT = 0;
    this.revT = 0;
    this.panic = 0;
    this.deployed = false;
    this.isTarget = false;
    this.parked = false;
    this.seen = false;
    this.cruise = 11 + Math.random() * 5;
  }

  /** Arcade car dynamics: velocity split into forward/lateral with strong lateral grip. */
  drive(dt: number): void {
    const T = VTYPES[this.type];
    const sy = Math.sin(this.yaw);
    const cy = Math.cos(this.yaw);
    let vF = this.vx * sy + this.vz * cy;
    let vL = this.vx * cy - this.vz * sy;
    if (this.grounded) {
      if (this.wreck) {
        vF *= Math.exp(-2.2 * dt);
        vL *= Math.exp(-4 * dt);
      } else {
        const thr = this.throttle;
        if (thr > 0) vF += T.accel * thr * (1 - clamp(vF / T.maxSpeed, 0, 1)) * dt;
        else if (thr < 0) vF += T.accel * 0.8 * thr * (1 - clamp(-vF / (T.maxSpeed * 0.4), 0, 1)) * dt;
        if (this.brake > 0) {
          if (vF > 0.4) vF = Math.max(0, vF - T.brake * this.brake * dt);
          else if (thr === 0) vF -= T.accel * 0.7 * this.brake * (1 - clamp(-vF / (T.maxSpeed * 0.4), 0, 1)) * dt;
        }
        if (thr === 0 && this.brake === 0) {
          const f = (this.drv === Drv.None ? 7 : 2.4) * dt;
          vF = Math.abs(vF) < f ? 0 : vF - Math.sign(vF) * f;
        }
        vF -= vF * 0.035 * dt;
        this.slip = Math.abs(vL);
        // grip fades with speed so fast cars slide a little in corners; the handbrake breaks the rear loose
        const sf = clamp(Math.abs(vF) / T.maxSpeed, 0, 1);
        const grip = this.handbrake ? 1.3 : T.grip * (1 - 0.42 * sf);
        const lost = vL * (1 - Math.exp(-grip * dt));
        vL -= lost;
        // some of the scrubbed sideways speed stays as forward drive, so drifts carry momentum
        vF += Math.abs(lost) * 0.35 * Math.sign(vF || 1);
        const sp = clamp(Math.abs(vF) / 3.2, 0, 1);
        const hs = 1 / (1 + Math.abs(vF) * 0.024);
        const rate = this.steer * T.steer * sp * hs * (this.handbrake ? 1.65 : 1) * (vF >= 0 ? 1 : -1);
        this.yaw += rate * dt;
        if (this.handbrake) vF *= Math.exp(-0.5 * dt);
      }
    } else {
      vL *= Math.exp(-0.5 * dt);
    }
    const sy2 = Math.sin(this.yaw);
    const cy2 = Math.cos(this.yaw);
    this.vx = vF * sy2 + vL * cy2;
    this.vz = vF * cy2 - vL * sy2;
    this.vF = vF;
    this.x += this.vx * dt;
    this.z += this.vz * dt;
    this.wheelSpin += (vF * dt) / 0.38;
    this.wheelSteer += (this.steer * 0.5 - this.wheelSteer) * Math.min(1, dt * 12);
  }
}
