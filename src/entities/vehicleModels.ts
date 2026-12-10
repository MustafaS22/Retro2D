import * as THREE from 'three';
import { MeshBuilder } from '../render/builder';

export const enum VT {
  Sedan = 0,
  Sport = 1,
  Van = 2,
  Police = 3,
  Taxi = 4,
}

export interface VType {
  name: string;
  len: number;
  wid: number;
  maxSpeed: number;
  accel: number;
  brake: number;
  steer: number;
  /** lateral grip: lower = driftier */
  grip: number;
  mass: number;
  hp: number;
  wheelX: number;
  wheelZ: number;
  smokeY: number;
}

export const VTYPES: VType[] = [
  { name: 'Sedan', len: 4.4, wid: 1.9, maxSpeed: 25, accel: 16, brake: 26, steer: 2.9, grip: 8.5, mass: 1.0, hp: 100, wheelX: 0.85, wheelZ: 1.4, smokeY: 1.0 },
  { name: 'Sport', len: 4.2, wid: 1.85, maxSpeed: 35, accel: 25, brake: 31, steer: 3.2, grip: 6.2, mass: 0.85, hp: 85, wheelX: 0.82, wheelZ: 1.35, smokeY: 0.8 },
  { name: 'Van', len: 5.0, wid: 2.0, maxSpeed: 20, accel: 9, brake: 20, steer: 2.1, grip: 10.5, mass: 1.8, hp: 140, wheelX: 0.9, wheelZ: 1.6, smokeY: 1.9 },
  { name: 'Police', len: 4.5, wid: 1.95, maxSpeed: 32, accel: 22, brake: 29, steer: 3.0, grip: 7.2, mass: 1.15, hp: 115, wheelX: 0.87, wheelZ: 1.45, smokeY: 1.0 },
  { name: 'Taxi', len: 4.4, wid: 1.9, maxSpeed: 25, accel: 16, brake: 26, steer: 2.9, grip: 8.5, mass: 1.0, hp: 100, wheelX: 0.85, wheelZ: 1.4, smokeY: 1.0 },
];

const GLASS = 0x1b2842;
const DARK = 0x1c1b26;
const HEAD = 0xfff0b8;
const TAIL = 0xff2a2a;
const PAINT = 0xffffff;

function lights(m: MeshBuilder, w: number, l: number, y: number): void {
  const hl = l / 2;
  const hw = w / 2;
  m.box(-hw + 0.1, y, hl, -hw + 0.52, y + 0.2, hl + 0.04, HEAD, HEAD, { emit: 1 });
  m.box(hw - 0.52, y, hl, hw - 0.1, y + 0.2, hl + 0.04, HEAD, HEAD, { emit: 1 });
  m.box(-hw + 0.1, y, -hl - 0.04, -hw + 0.5, y + 0.2, -hl, TAIL, TAIL, { emit: 1 });
  m.box(hw - 0.5, y, -hl - 0.04, hw - 0.1, y + 0.2, -hl, TAIL, TAIL, { emit: 1 });
}

function bumpers(m: MeshBuilder, w: number, l: number): void {
  const hw = w / 2 + 0.03;
  const hl = l / 2;
  m.box(-hw, 0.28, hl - 0.1, hw, 0.52, hl + 0.12, DARK, DARK);
  m.box(-hw, 0.28, -hl - 0.12, hw, 0.52, -hl + 0.1, DARK, DARK);
}

export function buildVehicleGeometry(t: VT): THREE.BufferGeometry {
  const m = new MeshBuilder();
  const { len: L, wid: W } = VTYPES[t];
  const hw = W / 2;
  const hl = L / 2;
  const P1 = { paint: 1 };
  switch (t) {
    case VT.Sedan:
    case VT.Taxi: {
      m.box(-hw, 0.3, -hl, hw, 0.95, hl, PAINT, PAINT, P1);
      m.box(-hw + 0.8, 0.95, hl - 0.9, hw - 0.8, 1.0, hl - 0.2, PAINT, PAINT, P1); // hood bulge
      m.box(-0.8, 0.95, -1.4, 0.8, 1.42, 0.95, GLASS, GLASS);
      m.box(-0.84, 1.4, -1.46, 0.84, 1.52, 1.0, PAINT, PAINT, P1);
      bumpers(m, W, L);
      lights(m, W, L, 0.62);
      if (t === VT.Taxi) {
        m.box(-0.35, 1.52, -0.3, 0.35, 1.74, 0.3, 0xfff0a0, 0xfff0a0, { emit: 1 });
        m.box(-hw - 0.01, 0.55, -0.9, hw + 0.01, 0.7, 0.9, 0x222233, 0x222233);
      }
      break;
    }
    case VT.Sport: {
      m.box(-hw, 0.3, -hl, hw, 0.82, hl, PAINT, PAINT, P1);
      m.box(-0.78, 0.82, -1.1, 0.78, 1.22, 0.5, GLASS, GLASS);
      m.box(-0.8, 1.2, -1.15, 0.8, 1.3, 0.55, PAINT, PAINT, P1);
      m.box(-0.18, 0.83, 0.55, 0.18, 0.86, hl, 0xeeeeff, 0xeeeeff);
      m.box(-hw + 0.1, 0.9, -hl, hw - 0.1, 0.98, -hl + 0.45, DARK, DARK);
      m.box(-hw + 0.3, 0.82, -hl + 0.1, -hw + 0.4, 0.92, -hl + 0.3, DARK, DARK);
      m.box(hw - 0.4, 0.82, -hl + 0.1, hw - 0.3, 0.92, -hl + 0.3, DARK, DARK);
      bumpers(m, W, L);
      lights(m, W, L, 0.55);
      break;
    }
    case VT.Van: {
      m.box(-hw, 0.35, -hl, hw, 1.95, hl, PAINT, PAINT, P1);
      m.box(-hw + 0.1, 1.15, hl - 0.02, hw - 0.1, 1.75, hl + 0.03, GLASS, GLASS);
      m.box(hw - 0.02, 1.2, 0.5, hw + 0.03, 1.75, hl - 0.4, GLASS, GLASS);
      m.box(-hw - 0.03, 1.2, 0.5, -hw + 0.02, 1.75, hl - 0.4, GLASS, GLASS);
      bumpers(m, W, L);
      lights(m, W, L, 0.7);
      break;
    }
    case VT.Police: {
      m.box(-hw, 0.3, -hl, hw, 0.98, hl, 0x1b2250, 0x1b2250);
      m.box(-hw - 0.01, 0.4, -0.95, hw + 0.01, 0.95, 0.95, 0xeeeefa, 0xeeeefa);
      m.box(-0.82, 0.98, -1.4, 0.82, 1.42, 0.95, GLASS, GLASS);
      m.box(-0.86, 1.4, -1.46, 0.86, 1.5, 1.0, 0x1b2250, 0x1b2250);
      m.box(-0.6, 1.5, -0.25, 0.6, 1.64, 0.35, 0xff2020, 0xff2020, { emit: 2 });
      bumpers(m, W, L);
      lights(m, W, L, 0.62);
      break;
    }
  }
  return m.build();
}

export function buildWheelGeometry(): THREE.BufferGeometry {
  const m = new MeshBuilder();
  m.cylX(0, 0, 0, 0.38, 0.15, 8, 0x22212c, 0xa09eb8);
  return m.build();
}
